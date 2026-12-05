import { Accessibility, ArrowRight, Building2, Calendar, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';
import { EDITORIAL_IMAGES, FACILITIES_LIST } from '../data/hospitalData';

export function FacilitiesPage() {
  const { hospitalInfo } = useHospital();

  return (
    <>
      <SEOHead
        title="Facilities & Infrastructure | Shivesh Nursing Home & Maternity Centre"
        description="Explore our ground-floor wheelchair-accessible facility in Vikaspuri featuring Operation Theatre, Ultrasound, Pathology Laboratory, ECG, Pharmacy, and Patient Waiting Area."
        path="/facilities"
      />

      <PageHeader
        kicker="Hospital Infrastructure"
        title="Facilities & Infrastructure"
        subtitle="Thoughtfully organised ground-floor clinical spaces in Shankar Garden, Vikaspuri—supporting maternity care, surgical procedures, and on-site diagnostics."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Facilities & Infrastructure' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Feature Intro */}
          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#123D46]/10 bg-white p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-[#F4EDE4] aspect-[4/3]">
                <EditorialImage
                  src={EDITORIAL_IMAGES.clinicalDiagnostics}
                  alt="Clean diagnostic and consultation suite"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
                Designed for Comfort &amp; Safety
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#123D46]">
                Ground-Floor Access With Integrated Clinical Support
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#253238]/85">
                Expectant mothers, recovering surgical patients, new parents with strollers, and senior visitors benefit
                from our ground-floor location opposite Rajmandir in Vikaspuri, eliminating steep stair climbs for
                routine consultations and diagnostic tests.
              </p>
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#F4EDE4] p-4 text-sm text-[#123D46]">
                <Accessibility className="h-5 w-5 shrink-0 text-[#527D72]" aria-hidden="true" />
                <span>Wheelchair-accessible ground-floor entry at A-96, Shankar Garden, Vikaspuri.</span>
              </div>
            </div>
          </div>

          {/* Facilities Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FACILITIES_LIST.map((facility, idx) => (
              <div
                key={facility.id}
                className="flex flex-col justify-between rounded-2xl border border-[#123D46]/10 bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#527D72]">
                    <span>{facility.category}</span>
                    <span className="font-mono tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="mt-4 flex items-center gap-2.5">
                    <Building2 className="h-5 w-5 text-[#C58B78]" aria-hidden="true" />
                    <h3 className="font-serif text-xl font-medium text-[#123D46]">{facility.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#253238]/85">{facility.description}</p>
                </div>

                {facility.note && (
                  <p className="mt-4 border-t border-[#123D46]/10 pt-3 text-xs leading-relaxed text-[#527D72]">
                    {facility.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Links */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#123D46] p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl font-medium">Need Diagnostic or Consultation Assistance?</h2>
              <p className="mt-1 text-sm text-white/80">
                Routine OPD hours: {hospitalInfo.opdHours}. Call ahead for ultrasound preparation or lab fasting timing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={hospitalInfo.primaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Reception</span>
              </a>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-lg bg-[#C58B78] px-4 py-2.5 text-sm font-semibold text-[#123D46] hover:bg-[#d39c8a]"
              >
                <span>View Hospital Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#123D46] hover:bg-[#F4EDE4]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Visit</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
