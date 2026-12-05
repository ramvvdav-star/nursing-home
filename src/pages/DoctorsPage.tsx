import { ArrowRight, Calendar, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DoctorPortraitFrame } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';

export function DoctorsPage() {
  const { doctors } = useHospital();

  return (
    <>
      <SEOHead
        title="Our Doctors | Dr. Saloni Chopra & Dr. Gaurav Chopra – Shivesh Nursing Home"
        description="Meet the medical leadership at Shivesh Nursing Home & Maternity Centre, Vikaspuri: Dr. Saloni Chopra (Obstetrics, Gynaecology & Infertility) and Dr. Gaurav Chopra (Paediatrics & General Medicine)."
        path="/doctors"
      />

      <PageHeader
        kicker="Medical Team"
        title="Our Doctors"
        subtitle="Experienced clinical specialists dedicated to women's health, maternity care, paediatrics, and family medicine in Vikaspuri, New Delhi."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Doctors' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {doctors.map((doc) => (
            <article
              key={doc.slug}
              className="overflow-hidden rounded-2xl border border-[#123D46]/12 bg-white shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="aspect-[4/5] lg:col-span-4 lg:aspect-auto lg:min-h-[380px]">
                  <DoctorPortraitFrame photoUrl={doc.photoUrl} name={doc.name} initials={doc.initials} />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#527D72]">
                      <span className="font-medium uppercase tracking-wider">Consultant Profile</span>
                      {doc.registration && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            {doc.registration}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-2 font-serif text-3xl font-medium text-[#123D46]">{doc.name}</h2>
                    <p className="mt-1 text-base font-medium text-[#C58B78]">{doc.role}</p>

                    <dl className="mt-5 grid grid-cols-1 gap-4 border-y border-[#123D46]/10 py-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#527D72]">Qualifications</dt>
                        <dd className="mt-1 font-medium text-[#123D46]">{doc.qualifications}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-wider text-[#527D72]">Experience</dt>
                        <dd className="mt-1 font-medium text-[#123D46]">{doc.experience}</dd>
                      </div>
                    </dl>

                    <p className="mt-5 text-sm leading-relaxed text-[#253238]/85">{doc.bio}</p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#527D72]">Specialisations</p>
                      <p className="mt-1.5 text-sm text-[#123D46]">{doc.specialisations.join(' · ')}</p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to={`/doctors/${doc.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0d2f36]"
                    >
                      <span>View Full Profile</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/book-appointment"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#123D46]/20 px-5 py-2.5 text-sm font-medium text-[#123D46] hover:bg-[#F4EDE4]"
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      <span>Consultation Enquiry</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
