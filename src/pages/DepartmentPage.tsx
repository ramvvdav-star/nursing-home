import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Info, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppointmentForm } from '../components/AppointmentForm';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';
import { DEPARTMENTS, MATERNITY_JOURNEY_STEPS } from '../data/hospitalData';

export function DepartmentPage({ slug }: { slug: string }) {
  const { hospitalInfo } = useHospital();
  const department = DEPARTMENTS.find((d) => d.slug === slug) || DEPARTMENTS[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const isObstetrics = department.slug === 'obstetrics-maternity';
  const defaultDoctor =
    department.slug === 'paediatrics' ? 'Dr. Gaurav Chopra' : 'Dr. Saloni Chopra';

  return (
    <>
      <SEOHead
        title={department.seoTitle}
        description={department.seoDescription}
        path={`/departments/${department.slug}`}
      />

      <PageHeader
        kicker={department.category}
        title={department.name}
        subtitle={department.heroIntro}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Departments', to: '/#departments' },
          { label: department.name },
        ]}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Main Clinical Editorial Column */}
          <div className="space-y-12 lg:col-span-8">
            {department.editorialImage && (
              <div className="overflow-hidden rounded-2xl border border-[#123D46]/10 bg-[#F4EDE4] aspect-[16/9]">
                <EditorialImage
                  src={department.editorialImage}
                  alt={department.name}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            {/* Conditions & Services Covered */}
            <div className="rounded-2xl border border-[#123D46]/10 bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-medium text-[#123D46]">
                Services &amp; Conditions Managed
              </h2>
              <p className="mt-2 text-sm text-[#253238]/75">
                Core clinical consultations, evaluations, and procedures coordinated within {department.name}.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {department.servicesCovered.map((service) => (
                  <li key={service} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#253238]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#527D72]" aria-hidden="true" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>

              {department.clinicalNote && (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#C58B78]/35 bg-[#F4EDE4]/70 p-4 text-xs leading-relaxed text-[#253238]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#123D46]" aria-hidden="true" />
                  <span>{department.clinicalNote}</span>
                </div>
              )}
            </div>

            {/* Consultation Approach */}
            <div className="rounded-2xl border border-[#123D46]/10 bg-[#F4EDE4]/50 p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-medium text-[#123D46]">
                What to Expect During Your Consultation
              </h2>
              <div className="mt-5 space-y-4">
                {department.consultationApproach.map((point, idx) => (
                  <div key={point} className="flex items-start gap-3.5">
                    <span className="font-mono text-xs font-semibold text-[#C58B78] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm leading-relaxed text-[#253238]/90">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded Pregnancy Journey on Obstetrics Page */}
            {isObstetrics && (
              <div className="rounded-2xl border border-[#123D46]/10 bg-white p-6 sm:p-8">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
                  Antenatal to Postnatal Roadmap
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium text-[#123D46]">
                  Your 7-Stage Pregnancy Care Journey
                </h2>
                <div className="mt-6 space-y-4">
                  {MATERNITY_JOURNEY_STEPS.map((st) => (
                    <div key={st.step} className="flex items-start gap-4 border-t border-[#123D46]/10 pt-4">
                      <span className="font-mono text-xs font-semibold text-[#527D72] tabular-nums">{st.step}</span>
                      <div>
                        <h3 className="font-serif text-lg font-medium text-[#123D46]">{st.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#253238]/80">{st.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Department FAQs */}
            {department.faqs.length > 0 && (
              <div className="rounded-2xl border border-[#123D46]/10 bg-white p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-medium text-[#123D46]">Frequently Asked Questions</h2>
                <div className="mt-5 divide-y divide-[#123D46]/10">
                  {department.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.question} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 text-left font-medium text-[#123D46]"
                        >
                          <span className="text-sm sm:text-base">{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 text-sm leading-relaxed text-[#253238]/85">{faq.answer}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Appointment Form for This Department */}
            <div>
              <h2 className="mb-4 font-serif text-2xl font-medium text-[#123D46]">
                Enquire About {department.name}
              </h2>
              <AppointmentForm defaultDepartment={department.name} defaultDoctor={defaultDoctor} />
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#123D46]/12 bg-[#123D46] p-6 text-white">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C58B78]">OPD Assistance</p>
              <h3 className="mt-2 font-serif text-xl font-medium">Speak With Our Reception</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/80">
                Routine OPD: {hospitalInfo.opdHours}. Call to verify specialist slot timings before visiting.
              </p>
              <a
                href={hospitalInfo.primaryPhoneHref}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#C58B78] px-4 py-2.5 text-sm font-semibold text-[#123D46] hover:bg-[#d39c8a]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{hospitalInfo.primaryPhone}</span>
              </a>
            </div>

            <div className="rounded-2xl border border-[#123D46]/10 bg-white p-6">
              <h3 className="font-serif text-lg font-medium text-[#123D46]">All Departments</h3>
              <ul className="mt-4 divide-y divide-[#123D46]/10 text-sm">
                {DEPARTMENTS.map((dept) => {
                  const active = dept.slug === department.slug;
                  return (
                    <li key={dept.slug}>
                      <Link
                        to={`/departments/${dept.slug}`}
                        className={`flex items-center justify-between py-2.5 transition-colors ${
                          active ? 'font-semibold text-[#123D46]' : 'text-[#253238]/80 hover:text-[#123D46]'
                        }`}
                      >
                        <span>{dept.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
