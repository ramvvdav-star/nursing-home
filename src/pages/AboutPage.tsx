import { ArrowRight, Calendar, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage, GalleryPlaceholderFrame } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';
import { EDITORIAL_IMAGES } from '../data/hospitalData';

export function AboutPage() {
  const { hospitalInfo, doctors, gallery } = useHospital();
  const drSaloni = doctors[0];

  return (
    <>
      <SEOHead
        title="About Shivesh Nursing Home & Maternity Centre | Vikaspuri, New Delhi"
        description="Learn about our healthcare philosophy, medical leadership, maternity approach, multispeciality services, and diagnostic capabilities in Vikaspuri, West Delhi."
        path="/about"
      />

      <PageHeader
        kicker="About the Hospital"
        title="Thoughtful, Family-Centred Healthcare in West Delhi"
        subtitle="Shivesh Nursing Home & Maternity Centre combines focused women's healthcare and maternity support with essential multispeciality consultations and diagnostics in Shankar Garden, Vikaspuri."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About the Hospital' }]}
      />

      {/* 1. Introduction & 2. Healthcare Philosophy */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
              01. Introduction &amp; Philosophy
            </p>
            <h2 className="font-serif text-3xl font-medium text-[#123D46]">
              Medical Rigour Grounded in Empathy
            </h2>
            <p className="text-base leading-relaxed text-[#253238]/85">
              Located at A-96, Ground Floor, Shankar Garden (Opposite Rajmandir), Vikaspuri, New Delhi, Shivesh Nursing
              Home &amp; Maternity Centre serves individuals and families seeking clear, ethical, and attentive clinical
              guidance.
            </p>
            <p className="text-base leading-relaxed text-[#253238]/85">
              Our healthcare philosophy centres on listening patiently, explaining diagnostic findings in plain
              language, avoiding unnecessary interventions, and supporting mothers, children, and families through every
              phase of wellness and recovery.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#123D46]/10 bg-[#F4EDE4] aspect-[4/3]">
              <EditorialImage
                src={EDITORIAL_IMAGES.welcomeLounge}
                alt="Calm consultation environment reflecting patient-centred care"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Medical Leadership & 4. Approach to Maternity Care */}
      <section className="border-y border-[#123D46]/10 bg-white py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-[#123D46]/10 bg-[#F8F7F2] p-8">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#527D72]">02. Medical Leadership</p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#123D46]">
              Led by Experienced Specialist Guidance
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#253238]/85">
              Women&apos;s health and maternity services are led by <strong>{drSaloni.name}</strong> ({drSaloni.qualifications}),
              a Consultant Obstetrician, Gynaecologist, and Infertility Specialist with {drSaloni.experience} and Delhi
              Medical Council registration {drSaloni.registration}. Associated consultant <strong>Dr. Gaurav Chopra</strong>{' '}
              supports families across Paediatrics and General Medicine.
            </p>
            <Link
              to="/doctors"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D46] hover:underline"
            >
              <span>Meet Our Doctors</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-[#123D46]/10 bg-[#F8F7F2] p-8">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#527D72]">
              03. Approach to Maternity Care
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#123D46]">
              Structured Support From Confirmation to Postnatal Recovery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#253238]/85">
              We treat pregnancy not as a series of isolated tests, but as a continuous partnership. Expectant mothers
              receive scheduled antenatal check-ups, coordinated ultrasound scans, nutritional and high-risk monitoring,
              thoughtful delivery planning (normal, painless, or Caesarean as indicated), and attentive postnatal and
              newborn follow-up.
            </p>
            <Link
              to="/departments/obstetrics-maternity"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D46] hover:underline"
            >
              <span>Explore Obstetrics &amp; Maternity</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Multispeciality Services, 6. Diagnostics, 7. Patient Experience */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t border-[#123D46]/15 pt-5">
              <span className="font-mono text-xs text-[#C58B78]">04</span>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#123D46]">Multispeciality Services</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#253238]/80">
                Beyond obstetrics, gynaecology, and fertility care, patients have access to Paediatrics, General &amp;
                Laparoscopic Surgery, Urology, Orthopaedics, Physiotherapy, and Dermatology consultations.
              </p>
            </div>
            <div className="border-t border-[#123D46]/15 pt-5">
              <span className="font-mono text-xs text-[#C58B78]">05</span>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#123D46]">Diagnostic Capabilities</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#253238]/80">
                In-house Ultrasound imaging, Pathology Laboratory sample collection, and 12-lead ECG testing help doctors
                review results promptly without inconveniencing expectant mothers or elderly patients.
              </p>
            </div>
            <div className="border-t border-[#123D46]/15 pt-5">
              <span className="font-mono text-xs text-[#C58B78]">06</span>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#123D46]">Commitment to Patient Comfort</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#253238]/80">
                Our ground-floor location with wheelchair-accessible entry, clean patient waiting lounge, and courteous
                reception staff helps reduce stress during clinic visits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Hospital Photo Gallery Preview */}
      <section className="border-t border-[#123D46]/10 bg-[#F4EDE4]/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">07. Facility Tour</p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-[#123D46]">Hospital Photo Gallery</h2>
            </div>
            <Link to="/gallery" className="text-sm font-semibold text-[#123D46] hover:underline">
              View All Categories →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.slice(0, 3).map((item) => (
              <Link key={item.id} to="/gallery" className="overflow-hidden rounded-xl border border-[#123D46]/10 bg-white">
                <div className="aspect-[4/3]">
                  <GalleryPlaceholderFrame imageUrl={item.imageUrl} title={item.title} category={item.category} />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#527D72]">{item.category}</p>
                  <p className="mt-1 font-serif text-base font-medium text-[#123D46]">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact CTA */}
      <section className="bg-[#123D46] py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-medium sm:text-3xl">Visit or Connect With Our Team</h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/80">
              <MapPin className="h-4 w-4 text-[#C58B78]" aria-hidden="true" />
              <span>{hospitalInfo.address}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={hospitalInfo.primaryPhoneHref}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{hospitalInfo.primaryPhone}</span>
            </a>
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C58B78] px-5 py-3 text-sm font-semibold text-[#123D46] hover:bg-[#d39c8a]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book an Appointment</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
