import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Lock, LogOut, RefreshCw, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';
import type { DoctorProfile, GalleryItem, HospitalInfo } from '../data/hospitalData';

interface AppointmentRow {
  id: string;
  reference_code: string;
  patient_name: string;
  mobile_number: string;
  email?: string;
  department: string;
  preferred_doctor: string;
  preferred_date: string;
  preferred_time: string;
  visit_type: string;
  message?: string;
  status: 'Pending Confirmation' | 'Contacted' | 'Confirmed' | 'Rescheduled' | 'Closed';
  created_at: string;
}

interface MessageRow {
  id: string;
  sender_name: string;
  mobile_number: string;
  subject: string;
  message: string;
  status: 'Unread' | 'Reviewed' | 'Resolved';
  created_at: string;
}

export function AdminPage() {
  const { refreshPublicData } = useHospital();

  // Bearer token held strictly in React state memory (never stored in localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [needsSetup, setNeedsSetup] = useState<boolean>(false);
  const [storageMode, setStorageMode] = useState<'supabase' | 'preview'>('preview');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<'appointments' | 'messages' | 'doctors' | 'settings' | 'gallery'>('appointments');
  const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  const [doctors, setDoctors] = useState<DoctorProfile[]>([]);
  const [settings, setSettings] = useState<HospitalInfo | null>(null);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/admin/auth-status')
      .then((r) => r.json())
      .then((data) => {
        setNeedsSetup(Boolean(data.needsSetup));
        if (data.storageMode) setStorageMode(data.storageMode);
      })
      .catch(() => {});
  }, []);

  const loadDashboard = useCallback(async (authToken: string) => {
    const res = await fetch('/api/admin/dashboard', {
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (!res.ok) {
      if (res.status === 401) setToken(null);
      return;
    }
    const data = await res.json();
    setAppointments(data.appointments || []);
    setMessages(data.contactMessages || []);
    setDoctors(data.doctors || []);
    setSettings(data.hospitalInfo || null);
    setGallery(data.gallery || []);
  }, []);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const endpoint = needsSetup ? '/api/admin/claim' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setNeedsSetup(false);
      setPasscodeInput('');
      await loadDashboard(data.token);
    } catch {
      setAuthError('Unable to reach server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const updateAppointmentStatus = async (id: string, status: AppointmentRow['status']) => {
    if (!token) return;
    const res = await fetch(`/api/admin/appointments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
      setStatusNotice('Appointment status updated.');
    }
  };

  const updateMessageStatus = async (id: string, status: MessageRow['status']) => {
    if (!token) return;
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
      setStatusNotice('Message status updated.');
    }
  };

  const saveDoctor = async (doc: DoctorProfile) => {
    if (!token) return;
    const res = await fetch(`/api/admin/doctors/${doc.slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(doc),
    });
    if (res.ok) {
      setStatusNotice(`Updated profile for ${doc.name}.`);
      await refreshPublicData();
    }
  };

  const saveSettings = async () => {
    if (!token || !settings) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      setStatusNotice('Hospital contact & review settings updated.');
      await refreshPublicData();
    }
  };

  const saveGalleryItem = async (item: GalleryItem) => {
    if (!token) return;
    const res = await fetch(`/api/admin/gallery/${item.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ imageUrl: item.imageUrl || '', caption: item.caption }),
    });
    if (res.ok) {
      setStatusNotice(`Updated gallery slot "${item.title}".`);
      await refreshPublicData();
    }
  };

  return (
    <>
      <SEOHead
        title="Hospital Management Portal | Shivesh Nursing Home"
        description="Restricted hospital management portal for appointment enquiries, doctor profiles, and hospital settings."
        path="/admin"
      />

      <PageHeader
        kicker="Hospital Administration"
        title="Management Portal"
        subtitle={`Protected administrative console (${storageMode === 'supabase' ? 'Supabase Connected' : 'Preview Server Mode'}).`}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Management Portal' }]}
      />

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!token ? (
            <div className="mx-auto max-w-md rounded-2xl border border-[#123D46]/12 bg-white p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#527D72]">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{needsSetup ? 'First-Run Management Setup' : 'Staff Sign-In'}</span>
              </div>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#123D46]">
                {needsSetup ? 'Claim Management Passcode' : 'Enter Management Passcode'}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#253238]/75">
                {needsSetup
                  ? 'No ADMIN_PASSCODE environment secret is set yet. Create a passcode (minimum 8 characters) to lock and access this management portal.'
                  : 'Enter your server-configured management passcode to review enquiries and update doctor or facility details.'}
              </p>

              {authError && (
                <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-800">
                  {authError}
                </p>
              )}

              <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="admin-passcode" className="mb-1.5 block text-xs font-medium text-[#123D46]">
                    {needsSetup ? 'Create Passcode (min 8 characters)' : 'Management Passcode'}
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    required
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full rounded-lg bg-[#123D46] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0d2f36]"
                >
                  {authLoading ? 'Verifying...' : needsSetup ? 'Claim & Open Portal' : 'Sign In'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Admin Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#123D46]/10 bg-white p-4">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ['appointments', `Appointments (${appointments.length})`],
                      ['messages', `Messages (${messages.length})`],
                      ['doctors', 'Doctor Profiles'],
                      ['settings', 'Hospital Info'],
                      ['gallery', 'Gallery Photos'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTab(key)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-medium ${
                        tab === key ? 'bg-[#123D46] text-white' : 'bg-[#F8F7F2] text-[#253238] hover:bg-[#F4EDE4]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadDashboard(token)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#123D46]/20 px-3 py-2 text-xs font-medium text-[#123D46] hover:bg-[#F4EDE4]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setToken(null)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#123D46]/20 px-3 py-2 text-xs font-medium text-[#123D46] hover:bg-[#F4EDE4]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {statusNotice && (
                <div className="flex items-center gap-2 rounded-lg border border-[#527D72]/30 bg-[#EDF2EF] px-4 py-2.5 text-xs font-medium text-[#123D46]">
                  <CheckCircle2 className="h-4 w-4 text-[#527D72]" aria-hidden="true" />
                  <span>{statusNotice}</span>
                </div>
              )}

              {/* Tab: Appointments */}
              {tab === 'appointments' && (
                <div className="rounded-2xl border border-[#123D46]/10 bg-white p-6">
                  <h2 className="font-serif text-xl font-medium text-[#123D46]">Appointment Enquiries</h2>
                  {appointments.length === 0 ? (
                    <p className="mt-4 text-sm text-[#253238]/70">
                      No appointment enquiries recorded yet. Real patient submissions will appear here without fake
                      sample records.
                    </p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {appointments.map((row) => (
                        <div
                          key={row.id}
                          className="flex flex-col justify-between gap-4 rounded-xl border border-[#123D46]/10 bg-[#F8F7F2]/60 p-4 sm:flex-row sm:items-center"
                        >
                          <div className="text-sm">
                            <p className="font-semibold text-[#123D46]">
                              {row.patient_name} · <span className="tabular-nums">{row.mobile_number}</span>
                            </p>
                            <p className="text-xs text-[#253238]/80">
                              {row.department} · {row.preferred_doctor} · {row.preferred_date} ({row.preferred_time}) ·{' '}
                              {row.visit_type}
                            </p>
                            {row.message && <p className="mt-1 text-xs text-[#253238]/70">Note: {row.message}</p>}
                            <p className="mt-1 font-mono text-[11px] text-[#527D72]">Ref: {row.reference_code}</p>
                          </div>
                          <select
                            aria-label={`Status for ${row.patient_name}`}
                            value={row.status}
                            onChange={(e) =>
                              void updateAppointmentStatus(row.id, e.target.value as AppointmentRow['status'])
                            }
                            className="rounded-lg border border-[#123D46]/20 bg-white px-3 py-2 text-xs font-medium text-[#123D46]"
                          >
                            {(['Pending Confirmation', 'Contacted', 'Confirmed', 'Rescheduled', 'Closed'] as const).map(
                              (st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Contact Messages */}
              {tab === 'messages' && (
                <div className="rounded-2xl border border-[#123D46]/10 bg-white p-6">
                  <h2 className="font-serif text-xl font-medium text-[#123D46]">Contact Messages</h2>
                  {messages.length === 0 ? (
                    <p className="mt-4 text-sm text-[#253238]/70">No contact messages submitted yet.</p>
                  ) : (
                    <div className="mt-4 space-y-3">
                      {messages.map((m) => (
                        <div
                          key={m.id}
                          className="flex flex-col justify-between gap-4 rounded-xl border border-[#123D46]/10 bg-[#F8F7F2]/60 p-4 sm:flex-row sm:items-center"
                        >
                          <div className="text-sm">
                            <p className="font-semibold text-[#123D46]">
                              {m.sender_name} · <span className="tabular-nums">{m.mobile_number}</span>
                            </p>
                            <p className="text-xs font-medium text-[#527D72]">{m.subject}</p>
                            <p className="mt-1 text-xs text-[#253238]/85">{m.message}</p>
                          </div>
                          <select
                            aria-label={`Message status for ${m.sender_name}`}
                            value={m.status}
                            onChange={(e) =>
                              void updateMessageStatus(m.id, e.target.value as MessageRow['status'])
                            }
                            className="rounded-lg border border-[#123D46]/20 bg-white px-3 py-2 text-xs font-medium text-[#123D46]"
                          >
                            {(['Unread', 'Reviewed', 'Resolved'] as const).map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Doctor Profiles */}
              {tab === 'doctors' && (
                <div className="space-y-6">
                  {doctors.map((doc) => (
                    <div key={doc.slug} className="rounded-2xl border border-[#123D46]/10 bg-white p-6">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#527D72]">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        <span>{doc.name}</span>
                      </div>
                      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-medium text-[#123D46]">Designation / Role</label>
                          <input
                            type="text"
                            value={doc.role}
                            onChange={(e) =>
                              setDoctors((prev) =>
                                prev.map((d) => (d.slug === doc.slug ? { ...d, role: e.target.value } : d))
                              )
                            }
                            className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-[#123D46]">Qualifications</label>
                          <input
                            type="text"
                            value={doc.qualifications}
                            onChange={(e) =>
                              setDoctors((prev) =>
                                prev.map((d) =>
                                  d.slug === doc.slug
                                    ? { ...d, qualifications: e.target.value, qualificationsConfirmed: true }
                                    : d
                                )
                              )
                            }
                            className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-[#123D46]">Registration Number</label>
                          <input
                            type="text"
                            value={doc.registration}
                            onChange={(e) =>
                              setDoctors((prev) =>
                                prev.map((d) => (d.slug === doc.slug ? { ...d, registration: e.target.value } : d))
                              )
                            }
                            className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-[#123D46]">
                            Official Portrait Image URL (https://)
                          </label>
                          <input
                            type="url"
                            value={doc.photoUrl || ''}
                            placeholder="https://..."
                            onChange={(e) =>
                              setDoctors((prev) =>
                                prev.map((d) => (d.slug === doc.slug ? { ...d, photoUrl: e.target.value || null } : d))
                              )
                            }
                            className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="mb-1 block text-xs font-medium text-[#123D46]">Biography</label>
                          <textarea
                            rows={3}
                            value={doc.bio}
                            onChange={(e) =>
                              setDoctors((prev) =>
                                prev.map((d) => (d.slug === doc.slug ? { ...d, bio: e.target.value } : d))
                              )
                            }
                            className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void saveDoctor(doc)}
                        className="mt-4 rounded-lg bg-[#123D46] px-4 py-2 text-xs font-medium text-white hover:bg-[#0d2f36]"
                      >
                        Save Doctor Profile
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab: Hospital Settings */}
              {tab === 'settings' && settings && (
                <div className="rounded-2xl border border-[#123D46]/10 bg-white p-6">
                  <h2 className="font-serif text-xl font-medium text-[#123D46]">Website Contact &amp; Google Metrics</h2>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#123D46]">Primary Phone</label>
                      <input
                        type="text"
                        value={settings.primaryPhone}
                        onChange={(e) => setSettings({ ...settings, primaryPhone: e.target.value })}
                        className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#123D46]">Secondary Phone</label>
                      <input
                        type="text"
                        value={settings.secondaryPhone}
                        onChange={(e) => setSettings({ ...settings, secondaryPhone: e.target.value })}
                        className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#123D46]">OPD Hours</label>
                      <input
                        type="text"
                        value={settings.opdHours}
                        onChange={(e) => setSettings({ ...settings, opdHours: e.target.value })}
                        className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-[#123D46]">Google Rating</label>
                        <input
                          type="text"
                          value={settings.googleRating}
                          onChange={(e) => setSettings({ ...settings, googleRating: e.target.value })}
                          className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-[#123D46]">Google Reviews Count</label>
                        <input
                          type="text"
                          value={settings.googleReviewCount}
                          onChange={(e) => setSettings({ ...settings, googleReviewCount: e.target.value })}
                          className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void saveSettings()}
                    className="mt-5 rounded-lg bg-[#123D46] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#0d2f36]"
                  >
                    Save Hospital Settings
                  </button>
                </div>
              )}

              {/* Tab: Gallery Photos */}
              {tab === 'gallery' && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {gallery.map((item) => (
                    <div key={item.id} className="rounded-xl border border-[#123D46]/10 bg-white p-5">
                      <p className="text-xs font-medium text-[#527D72]">{item.category}</p>
                      <p className="font-serif text-lg font-medium text-[#123D46]">{item.title}</p>
                      <div className="mt-3 space-y-2.5">
                        <input
                          type="url"
                          placeholder="Authentic photo URL (https://...)"
                          value={item.imageUrl || ''}
                          onChange={(e) =>
                            setGallery((prev) =>
                              prev.map((g) => (g.id === item.id ? { ...g, imageUrl: e.target.value || null } : g))
                            )
                          }
                          className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-xs"
                        />
                        <input
                          type="text"
                          value={item.caption}
                          onChange={(e) =>
                            setGallery((prev) =>
                              prev.map((g) => (g.id === item.id ? { ...g, caption: e.target.value } : g))
                            )
                          }
                          className="w-full rounded-lg border border-[#123D46]/20 px-3 py-2 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => void saveGalleryItem(item)}
                          className="rounded-lg bg-[#123D46] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#0d2f36]"
                        >
                          Update Photo Slot
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
