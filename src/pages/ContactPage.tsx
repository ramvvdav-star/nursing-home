import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';
import { getWhatsAppUrl } from '../data/hospitalData';

export function ContactPage() {
  const { hospitalInfo, storageMode } = useHospital();

  const [senderName, setSenderName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Consultation & OPD Timing Enquiry');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const digits = mobileNumber.replace(/\D/g, '');
    if (senderName.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (digits.length !== 10 && !(digits.length === 12 && digits.startsWith('91'))) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Please enter your message or enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderName: senderName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim(),
          subject,
          message: message.trim(),
          website_url: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not send message. Please call +91 77019 19868.');
        return;
      }
      setSuccessMsg(data.message);
      setSenderName('');
      setMobileNumber('');
      setEmail('');
      setMessage('');
    } catch {
      setErrorMsg('Network error. Please call +91 77019 19868 directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title="Contact Us | Shivesh Nursing Home & Maternity Centre, Vikaspuri"
        description="Contact Shivesh Nursing Home & Maternity Centre at A-96 Ground Floor, Shankar Garden, Opposite Rajmandir, Vikaspuri, New Delhi. Call +91 77019 19868 or +91 85870 50505."
        path="/contact"
      />

      <PageHeader
        kicker="Location & Reception"
        title="Contact Us"
        subtitle="Reach our hospital reception desk during OPD hours for consultation enquiries, diagnostic coordination, and directions to Shankar Garden, Vikaspuri."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#123D46]/12 bg-white p-7">
              <h2 className="font-serif text-2xl font-medium text-[#123D46]">Hospital Address &amp; Hours</h2>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C58B78]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#123D46]">Address</p>
                    <p className="mt-0.5 leading-relaxed text-[#253238]/85">{hospitalInfo.address}</p>
                    <a
                      href={hospitalInfo.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#123D46] hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C58B78]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#123D46]">Telephone Numbers</p>
                    <p className="mt-1 tabular-nums">
                      Primary:{' '}
                      <a href={hospitalInfo.primaryPhoneHref} className="font-medium text-[#123D46] hover:underline">
                        {hospitalInfo.primaryPhone}
                      </a>
                    </p>
                    <p className="mt-0.5 tabular-nums">
                      Secondary:{' '}
                      <a href={hospitalInfo.secondaryPhoneHref} className="font-medium text-[#123D46] hover:underline">
                        {hospitalInfo.secondaryPhone}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C58B78]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#123D46]">Routine OPD Hours</p>
                    <p className="mt-0.5 text-[#253238]/85">{hospitalInfo.opdHours}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#253238]/70">{hospitalInfo.opdNote}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={hospitalInfo.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#123D46] px-4 py-3 text-sm font-medium text-white hover:bg-[#0d2f36]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Hospital</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#527D72]/35 bg-[#527D72]/10 px-4 py-3 text-sm font-medium text-[#123D46] hover:bg-[#527D72]/20"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-[#123D46]/12 bg-white p-7 sm:p-9">
              <h2 className="font-serif text-2xl font-medium text-[#123D46]">Send an Enquiry Message</h2>
              <p className="mt-1 text-sm text-[#253238]/75">
                For scheduling consultations, please use our dedicated appointment request form or call reception.
              </p>

              {storageMode === 'preview' && (
                <div className="mt-4 rounded-lg border border-[#C58B78]/40 bg-[#F4EDE4]/70 px-4 py-2.5 text-xs text-[#253238]">
                  <strong>Preview Mode:</strong> Messages are held temporarily in server memory during preview. Call{' '}
                  {hospitalInfo.primaryPhone} for urgent queries.
                </div>
              )}

              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {errorMsg && (
                <div role="alert" className="mt-5 flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-3.5 text-sm text-red-900">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div className="mt-5 flex items-start gap-2 rounded-lg border border-[#527D72]/40 bg-[#EDF2EF] p-4 text-sm text-[#123D46]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#527D72]" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[#123D46]">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-medium text-[#123D46]">
                    Mobile Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[#123D46]">
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-[#123D46]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-msg" className="mb-1.5 block text-xs font-medium text-[#123D46]">
                  Message *
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can our reception team assist you?"
                  className="w-full rounded-lg border border-[#123D46]/20 bg-[#F8F7F2]/50 px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-6 py-3 text-sm font-medium text-white hover:bg-[#0d2f36] disabled:opacity-60"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
