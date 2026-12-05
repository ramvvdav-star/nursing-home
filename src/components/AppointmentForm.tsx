import React, { useState } from 'react';
import { AlertCircle, Calendar, CheckCircle2, Loader2, MessageCircle, Phone } from 'lucide-react';
import { useHospital } from '../context/HospitalContext';
import { DEPARTMENTS, getWhatsAppUrl } from '../data/hospitalData';

interface AppointmentFormProps {
  defaultDepartment?: string;
  defaultDoctor?: string;
  compact?: boolean;
}

const TIME_SLOTS = [
  'Morning (9:30 AM – 12:00 PM)',
  'Midday (12:00 PM – 2:00 PM)',
  'Evening (4:30 PM – 7:30 PM)',
];

export function AppointmentForm({
  defaultDepartment = 'Obstetrics & Maternity Care',
  defaultDoctor = 'Dr. Saloni Chopra',
  compact = false,
}: AppointmentFormProps) {
  const { hospitalInfo, doctors, storageMode } = useHospital();

  const today = new Date().toISOString().slice(0, 10);

  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState(defaultDepartment);
  const [preferredDoctor, setPreferredDoctor] = useState(defaultDoctor);
  const [preferredDate, setPreferredDate] = useState(today);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState<'First Visit' | 'Follow-up'>('First Visit');
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successResult, setSuccessResult] = useState<{
    referenceCode: string;
    message: string;
    mode: string;
  } | null>(null);

  const validateClient = (): string | null => {
    if (patientName.trim().length < 2) {
      return 'Please enter the patient’s full name.';
    }
    const digits = mobileNumber.replace(/\D/g, '');
    const valid10 =
      (digits.length === 10 && /^[6-9]/.test(digits)) ||
      (digits.length === 12 && digits.startsWith('91') && /^[6-9]/.test(digits.slice(2)));
    if (!valid10) {
      return 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address or leave this optional field blank.';
    }
    if (!preferredDate || preferredDate < today) {
      return 'Please select today or an upcoming OPD date (Monday–Saturday).';
    }
    if (!consentAccepted) {
      return 'Please accept the appointment enquiry confirmation checkbox.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const validationError = validateClient();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: patientName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim(),
          department,
          preferredDoctor,
          preferredDate,
          preferredTime,
          visitType,
          message: message.trim(),
          consentAccepted,
          website_url: honeypot,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Could not submit enquiry. Please call +91 77019 19868.');
        return;
      }

      setSuccessResult({
        referenceCode: data.referenceCode,
        message: data.message,
        mode: data.mode,
      });
    } catch {
      setErrorMsg('Network error submitting enquiry. Please call +91 77019 19868 directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successResult) {
    return (
      <div className="rounded-xl border border-[#527D72]/30 bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#527D72]" aria-hidden="true" />
          <div>
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#527D72]">
              Enquiry Logged · Reference {successResult.referenceCode}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#123D46]">
              Appointment Request Received
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#253238]/85">{successResult.message}</p>
            <p className="mt-3 rounded-lg bg-[#F4EDE4] p-3 text-xs leading-relaxed text-[#253238]">
              <strong>Important:</strong> Submitting this form is an appointment enquiry and not a confirmed booking.
              Hospital reception staff will call or message you to confirm your exact OPD slot.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={hospitalInfo.primaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0d2f36]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Reception ({hospitalInfo.primaryPhone})</span>
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hello Shivesh Nursing Home, I submitted an appointment enquiry (Ref: ${successResult.referenceCode}) for ${department} on ${preferredDate}. Please confirm availability.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#527D72]/30 bg-[#527D72]/10 px-4 py-2.5 text-sm font-medium text-[#123D46] hover:bg-[#527D72]/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Follow Up on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSuccessResult(null);
                  setPatientName('');
                  setMobileNumber('');
                  setMessage('');
                  setConsentAccepted(false);
                }}
                className="rounded-lg border border-[#123D46]/20 px-4 py-2.5 text-sm font-medium text-[#123D46] hover:bg-[#F4EDE4]"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#123D46]/12 bg-white p-6 sm:p-8"
    >
      {storageMode === 'preview' && (
        <div className="mb-5 rounded-lg border border-[#C58B78]/40 bg-[#F4EDE4]/70 px-4 py-2.5 text-xs leading-relaxed text-[#253238]">
          <strong>Preview Mode:</strong> Enquiries submitted here are held in temporary server memory for testing. For
          live consultation confirmation, please also call{' '}
          <a href={hospitalInfo.primaryPhoneHref} className="font-medium text-[#123D46] underline">
            {hospitalInfo.primaryPhone}
          </a>{' '}
          or enquire via WhatsApp.
        </div>
      )}

      {/* Honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Leave blank</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 gap-4 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'}`}>
        <div>
          <label htmlFor="appt-name" className="mb-1.5 block text-xs font-medium text-[#123D46]">
            Patient Full Name *
          </label>
          <input
            id="appt-name"
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="e.g. Ananya Sharma"
            className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm text-[#253238] placeholder:text-[#253238]/45"
          />
        </div>

        <div>
          <label htmlFor="appt-mobile" className="mb-1.5 block text-xs font-medium text-[#123D46]">
            Mobile Number (10 digits) *
          </label>
          <input
            id="appt-mobile"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm text-[#253238] placeholder:text-[#253238]/45 tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="appt-email" className="mb-1.5 block text-xs font-medium text-[#123D46]">
            Email Address (Optional)
          </label>
          <input
            id="appt-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm text-[#253238] placeholder:text-[#253238]/45"
          />
        </div>

        <div>
          <label htmlFor="appt-dept" className="mb-1.5 block text-xs font-medium text-[#123D46]">
            Department *
          </label>
          <select
            id="appt-dept"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm text-[#253238]"
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept.slug} value={dept.name}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="appt-doctor" className="mb-1.5 block text-xs font-medium text-[#123D46]">
            Preferred Doctor *
          </label>
          <select
            id="appt-doctor"
            value={preferredDoctor}
            onChange={(e) => setPreferredDoctor(e.target.value)}
            className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm text-[#253238]"
          >
            {doctors.map((doc) => (
              <option key={doc.slug} value={doc.name}>
                {doc.name}
              </option>
            ))}
            <option value="Any Available Specialist">Any Available Specialist</option>
          </select>
        </div>

        <div>
          <label htmlFor="appt-date" className="mb-1.5 block text-xs font-medium text-[#123D46]">
            Preferred Date (OPD Mon–Sat) *
          </label>
          <input
            id="appt-date"
            type="date"
            min={today}
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm text-[#253238] tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="appt-time" className="mb-1.5 block text-xs font-medium text-[#123D46]">
            Preferred OPD Window *
          </label>
          <select
            id="appt-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm text-[#253238]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-[#123D46]">Visit Type *</span>
          <div className="grid grid-cols-2 gap-2 rounded-lg border border-[#123D46]/15 bg-[#F8F7F2]/70 p-1">
            {(['First Visit', 'Follow-up'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setVisitType(type)}
                className={`rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                  visitType === type
                    ? 'bg-[#123D46] text-white'
                    : 'text-[#253238] hover:bg-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {!compact && (
        <div className="mt-4">
          <label htmlFor="appt-message" className="mb-1.5 block text-xs font-medium text-[#123D46]">
            Scheduling Note (Optional — please avoid sharing sensitive clinical records here)
          </label>
          <textarea
            id="appt-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g. Routine antenatal check-up or ultrasound coordination enquiry"
            className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm text-[#253238] placeholder:text-[#253238]/45"
          />
        </div>
      )}

      <div className="mt-4 flex items-start gap-2.5">
        <input
          id="appt-consent"
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#123D46]/30 text-[#123D46]"
        />
        <label htmlFor="appt-consent" className="text-xs leading-relaxed text-[#253238]/80">
          I understand this form submits an appointment enquiry only (not a confirmed booking) and consent to Shivesh
          Nursing Home &amp; Maternity Centre contacting me by phone or WhatsApp regarding slot confirmation.
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0d2f36] disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Submit Appointment Enquiry</span>
            </>
          )}
        </button>
        <a
          href={hospitalInfo.primaryPhoneHref}
          className="text-xs font-medium text-[#123D46] hover:underline"
        >
          Or call {hospitalInfo.primaryPhone}
        </a>
      </div>
    </form>
  );
}
