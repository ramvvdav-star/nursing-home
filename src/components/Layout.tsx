import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useHospital } from '../context/HospitalContext';
import { DEPARTMENTS, getWhatsAppUrl } from '../data/hospitalData';

export function Layout({ children }: { children: React.ReactNode }) {
  const { hospitalInfo } = useHospital();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false);
  const [resourceDropdownOpen, setResourceDropdownOpen] = useState(false);
  const [mobileDeptsExpanded, setMobileDeptsExpanded] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDeptDropdownOpen(false);
    setResourceDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  const womenChildDepts = DEPARTMENTS.filter((d) => d.category === 'Women & Child');
  const surgicalDepts = DEPARTMENTS.filter((d) => d.category === 'Surgical & Speciality');
  const diagnosticDepts = DEPARTMENTS.filter((d) => d.category === 'Diagnostics');

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F7F2] text-[#253238]">
      {/* Top Information Bar (Desktop/Tablet only to keep mobile sticky height <= 15%) */}
      <div className="hidden border-b border-[#123D46]/10 bg-[#123D46] text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <MapPin className="h-3.5 w-3.5 text-[#C58B78]" aria-hidden="true" />
              <span>{hospitalInfo.locality}</span>
            </span>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <Clock className="h-3.5 w-3.5 text-[#C58B78]" aria-hidden="true" />
              <span>Routine OPD: {hospitalInfo.opdHours}</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={hospitalInfo.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#F4EDE4] tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#C58B78]" aria-hidden="true" />
              <span>{hospitalInfo.primaryPhone}</span>
            </a>
            <Link
              to="/contact"
              className="border-l border-white/20 pl-4 font-medium text-[#F4EDE4] hover:underline whitespace-nowrap"
            >
              Urgent &amp; Reception Contact
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#123D46]/10 bg-[#F8F7F2]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Wordmark */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123D46] text-white transition-colors group-hover:bg-[#527D72]">
              <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
                <path
                  d="M16 5C10.5 5 6 9.5 6 15c0 7 10 12 10 12s10-5 10-12c0-5.5-4.5-10-10-10Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path d="M16 11v8M12 15h8" stroke="#C58B78" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block font-serif text-base font-semibold tracking-tight text-[#123D46] whitespace-nowrap sm:text-lg">
                SHIVESH NURSING HOME
              </span>
              <span className="hidden text-[10px] font-medium tracking-[0.16em] uppercase text-[#527D72] sm:block whitespace-nowrap">
                Maternity &amp; Multispeciality Centre
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-[#253238] xl:flex" aria-label="Primary">
            <Link to="/" className="hover:text-[#123D46] whitespace-nowrap shrink-0">
              Home
            </Link>
            <Link to="/about" className="hover:text-[#123D46] whitespace-nowrap shrink-0">
              About
            </Link>
            <Link to="/doctors" className="hover:text-[#123D46] whitespace-nowrap shrink-0">
              Doctors
            </Link>

            {/* Departments Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDeptDropdownOpen(true)}
              onMouseLeave={() => setDeptDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDeptDropdownOpen((v) => !v)}
                aria-expanded={deptDropdownOpen}
                className="inline-flex items-center gap-1 py-2 hover:text-[#123D46] whitespace-nowrap shrink-0"
              >
                <span>Departments</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {deptDropdownOpen && (
                <div className="absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 rounded-xl border border-[#123D46]/12 bg-white p-6 shadow-xl">
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <p className="mb-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#527D72]">
                        Women &amp; Child Care
                      </p>
                      <ul className="space-y-1.5 text-sm">
                        {womenChildDepts.map((dept) => (
                          <li key={dept.slug}>
                            <Link
                              to={`/departments/${dept.slug}`}
                              className="block rounded px-2 py-1 text-[#253238] hover:bg-[#F4EDE4] hover:text-[#123D46]"
                            >
                              {dept.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#527D72]">
                        Surgical &amp; Speciality
                      </p>
                      <ul className="space-y-1.5 text-sm">
                        {surgicalDepts.map((dept) => (
                          <li key={dept.slug}>
                            <Link
                              to={`/departments/${dept.slug}`}
                              className="block rounded px-2 py-1 text-[#253238] hover:bg-[#F4EDE4] hover:text-[#123D46]"
                            >
                              {dept.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#527D72]">
                        Diagnostics &amp; Lab
                      </p>
                      <ul className="space-y-1.5 text-sm">
                        {diagnosticDepts.map((dept) => (
                          <li key={dept.slug}>
                            <Link
                              to={`/departments/${dept.slug}`}
                              className="block rounded px-2 py-1 text-[#253238] hover:bg-[#F4EDE4] hover:text-[#123D46]"
                            >
                              {dept.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/facilities" className="hover:text-[#123D46] whitespace-nowrap shrink-0">
              Facilities
            </Link>

            {/* Patient Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setResourceDropdownOpen(true)}
              onMouseLeave={() => setResourceDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setResourceDropdownOpen((v) => !v)}
                aria-expanded={resourceDropdownOpen}
                className="inline-flex items-center gap-1 py-2 hover:text-[#123D46] whitespace-nowrap shrink-0"
              >
                <span>Patient Resources</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {resourceDropdownOpen && (
                <div className="absolute left-0 top-full z-50 w-64 rounded-xl border border-[#123D46]/12 bg-white p-3 shadow-xl">
                  <ul className="space-y-1 text-sm">
                    <li>
                      <Link
                        to="/patient-resources/pregnancy-care-guide"
                        className="block rounded px-3 py-2 hover:bg-[#F4EDE4] hover:text-[#123D46]"
                      >
                        Pregnancy Care Guide
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/patient-resources"
                        className="block rounded px-3 py-2 hover:bg-[#F4EDE4] hover:text-[#123D46]"
                      >
                        All Health &amp; Women&apos;s Guides
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/testimonials"
                        className="block rounded px-3 py-2 hover:bg-[#F4EDE4] hover:text-[#123D46]"
                      >
                        Patient Testimonials &amp; Reviews
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/gallery"
                        className="block rounded px-3 py-2 hover:bg-[#F4EDE4] hover:text-[#123D46]"
                      >
                        Hospital Gallery
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <Link to="/contact" className="hover:text-[#123D46] whitespace-nowrap shrink-0">
              Contact
            </Link>
          </nav>

          {/* Header Actions */}
          <div className="hidden items-center gap-3 sm:flex shrink-0">
            <a
              href={hospitalInfo.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#123D46]/20 px-3.5 py-2 text-xs font-medium text-[#123D46] transition-colors hover:bg-[#F4EDE4] whitespace-nowrap shrink-0"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#123D46] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0d2f36] whitespace-nowrap shrink-0"
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#123D46]/15 text-[#123D46] xl:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Slide-Out Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#F8F7F2] xl:hidden" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between border-b border-[#123D46]/10 px-4 py-4">
            <span className="font-serif text-base font-semibold text-[#123D46]">SHIVESH NURSING HOME</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#123D46]/15 text-[#123D46]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 space-y-2 px-5 py-6 text-base font-medium text-[#123D46]">
            <Link to="/" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              Home
            </Link>
            <Link to="/about" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              About the Hospital
            </Link>
            <Link to="/doctors" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              Our Doctors
            </Link>
            <Link to="/doctors/dr-saloni-chopra" className="block rounded-lg px-6 py-2 text-sm text-[#253238] hover:bg-[#F4EDE4]">
              Dr. Saloni Chopra
            </Link>
            <Link to="/doctors/dr-gaurav-chopra" className="block rounded-lg px-6 py-2 text-sm text-[#253238] hover:bg-[#F4EDE4]">
              Dr. Gaurav Chopra
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileDeptsExpanded((v) => !v)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]"
              >
                <span>Departments (12)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileDeptsExpanded ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              {mobileDeptsExpanded && (
                <div className="mt-1 space-y-1 pl-4">
                  {DEPARTMENTS.map((dept) => (
                    <Link
                      key={dept.slug}
                      to={`/departments/${dept.slug}`}
                      className="block rounded-lg px-3 py-2 text-sm text-[#253238] hover:bg-[#F4EDE4]"
                    >
                      {dept.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/facilities" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              Facilities &amp; Infrastructure
            </Link>
            <Link to="/patient-resources/pregnancy-care-guide" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              Pregnancy Care Guide
            </Link>
            <Link to="/patient-resources" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              Patient Resources
            </Link>
            <Link to="/testimonials" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              Patient Testimonials
            </Link>
            <Link to="/gallery" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              Gallery
            </Link>
            <Link to="/contact" className="block rounded-lg px-3 py-2.5 hover:bg-[#F4EDE4]">
              Contact Us
            </Link>

            <div className="mt-6 space-y-3 border-t border-[#123D46]/10 pt-6">
              <Link
                to="/book-appointment"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123D46] px-4 py-3 text-sm font-medium text-white"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={hospitalInfo.primaryPhoneHref}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-[#123D46]/20 px-3 py-2.5 text-sm text-[#123D46]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-[#527D72]/30 bg-[#527D72]/10 px-3 py-2.5 text-sm text-[#123D46]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <p className="pt-2 text-xs text-[#253238]/75">
                {hospitalInfo.address} · OPD: {hospitalInfo.opdHours}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>

      {/* Floating Contact Controls (Compact floating stack on desktop; unobtrusive side action buttons on mobile) */}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire via WhatsApp"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#527D72] px-4 text-xs font-medium text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#43685f]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp Enquiry</span>
        </a>
        <a
          href={hospitalInfo.primaryPhoneHref}
          aria-label="Call Shivesh Nursing Home"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#123D46] px-4 text-xs font-medium text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#0d2f36]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline tabular-nums">{hospitalInfo.primaryPhone}</span>
        </a>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#123D46]/15 bg-[#123D46] text-[#F8F7F2]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand & Address */}
            <div>
              <h2 className="font-serif text-xl font-medium text-white">Shivesh Nursing Home &amp; Maternity Centre</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Compassionate maternity care, women&apos;s healthcare, paediatrics, surgical consultations, and diagnostic
                support in Vikaspuri, West Delhi.
              </p>
              <div className="mt-5 space-y-2.5 text-sm text-white/85">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B78]" aria-hidden="true" />
                  <span>{hospitalInfo.address}</span>
                </p>
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="h-4 w-4 shrink-0 text-[#C58B78]" aria-hidden="true" />
                  <span>
                    <a href={hospitalInfo.primaryPhoneHref} className="hover:underline">
                      {hospitalInfo.primaryPhone}
                    </a>{' '}
                    ·{' '}
                    <a href={hospitalInfo.secondaryPhoneHref} className="hover:underline">
                      {hospitalInfo.secondaryPhone}
                    </a>
                  </span>
                </p>
                <p className="flex items-start gap-2 text-xs text-white/75">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C58B78]" aria-hidden="true" />
                  <span>Routine OPD: {hospitalInfo.opdHours}</span>
                </p>
              </div>
            </div>

            {/* Quick Navigation */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C58B78]">Hospital</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/85">
                <li>
                  <Link to="/about" className="hover:text-white hover:underline">
                    About the Hospital
                  </Link>
                </li>
                <li>
                  <Link to="/doctors" className="hover:text-white hover:underline">
                    Our Doctors
                  </Link>
                </li>
                <li>
                  <Link to="/doctors/dr-saloni-chopra" className="hover:text-white hover:underline">
                    Dr. Saloni Chopra
                  </Link>
                </li>
                <li>
                  <Link to="/doctors/dr-gaurav-chopra" className="hover:text-white hover:underline">
                    Dr. Gaurav Chopra
                  </Link>
                </li>
                <li>
                  <Link to="/facilities" className="hover:text-white hover:underline">
                    Facilities &amp; Infrastructure
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-white hover:underline">
                    Photo Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/testimonials" className="hover:text-white hover:underline">
                    Patient Testimonials
                  </Link>
                </li>
                <li>
                  <Link to="/patient-resources/pregnancy-care-guide" className="hover:text-white hover:underline">
                    Pregnancy Care Guide
                  </Link>
                </li>
              </ul>
            </div>

            {/* Medical Departments */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C58B78]">Departments</h3>
              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-white/85">
                {DEPARTMENTS.slice(0, 8).map((dept) => (
                  <li key={dept.slug}>
                    <Link to={`/departments/${dept.slug}`} className="hover:text-white hover:underline">
                      {dept.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/departments/diagnostic-services" className="hover:text-white hover:underline">
                    Diagnostics, Ultrasound &amp; Lab
                  </Link>
                </li>
              </ul>
            </div>

            {/* Appointment & Legal */}
            <div>
              <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C58B78]">Appointments &amp; Info</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Online enquiries are requests for consultation slots and are confirmed by our reception staff.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C58B78] px-4 py-2.5 text-sm font-medium text-[#123D46] transition-colors hover:bg-[#d39c8a]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </Link>
                <a
                  href={hospitalInfo.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
              <ul className="mt-6 space-y-1.5 text-xs text-white/75">
                <li>
                  <Link to="/privacy-policy" className="hover:text-white hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/medical-disclaimer" className="hover:text-white hover:underline">
                    Medical Disclaimer
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="inline-flex items-center gap-1 hover:text-white hover:underline">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Management Portal</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Shivesh Nursing Home &amp; Maternity Centre, Vikaspuri, New Delhi. All rights
              reserved.
            </p>
            <p>
              Reference domain: {hospitalInfo.domainNote} · Official social accounts to be linked upon verification.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
