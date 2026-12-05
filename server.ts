import express from 'express';
import crypto from 'crypto';
import path from 'path';
import dotenv from 'dotenv';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { createServer as createViteServer } from 'vite';
import {
  DEFAULT_DOCTORS,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_HOSPITAL_INFO,
  DEPARTMENTS,
  type DoctorProfile,
  type GalleryItem,
  type HospitalInfo,
} from './src/data/hospitalData.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Ephemeral in-memory fallback signing key if SESSION_SECRET is unset
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

// Optional server-side Supabase client (never exposed to browser)
const SUPABASE_URL = process.env.SUPABASE_URL?.trim();
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

const supabase: SupabaseClient | null =
  SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;

interface AppointmentEnquiryRecord {
  id: string;
  reference_code: string;
  patient_name: string;
  mobile_number: string;
  email: string;
  department: string;
  preferred_doctor: string;
  preferred_date: string;
  preferred_time: string;
  visit_type: 'First Visit' | 'Follow-up';
  message: string;
  status: 'Pending Confirmation' | 'Contacted' | 'Confirmed' | 'Rescheduled' | 'Closed';
  created_at: string;
}

interface ContactMessageRecord {
  id: string;
  sender_name: string;
  mobile_number: string;
  email: string;
  subject: string;
  message: string;
  status: 'Unread' | 'Reviewed' | 'Resolved';
  created_at: string;
}

// In-memory preview store (used only when Supabase credentials are not configured)
const previewStore = {
  appointments: [] as AppointmentEnquiryRecord[],
  contactMessages: [] as ContactMessageRecord[],
  doctors: structuredClone(DEFAULT_DOCTORS) as DoctorProfile[],
  departments: DEPARTMENTS.map((d) => ({
    slug: d.slug,
    name: d.name,
    shortDescription: d.summary,
    overview: d.heroIntro,
  })),
  hospitalInfo: structuredClone(DEFAULT_HOSPITAL_INFO) as HospitalInfo,
  gallery: structuredClone(DEFAULT_GALLERY_ITEMS) as GalleryItem[],
};

// Server-side admin passcode hash (used only when process.env.ADMIN_PASSCODE is unset and first-run claim is performed)
let claimedAdminHash: string | null = null;

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(keyHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function constantTimeCompare(a: string, b: string): boolean {
  const aHash = crypto.createHash('sha256').update(a).digest();
  const bHash = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

function createAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      iat: Date.now(),
      exp: Date.now() + 1000 * 60 * 60 * 8, // 8 hours
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  if (!constantTimeCompare(sig, expectedSig)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return parsed?.role === 'admin' && typeof parsed?.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

// Simple rate limiting & duplicate submission prevention
const ipSubmitTimestamps = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (ipSubmitTimestamps.get(ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= 10) {
    ipSubmitTimestamps.set(ip, list);
    return true;
  }
  list.push(now);
  ipSubmitTimestamps.set(ip, list);
  return false;
}

function cleanText(val: unknown, maxLen = 500): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function normalizeIndianMobile(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]/.test(digits)) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2))) {
    const ten = digits.slice(2);
    return `+91 ${ten.slice(0, 5)} ${ten.slice(5)}`;
  }
  return null;
}

async function sendOptionalNotification(subject: string, details: Record<string, unknown>) {
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return;
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, hospital: 'Shivesh Nursing Home & Maternity Centre', details }),
    });
  } catch {
    // Non-blocking notification failure should not fail the user enquiry response
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '256kb' }));

  // Public bootstrap data (non-PII hospital settings, doctors, departments, gallery)
  app.get('/api/public/bootstrap', async (_req, res) => {
    try {
      if (supabase) {
        const [{ data: docs }, { data: depts }, { data: settings }] = await Promise.all([
          supabase.from('doctors').select('*'),
          supabase.from('departments').select('*'),
          supabase.from('website_settings').select('*'),
        ]);

        const hospitalSetting = settings?.find((s) => s.key === 'hospital_info')?.value;
        const gallerySetting = settings?.find((s) => s.key === 'gallery_items')?.value;

        return res.json({
          mode: 'supabase',
          hospitalInfo: hospitalSetting || previewStore.hospitalInfo,
          doctors:
            docs && docs.length > 0
              ? docs.map((d) => ({
                  slug: d.slug,
                  name: d.name,
                  role: d.designation,
                  qualifications: d.qualifications,
                  qualificationsConfirmed: !String(d.qualifications).toLowerCase().includes('to be confirmed'),
                  experience: d.experience,
                  registration: d.registration_number || '',
                  specialisations: d.specialisations || [],
                  areasOfInterest: previewStore.doctors.find((pd) => pd.slug === d.slug)?.areasOfInterest || [],
                  bio: d.bio,
                  consultationNote: d.opd_note || '',
                  photoUrl: d.photo_url || null,
                  initials: d.slug === 'dr-saloni-chopra' ? 'SC' : 'GC',
                }))
              : previewStore.doctors,
          departmentOverrides: depts || [],
          gallery: Array.isArray(gallerySetting) ? gallerySetting : previewStore.gallery,
        });
      }

      return res.json({
        mode: 'preview',
        hospitalInfo: previewStore.hospitalInfo,
        doctors: previewStore.doctors,
        departmentOverrides: previewStore.departments,
        gallery: previewStore.gallery,
      });
    } catch {
      return res.json({
        mode: 'preview',
        hospitalInfo: previewStore.hospitalInfo,
        doctors: previewStore.doctors,
        departmentOverrides: previewStore.departments,
        gallery: previewStore.gallery,
      });
    }
  });

  // Public Appointment Enquiry submission
  app.post('/api/appointments', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      return res.status(429).json({
        error: 'Too many enquiries submitted from this connection. Please call +91 77019 19868 directly.',
      });
    }

    const body = req.body || {};

    // Honeypot spam protection
    if (typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
      return res.status(400).json({ error: 'Unable to process request.' });
    }

    const patientName = cleanText(body.patientName, 120);
    const mobileNormalized = normalizeIndianMobile(body.mobileNumber);
    const email = cleanText(body.email, 160);
    const department = cleanText(body.department, 120);
    const preferredDoctor = cleanText(body.preferredDoctor, 120);
    const preferredDate = cleanText(body.preferredDate, 20);
    const preferredTime = cleanText(body.preferredTime, 40);
    const visitType = body.visitType === 'Follow-up' ? 'Follow-up' : 'First Visit';
    const message = cleanText(body.message, 600);
    const consentAccepted = body.consentAccepted === true;

    if (patientName.length < 2) {
      return res.status(400).json({ error: 'Please enter the patient name.' });
    }
    if (!mobileNormalized) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit Indian mobile number.' });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address or leave it blank.' });
    }
    if (!department || !preferredDoctor || !preferredTime) {
      return res.status(400).json({ error: 'Please select a department, preferred doctor, and preferred time slot.' });
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      return res.status(400).json({ error: 'Please select a valid preferred appointment date.' });
    }
    const todayStr = new Date().toISOString().slice(0, 10);
    if (preferredDate < todayStr) {
      return res.status(400).json({ error: 'Preferred appointment date cannot be in the past.' });
    }
    if (!consentAccepted) {
      return res.status(400).json({ error: 'Please confirm the enquiry consent checkbox before submitting.' });
    }

    // Duplicate submission prevention (5-minute window for same phone + date + department)
    const dedupKey = `${mobileNormalized}|${preferredDate}|${department}`;
    const lastSeen = recentSubmissions.get(dedupKey);
    if (lastSeen && Date.now() - lastSeen < 5 * 60 * 1000) {
      return res.status(409).json({
        error:
          'A similar enquiry was already submitted moments ago. Our reception desk will contact you, or call +91 77019 19868 for urgent assistance.',
      });
    }
    recentSubmissions.set(dedupKey, Date.now());

    const referenceCode = `SNH-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const record: AppointmentEnquiryRecord = {
      id: crypto.randomUUID(),
      reference_code: referenceCode,
      patient_name: patientName,
      mobile_number: mobileNormalized,
      email,
      department,
      preferred_doctor: preferredDoctor,
      preferred_date: preferredDate,
      preferred_time: preferredTime,
      visit_type: visitType,
      message,
      status: 'Pending Confirmation',
      created_at: new Date().toISOString(),
    };

    if (supabase) {
      const { error } = await supabase.from('appointment_enquiries').insert({
        reference_code: record.reference_code,
        patient_name: record.patient_name,
        mobile_number: record.mobile_number,
        email: record.email || null,
        department: record.department,
        preferred_doctor: record.preferred_doctor,
        preferred_date: record.preferred_date,
        preferred_time: record.preferred_time,
        visit_type: record.visit_type,
        message: record.message || null,
        consent_accepted: true,
        status: record.status,
      });
      if (error) {
        return res.status(500).json({
          error: 'Could not save appointment enquiry right now. Please call +91 77019 19868 directly.',
        });
      }
      await sendOptionalNotification('New Appointment Enquiry', record as unknown as Record<string, unknown>);
      return res.status(201).json({
        mode: 'supabase',
        referenceCode,
        message:
          'Your appointment enquiry has been received. Please note this is a request and not a confirmed appointment until confirmed by our hospital reception staff.',
      });
    }

    previewStore.appointments.unshift(record);
    await sendOptionalNotification('New Appointment Enquiry (Preview)', record as unknown as Record<string, unknown>);

    return res.status(201).json({
      mode: 'preview',
      referenceCode,
      message:
        'Demo Mode: Your enquiry has been logged temporarily for preview. Configure Supabase credentials to enable persistent database storage, or call +91 77019 19868 to confirm directly with reception.',
    });
  });

  // Public Contact Form submission
  app.post('/api/contact', async (req, res) => {
    const ip = req.ip || 'unknown';
    if (isRateLimited(ip)) {
      return res.status(429).json({ error: 'Too many messages sent. Please call +91 77019 19868.' });
    }

    const body = req.body || {};
    if (typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
      return res.status(400).json({ error: 'Unable to process request.' });
    }

    const senderName = cleanText(body.senderName, 120);
    const mobileNormalized = normalizeIndianMobile(body.mobileNumber);
    const email = cleanText(body.email, 160);
    const subject = cleanText(body.subject, 160) || 'General Enquiry';
    const message = cleanText(body.message, 1000);

    if (senderName.length < 2 || !mobileNormalized || message.length < 5) {
      return res.status(400).json({ error: 'Please provide your name, a valid 10-digit mobile number, and your message.' });
    }

    const record: ContactMessageRecord = {
      id: crypto.randomUUID(),
      sender_name: senderName,
      mobile_number: mobileNormalized,
      email,
      subject,
      message,
      status: 'Unread',
      created_at: new Date().toISOString(),
    };

    if (supabase) {
      const { error } = await supabase.from('contact_messages').insert({
        sender_name: record.sender_name,
        mobile_number: record.mobile_number,
        email: record.email || null,
        subject: record.subject,
        message: record.message,
        status: record.status,
      });
      if (error) {
        return res.status(500).json({ error: 'Failed to submit message. Please call +91 77019 19868.' });
      }
      return res.status(201).json({
        mode: 'supabase',
        message: 'Thank you. Your message has been forwarded to the hospital reception desk.',
      });
    }

    previewStore.contactMessages.unshift(record);
    return res.status(201).json({
      mode: 'preview',
      message: 'Demo Mode: Message recorded in preview session. For immediate assistance, please call +91 77019 19868.',
    });
  });

  // Admin authentication status & first-run claim / login
  app.get('/api/admin/auth-status', (_req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    const needsSetup = !envPasscode && !claimedAdminHash;
    res.json({
      needsSetup,
      storageMode: supabase ? 'supabase' : 'preview',
    });
  });

  app.post('/api/admin/claim', (req, res) => {
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode || claimedAdminHash) {
      return res.status(403).json({ error: 'Admin passcode is already configured.' });
    }
    const passcode = cleanText(req.body?.passcode, 128);
    if (passcode.length < 8) {
      return res.status(400).json({ error: 'Choose an admin passcode of at least 8 characters.' });
    }
    claimedAdminHash = hashPasswordScrypt(passcode);
    const token = createAdminToken();
    return res.status(201).json({ token });
  });

  app.post('/api/admin/login', (req, res) => {
    const passcode = cleanText(req.body?.passcode, 128);
    const envPasscode = process.env.ADMIN_PASSCODE?.trim();

    let valid = false;
    if (envPasscode) {
      valid = constantTimeCompare(passcode, envPasscode);
    } else if (claimedAdminHash) {
      valid = verifyPasswordScrypt(passcode, claimedAdminHash);
    } else {
      return res.status(409).json({ error: 'Admin access has not been claimed yet.' });
    }

    if (!valid) {
      return res.status(401).json({ error: 'Invalid management passcode.' });
    }

    return res.json({ token: createAdminToken() });
  });

  const requireAdmin: express.RequestHandler = (req, res, next) => {
    const auth = req.headers.authorization;
    const token = auth?.startsWith('Bearer ') ? auth.slice(7) : undefined;
    if (!verifyAdminToken(token)) {
      return res.status(401).json({ error: 'Management authentication required.' });
    }
    next();
  };

  app.get('/api/admin/dashboard', requireAdmin, async (_req, res) => {
    try {
      if (supabase) {
        const [{ data: appts }, { data: msgs }, { data: docs }, { data: depts }, { data: settings }] = await Promise.all([
          supabase.from('appointment_enquiries').select('*').order('created_at', { ascending: false }).limit(100),
          supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(100),
          supabase.from('doctors').select('*'),
          supabase.from('departments').select('*'),
          supabase.from('website_settings').select('*'),
        ]);
        const hospitalSetting = settings?.find((s) => s.key === 'hospital_info')?.value;
        const gallerySetting = settings?.find((s) => s.key === 'gallery_items')?.value;

        return res.json({
          mode: 'supabase',
          appointments: appts || [],
          contactMessages: msgs || [],
          doctors: docs && docs.length > 0 ? docs : previewStore.doctors,
          departments: depts && depts.length > 0 ? depts : previewStore.departments,
          hospitalInfo: hospitalSetting || previewStore.hospitalInfo,
          gallery: Array.isArray(gallerySetting) ? gallerySetting : previewStore.gallery,
        });
      }

      return res.json({
        mode: 'preview',
        appointments: previewStore.appointments,
        contactMessages: previewStore.contactMessages,
        doctors: previewStore.doctors,
        departments: previewStore.departments,
        hospitalInfo: previewStore.hospitalInfo,
        gallery: previewStore.gallery,
      });
    } catch {
      return res.status(500).json({ error: 'Unable to load management data.' });
    }
  });

  app.patch('/api/admin/appointments/:id', requireAdmin, async (req, res) => {
    const id = cleanText(req.params.id, 80);
    const status = cleanText(req.body?.status, 40) as AppointmentEnquiryRecord['status'];
    const allowed = ['Pending Confirmation', 'Contacted', 'Confirmed', 'Rescheduled', 'Closed'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value.' });
    }

    if (supabase) {
      const { error } = await supabase.from('appointment_enquiries').update({ status }).eq('id', id);
      if (error) return res.status(500).json({ error: 'Failed to update enquiry status.' });
      return res.json({ ok: true });
    }

    const found = previewStore.appointments.find((a) => a.id === id);
    if (!found) return res.status(404).json({ error: 'Enquiry not found.' });
    found.status = status;
    return res.json({ ok: true });
  });

  app.patch('/api/admin/messages/:id', requireAdmin, async (req, res) => {
    const id = cleanText(req.params.id, 80);
    const status = cleanText(req.body?.status, 30) as ContactMessageRecord['status'];
    if (!['Unread', 'Reviewed', 'Resolved'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status.' });
    }

    if (supabase) {
      const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id);
      if (error) return res.status(500).json({ error: 'Failed to update message status.' });
      return res.json({ ok: true });
    }

    const found = previewStore.contactMessages.find((m) => m.id === id);
    if (!found) return res.status(404).json({ error: 'Message not found.' });
    found.status = status;
    return res.json({ ok: true });
  });

  app.put('/api/admin/doctors/:slug', requireAdmin, async (req, res) => {
    const slug = cleanText(req.params.slug, 80);
    const body = req.body || {};
    const existing = previewStore.doctors.find((d) => d.slug === slug);
    if (!existing) return res.status(404).json({ error: 'Doctor profile not found.' });

    const photoUrlRaw = cleanText(body.photoUrl, 400);
    let safePhotoUrl: string | null = null;
    if (photoUrlRaw) {
      try {
        const u = new URL(photoUrlRaw);
        if (u.protocol === 'https:' || u.protocol === 'http:') safePhotoUrl = photoUrlRaw;
      } catch {
        if (photoUrlRaw.startsWith('/')) safePhotoUrl = photoUrlRaw;
      }
    }

    const updated: DoctorProfile = {
      ...existing,
      name: cleanText(body.name, 120) || existing.name,
      role: cleanText(body.role, 160) || existing.role,
      qualifications: cleanText(body.qualifications, 240) || existing.qualifications,
      qualificationsConfirmed: Boolean(body.qualificationsConfirmed),
      experience: cleanText(body.experience, 120) || existing.experience,
      registration: cleanText(body.registration, 120),
      bio: cleanText(body.bio, 1200) || existing.bio,
      consultationNote: cleanText(body.consultationNote, 400) || existing.consultationNote,
      photoUrl: safePhotoUrl,
    };

    if (supabase) {
      const { error } = await supabase.from('doctors').upsert({
        slug: updated.slug,
        name: updated.name,
        designation: updated.role,
        qualifications: updated.qualifications,
        experience: updated.experience,
        registration_number: updated.registration,
        specialisations: updated.specialisations,
        bio: updated.bio,
        photo_url: updated.photoUrl,
        opd_note: updated.consultationNote,
        updated_at: new Date().toISOString(),
      });
      if (error) return res.status(500).json({ error: 'Failed to save doctor profile to Supabase.' });
    }

    const idx = previewStore.doctors.findIndex((d) => d.slug === slug);
    previewStore.doctors[idx] = updated;
    return res.json({ ok: true, doctor: updated });
  });

  app.put('/api/admin/settings', requireAdmin, async (req, res) => {
    const body = req.body || {};
    const nextInfo: HospitalInfo = {
      ...previewStore.hospitalInfo,
      primaryPhone: cleanText(body.primaryPhone, 40) || previewStore.hospitalInfo.primaryPhone,
      secondaryPhone: cleanText(body.secondaryPhone, 40) || previewStore.hospitalInfo.secondaryPhone,
      opdHours: cleanText(body.opdHours, 120) || previewStore.hospitalInfo.opdHours,
      googleRating: cleanText(body.googleRating, 10) || previewStore.hospitalInfo.googleRating,
      googleReviewCount: cleanText(body.googleReviewCount, 20) || previewStore.hospitalInfo.googleReviewCount,
    };

    if (supabase) {
      const { error } = await supabase.from('website_settings').upsert({
        key: 'hospital_info',
        value: nextInfo,
        updated_at: new Date().toISOString(),
      });
      if (error) return res.status(500).json({ error: 'Failed to save settings to Supabase.' });
    }

    previewStore.hospitalInfo = nextInfo;
    return res.json({ ok: true, hospitalInfo: nextInfo });
  });

  app.put('/api/admin/gallery/:id', requireAdmin, async (req, res) => {
    const id = cleanText(req.params.id, 60);
    const idx = previewStore.gallery.findIndex((g) => g.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Gallery slot not found.' });

    const rawUrl = cleanText(req.body?.imageUrl, 500);
    let safeUrl: string | null = null;
    if (rawUrl) {
      try {
        const u = new URL(rawUrl);
        if (u.protocol === 'https:' || u.protocol === 'http:') safeUrl = rawUrl;
      } catch {
        if (rawUrl.startsWith('/')) safeUrl = rawUrl;
      }
    }

    previewStore.gallery[idx] = {
      ...previewStore.gallery[idx],
      caption: cleanText(req.body?.caption, 300) || previewStore.gallery[idx].caption,
      imageUrl: safeUrl,
    };

    if (supabase) {
      await supabase.from('website_settings').upsert({
        key: 'gallery_items',
        value: previewStore.gallery,
        updated_at: new Date().toISOString(),
      });
    }

    return res.json({ ok: true, gallery: previewStore.gallery });
  });

  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shivesh Nursing Home server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
