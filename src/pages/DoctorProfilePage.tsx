import { Calendar, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppointmentForm } from '../components/AppointmentForm';
import { DoctorPortraitFrame } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';

export function DoctorProfilePage({ slug }: { slug: string }) {
  const { doctors, hospitalInfo } = useHospital();
  const doctor = doctors.find((d) => d.slug === slug) || doctors[0];

  const isSaloni = doctor.slug === 'dr-saloni-chopra';

  return (
    <>
      <SEOHead
        title={`${doctor.name} | ${doctor.role} – Shivesh Nursing Home`}
        description={`${doctor.name} (${doctor.qualifications}) at Shivesh Nursing Home & Maternity Centre, Vikaspuri, New Delhi. Book a consultation enquiry.`}
        path={`/doctors/${doctor.slug}`}
      />

      <PageHeader
        kicker="Doctor Profile"
        title={doctor.name}
        subtitle={doctor.role}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Doctors', to: '/doctors' },
          { label: doctor.name },
        ]}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Portrait & Quick Facts */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#123D46]/12 bg-white">
              <div className="aspect-[4/5]">
                <DoctorPortraitFrame photoUrl={doctor.photoUrl} name={doctor.name} initials={doctor.initials} />
              </div>
              <div className="space-y-4 p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#527D72]">Medical Qualifications</p>
                  <p className="mt-1 text-sm font-medium text-[#123D46]">{doctor.qualifications}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#527D72]">Experience</p>
                  <p className="mt-1 text-sm font-medium text-[#123D46]">{doctor.experience}</p>
                </div>
                {doctor.registration && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#527D72]">
                      Professional Registration
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#123D46]">
                      <ShieldCheck className="h-4 w-4 text-[#527D72]" aria-hidden="true" />
                      <span>{doctor.registration}</span>
                    </p>
                  </div>
                )}
                <div className="border-t border-[#123D46]/10 pt-4">
                  <a
                    href={hospitalInfo.primaryPhoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#123D46] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0d2f36]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Reception</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bio, Clinical Interests & Consultation Form */}
          <div className="space-y-10 lg:col-span-8">
            <div className="rounded-2xl border border-[#123D46]/10 bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-medium text-[#123D46]">Clinical Background</h2>
              <p className="mt-4 text-base leading-relaxed text-[#253238]/85">{doctor.bio}</p>

              <h3 className="mt-8 font-serif text-xl font-medium text-[#123D46]">Specialisations</h3>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {doctor.specialisations.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-sm text-[#253238]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#527D72]" aria-hidden="true" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 font-serif text-xl font-medium text-[#123D46]">
                {isSaloni ? 'Areas of Clinical Interest' : 'Areas of Practice'}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {doctor.areasOfInterest.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#253238]/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C58B78]" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl bg-[#F4EDE4] p-4 text-xs leading-relaxed text-[#253238]">
                <strong>OPD &amp; Profile Notice:</strong> {doctor.consultationNote}{' '}
                <Link to="/admin" className="font-medium text-[#123D46] underline">
                  Hospital management can update profile details here.
                </Link>
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#123D46]" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-medium text-[#123D46]">
                  Request a Consultation With {doctor.name}
                </h2>
              </div>
              <AppointmentForm
                defaultDoctor={doctor.name}
                defaultDepartment={isSaloni ? 'Obstetrics & Maternity Care' : 'Paediatrics & Child Healthcare'}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
