import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AppointmentForm } from '../components/AppointmentForm';
import {
  DoctorPortraitFrame,
  EditorialImage,
  GalleryPlaceholderFrame,
} from '../components/EditorialImage';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';
import {
  DEPARTMENTS,
  EDITORIAL_IMAGES,
  FACILITIES_LIST,
  MATERNITY_JOURNEY_STEPS,
  WHY_CHOOSE_POINTS,
  getWhatsAppUrl,
} from '../data/hospitalData';

export function HomePage() {
  const { hospitalInfo, doctors, gallery } = useHospital();
  const [deptFilter, setDeptFilter] = useState<'All' | 'Women & Child' | 'Surgical & Speciality' | 'Diagnostics'>('All');
  const [activeStep, setActiveStep] = useState(0);

  const drSaloni = doctors.find((d) => d.slug === 'dr-saloni-chopra') || doctors[0];
  const drGaurav = doctors.find((d) => d.slug === 'dr-gaurav-chopra') || doctors[1];

  const visibleDepartments =
    deptFilter === 'All' ? DEPARTMENTS : DEPARTMENTS.filter((d) => d.category === deptFilter);

  return (
    <>
      <SEOHead
        title="Shivesh Nursing Home & Maternity Centre | Vikaspuri, New Delhi"
        description="Compassionate maternity care, women's healthcare, gynaecology, fertility consultation, paediatrics & multispeciality services in Vikaspuri, West Delhi."
        path="/"
      />

      {/* C. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#123D46]/10 bg-[#F8F7F2]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
          {/* Left Editorial Copy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
              Vikaspuri, New Delhi · Maternity &amp; Multispeciality Care
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#123D46]">
              Every Life Deserves a Beautiful Beginning.
            </h1>
            <p className="mt-5 text-lg font-medium leading-relaxed text-[#253238]">
              Compassionate maternity care, trusted medical expertise and comprehensive healthcare for every stage of
              life.
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#253238]/80">
              At Shivesh Nursing Home &amp; Maternity Centre, we bring together experienced medical professionals,
              personalised attention and essential healthcare services to support individuals and families.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#0d2f36]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
              <a
                href="#departments"
                className="inline-flex items-center gap-2 rounded-lg border border-[#123D46]/25 bg-white px-5 py-3.5 text-sm font-medium text-[#123D46] transition-colors hover:bg-[#F4EDE4]"
              >
                <span>Explore Our Departments</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#123D46]/10 pt-5 text-xs text-[#253238]/75">
              <span>Doctor-led Care by Dr. Saloni Chopra</span>
              <span aria-hidden="true">·</span>
              <span>Shankar Garden, Vikaspuri</span>
              <span aria-hidden="true">·</span>
              <span>OPD Mon–Sat, 9:00 AM–7:45 PM</span>
            </div>
          </div>

          {/* Right Hero Photography + Subtle Floating Appointment Card */}
          <div className="relative flex flex-col justify-center lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#123D46]/10 bg-[#F4EDE4] aspect-[16/10] lg:aspect-auto lg:h-[500px]">
              <EditorialImage
                src={EDITORIAL_IMAGES.heroMaternity}
                alt="Expectant mother in a calm, sunlit maternity consultation environment"
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#123D46]/45 via-transparent to-transparent" />
            </div>

            {/* Subtle Floating Appointment Card */}
            <div className="mt-4 rounded-xl border border-[#123D46]/12 bg-white p-5 shadow-lg lg:absolute lg:-bottom-4 lg:left-6 lg:right-6 lg:mt-0">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#527D72]">
                    Consultation Desk · Vikaspuri
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-medium text-[#123D46]">
                    Request an OPD Slot or Diagnostic Visit
                  </p>
                  <p className="mt-0.5 text-xs text-[#253238]/75">
                    A-96, Ground Floor, Opposite Rajmandir · Mon–Sat 9:00 AM–7:45 PM
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2.5">
                  <a
                    href={hospitalInfo.primaryPhoneHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#123D46]/20 px-3.5 py-2.5 text-xs font-medium text-[#123D46] hover:bg-[#F4EDE4] whitespace-nowrap tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{hospitalInfo.primaryPhone}</span>
                  </a>
                  <Link
                    to="/book-appointment"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#C58B78] px-4 py-2.5 text-xs font-semibold text-[#123D46] hover:bg-[#d39c8a] whitespace-nowrap"
                  >
                    <span>Enquire Now</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Trust and Verified Statistics Section */}
      <section className="border-b border-[#123D46]/10 bg-[#123D46] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-white/15 sm:border-r sm:pr-6">
              <p className="font-serif text-3xl font-medium text-[#F4EDE4] tabular-nums">
                {hospitalInfo.googleRating} / 5
              </p>
              <p className="mt-1 text-sm font-medium text-white">Google Patient Rating</p>
              <p className="mt-0.5 text-xs text-white/70">Sourced from Google public listings</p>
            </div>
            <div className="border-white/15 lg:border-r lg:pr-6">
              <p className="font-serif text-3xl font-medium text-[#F4EDE4] tabular-nums">
                {hospitalInfo.googleReviewCount}
              </p>
              <p className="mt-1 text-sm font-medium text-white">Verified Google Reviews</p>
              <p className="mt-0.5 text-xs text-white/70">Sourced from Google Maps reviews</p>
            </div>
            <div className="border-white/15 sm:border-r sm:pr-6">
              <p className="font-serif text-3xl font-medium text-[#F4EDE4] tabular-nums">14–15 Years</p>
              <p className="mt-1 text-sm font-medium text-white">Dr. Saloni Chopra Experience</p>
              <p className="mt-0.5 text-xs text-white/70">MBBS, MD (Obs &amp; Gynae) · DMC-58926</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-[#F4EDE4] tabular-nums">12 Services</p>
              <p className="mt-1 text-sm font-medium text-white">Maternity, Specialities &amp; Diagnostics</p>
              <p className="mt-0.5 text-xs text-white/70">Ground-floor facility in Vikaspuri</p>
            </div>
          </div>
        </div>
      </section>

      {/* E. Welcome to Shivesh */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#123D46]/10 bg-[#F4EDE4] aspect-[4/3]">
              <EditorialImage
                src={EDITORIAL_IMAGES.welcomeLounge}
                alt="Serene consultation lounge reflecting Shivesh Nursing Home's patient-first healthcare approach"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
              Welcome to Shivesh Nursing Home
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#123D46] sm:text-4xl">
              Healthcare That Understands You.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#253238]/85">
              Situated in Shankar Garden, Vikaspuri, Shivesh Nursing Home &amp; Maternity Centre is built around calm,
              thoughtful clinical care—with a dedicated focus on women&apos;s healthcare and maternity support alongside
              essential family and surgical specialities.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#253238]/85">
              Whether you are visiting for your first antenatal check-up, seeking guidance on PCOS or fertility,
              bringing your child for routine immunisations, or coordinating diagnostic ultrasound and pathology tests,
              our team prioritises clear explanations and unhurried clinical attention.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#123D46]/10 pt-6 text-sm text-[#253238] sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C58B78]" aria-hidden="true" />
                <span>Personalised medical attention</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C58B78]" aria-hidden="true" />
                <span>Women&apos;s healthcare &amp; gynaecology</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C58B78]" aria-hidden="true" />
                <span>Pregnancy &amp; maternity support</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C58B78]" aria-hidden="true" />
                <span>Paediatric &amp; child healthcare</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C58B78]" aria-hidden="true" />
                <span>In-house diagnostic services</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C58B78]" aria-hidden="true" />
                <span>General &amp; laparoscopic surgery</span>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-lg border border-[#123D46]/25 bg-white px-5 py-3 text-sm font-medium text-[#123D46] hover:bg-[#F4EDE4]"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* F. Featured Departments (12) */}
      <section id="departments" className="border-y border-[#123D46]/10 bg-[#F4EDE4]/55 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
                Clinical Departments &amp; Diagnostics
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#123D46] sm:text-4xl">
                Comprehensive Care Under One Roof
              </h2>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#123D46]/12 bg-white p-1">
              {(['All', 'Women & Child', 'Surgical & Speciality', 'Diagnostics'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDeptFilter(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    deptFilter === cat
                      ? 'bg-[#123D46] text-white'
                      : 'text-[#253238] hover:bg-[#F4EDE4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDepartments.map((dept, index) => (
              <Link
                key={dept.slug}
                to={`/departments/${dept.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#123D46]/10 bg-white transition-all hover:border-[#123D46]/30 hover:shadow-md"
              >
                {dept.editorialImage ? (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4EDE4]">
                    <EditorialImage
                      src={dept.editorialImage}
                      alt={dept.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] w-full flex-col justify-between bg-gradient-to-br from-[#EDF2EF] via-[#F8F7F2] to-[#F4EDE4] p-6">
                    <div className="flex items-center justify-between text-xs text-[#527D72]">
                      <span>{dept.category}</span>
                      <span className="font-mono tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <span className="font-serif text-xl font-medium text-[#123D46]">{dept.shortTitle}</span>
                      <Stethoscope className="h-6 w-6 text-[#527D72]/70" aria-hidden="true" />
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-[#527D72]">{dept.category}</p>
                    <h3 className="mt-1.5 font-serif text-xl font-medium text-[#123D46] group-hover:text-[#527D72]">
                      {dept.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#253238]/80">{dept.summary}</p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#123D46]">
                    <span>Explore Department</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* G. Meet Our Doctors */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">Medical Leadership</p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#123D46] sm:text-4xl">
              Meet Our Doctors
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#253238]/80">
              Clinical consultations led by experienced specialists committed to respectful communication and attentive
              follow-up.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Lead Doctor: Dr. Saloni Chopra */}
            <div className="overflow-hidden rounded-2xl border border-[#123D46]/12 bg-white lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="aspect-[4/5] sm:col-span-5 sm:aspect-auto sm:min-h-[360px]">
                  <DoctorPortraitFrame
                    photoUrl={drSaloni.photoUrl}
                    name={drSaloni.name}
                    initials={drSaloni.initials}
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                  <div>
                    <p className="text-xs font-medium text-[#527D72]">
                      Lead Consultant · {drSaloni.registration}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#123D46] sm:text-3xl">
                      {drSaloni.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#C58B78]">{drSaloni.role}</p>
                    <p className="mt-4 text-sm font-medium text-[#123D46]">{drSaloni.qualifications}</p>
                    <p className="mt-1 text-xs text-[#253238]/75">{drSaloni.experience}</p>
                    <p className="mt-4 text-sm leading-relaxed text-[#253238]/85">{drSaloni.bio}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[#123D46]/10 pt-5">
                    <Link
                      to="/book-appointment"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#123D46] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#0d2f36]"
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book Appointment</span>
                    </Link>
                    <Link
                      to={`/doctors/${drSaloni.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#123D46]/20 px-4 py-2.5 text-xs font-medium text-[#123D46] hover:bg-[#F4EDE4]"
                    >
                      <span>View Full Profile</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Associated Doctor: Dr. Gaurav Chopra */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#123D46]/12 bg-white lg:col-span-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 lg:grid-cols-1">
                <div className="h-52 sm:col-span-5 sm:h-auto lg:h-52">
                  <DoctorPortraitFrame
                    photoUrl={drGaurav.photoUrl}
                    name={drGaurav.name}
                    initials={drGaurav.initials}
                  />
                </div>
                <div className="p-6 sm:col-span-7 sm:p-7 lg:col-span-1">
                  <p className="text-xs font-medium text-[#527D72]">Associated Consultant</p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#123D46]">{drGaurav.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#C58B78]">{drGaurav.role}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#253238]/75">
                    Specialties: Paediatrics &amp; General Medicine · {drGaurav.qualifications}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#253238]/85">{drGaurav.bio}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-[#123D46]/10 px-6 py-5 sm:px-7">
                <Link
                  to={`/doctors/${drGaurav.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#123D46]/20 px-4 py-2.5 text-xs font-medium text-[#123D46] hover:bg-[#F4EDE4]"
                >
                  <span>View Profile &amp; OPD Note</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Why Choose Shivesh */}
      <section className="border-y border-[#123D46]/10 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">Our Commitment</p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#123D46] sm:text-4xl">
              Why Families Choose Shivesh Nursing Home
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_POINTS.map((item) => (
              <div key={item.number} className="border-t border-[#123D46]/15 pt-5">
                <span className="font-mono text-xs font-medium text-[#C58B78] tabular-nums">{item.number}</span>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#123D46]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#253238]/80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. Maternity Journey Section */}
      <section className="bg-[#F8F7F2] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
                Step-by-Step Maternity Care
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#123D46] sm:text-4xl">
                Your Maternity Journey With Us
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#253238]/80">
                From the reassurance of your first positive test to postnatal recovery and newborn check-ups, every
                milestone is structured clearly so you always know what comes next.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#123D46]/10 bg-[#F4EDE4] aspect-[4/3]">
                <EditorialImage
                  src={EDITORIAL_IMAGES.motherNewborn}
                  alt="Mother holding her newborn in a quiet, sunlit postnatal suite"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-6">
                <Link
                  to="/patient-resources/pregnancy-care-guide"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123D46] hover:underline"
                >
                  <span>Read Our Complete Pregnancy Care Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {MATERNITY_JOURNEY_STEPS.map((stage, idx) => {
                const isSelected = activeStep === idx;
                return (
                  <motion.button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className={`w-full rounded-xl border p-5 text-left transition-colors ${
                      isSelected
                        ? 'border-[#123D46] bg-white shadow-sm'
                        : 'border-[#123D46]/10 bg-white/70 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums ${
                          isSelected ? 'bg-[#123D46] text-white' : 'bg-[#F4EDE4] text-[#123D46]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div>
                        <h3 className="font-serif text-lg font-medium text-[#123D46]">{stage.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#253238]/80">{stage.detail}</p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* J. Facilities Gallery-Style Section */}
      <section className="border-y border-[#123D46]/10 bg-[#123D46] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C58B78]">
                Infrastructure &amp; Accessibility
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl">
                Facilities Designed for Safe, Accessible Care
              </h2>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 shrink-0"
            >
              <span>View All Facilities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
            {/* Feature Visual Tile */}
            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#0e323a] md:col-span-5">
              <div className="aspect-[4/3]">
                <EditorialImage
                  src={EDITORIAL_IMAGES.clinicalDiagnostics}
                  alt="Clean diagnostic ultrasound and clinical examination environment"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-[#C58B78]">Ground Floor · Vikaspuri</p>
                <h3 className="mt-1.5 font-serif text-xl font-medium text-white">
                  Integrated Clinical &amp; Diagnostic Wing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Ultrasound, Pathology Laboratory, ECG, Operation Theatre, and wheelchair-accessible reception organised
                  on the ground floor for comfortable movement.
                </p>
              </div>
            </div>

            {/* Facility Architectural Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-7">
              {FACILITIES_LIST.slice(0, 6).map((facility) => (
                <div
                  key={facility.id}
                  className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#C58B78]">
                      <span>{facility.category}</span>
                      <Building2 className="h-4 w-4 opacity-70" aria-hidden="true" />
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-medium text-white">{facility.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">{facility.description}</p>
                  </div>
                  {facility.note && <p className="mt-3 text-[11px] text-[#F4EDE4]/75">{facility.note}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* K. Patient Testimonials & Verified Google Reviews */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#123D46]/12 bg-white p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
                  Patient Feedback · Sourced from Google
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#123D46]">
                  Trusted by Families Across West Delhi
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#253238]/85">
                  Shivesh Nursing Home &amp; Maternity Centre holds a{' '}
                  <strong className="font-semibold text-[#123D46]">
                    {hospitalInfo.googleRating} out of 5 rating across {hospitalInfo.googleReviewCount} public Google
                    reviews
                  </strong>
                  . To preserve patient authenticity and medical ethics, we do not publish unverified or fabricated
                  patient stories on our website—you can inspect live community feedback directly on Google.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={hospitalInfo.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-5 py-3 text-sm font-medium text-white hover:bg-[#0d2f36]"
                  >
                    <span>Read Verified Google Reviews</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    to="/testimonials"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#123D46]/20 px-5 py-3 text-sm font-medium text-[#123D46] hover:bg-[#F4EDE4]"
                  >
                    <span>Review Transparency Policy</span>
                  </Link>
                </div>
              </div>
              <div className="rounded-xl bg-[#F4EDE4] p-7 text-center lg:col-span-5">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#527D72]">
                  Google Public Rating
                </p>
                <p className="mt-2 font-serif text-5xl font-medium text-[#123D46] tabular-nums">
                  {hospitalInfo.googleRating}
                  <span className="text-2xl text-[#253238]/60"> / 5</span>
                </p>
                <p className="mt-2 text-sm font-medium text-[#253238] tabular-nums">
                  Based on {hospitalInfo.googleReviewCount} Google Reviews
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#253238]/75">
                  Management-approved written patient stories will be featured here as they are verified for
                  publication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* L. Photo Gallery Preview */}
      <section className="border-t border-[#123D46]/10 bg-[#F4EDE4]/45 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">Hospital Tour</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#123D46]">Hospital Photo Gallery</h2>
              <p className="mt-2 max-w-xl text-sm text-[#253238]/80">
                Dedicated photographic spaces reserved for authentic Shivesh Nursing Home facility images supplied by
                hospital management.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123D46] hover:underline"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group overflow-hidden rounded-xl border border-[#123D46]/10 bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <GalleryPlaceholderFrame imageUrl={item.imageUrl} title={item.title} category={item.category} />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#527D72]">{item.category}</p>
                  <p className="mt-1 font-serif text-base font-medium text-[#123D46] group-hover:underline">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Inline Appointment Enquiry & M. Final CTA */}
      <section className="border-t border-[#123D46]/10 bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">
              Connect With Us
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#123D46] sm:text-4xl">
              Your Health and Your Family Deserve Thoughtful Care.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#253238]/85">
              Connect with the Shivesh healthcare team to enquire about consultations and available services.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#123D46]/10 pt-6 text-sm">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C58B78]" aria-hidden="true" />
                <span>{hospitalInfo.address}</span>
              </p>
              <p className="flex items-center gap-3 tabular-nums">
                <Phone className="h-5 w-5 shrink-0 text-[#C58B78]" aria-hidden="true" />
                <span>
                  {hospitalInfo.primaryPhone} · {hospitalInfo.secondaryPhone}
                </span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={hospitalInfo.primaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-5 py-3 text-sm font-medium text-white hover:bg-[#0d2f36]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call the Hospital</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#527D72]/35 bg-[#527D72]/10 px-5 py-3 text-sm font-medium text-[#123D46] hover:bg-[#527D72]/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={hospitalInfo.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#123D46]/20 px-5 py-3 text-sm font-medium text-[#123D46] hover:bg-[#F4EDE4]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AppointmentForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
