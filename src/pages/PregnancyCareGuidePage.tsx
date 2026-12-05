import { AlertTriangle, ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { EDITORIAL_IMAGES, HEALTH_ARTICLES, MATERNITY_JOURNEY_STEPS } from '../data/hospitalData';

export function PregnancyCareGuidePage() {
  const pregnancyArticles = HEALTH_ARTICLES.filter((a) => a.category === 'Pregnancy Care');

  return (
    <>
      <SEOHead
        title="Pregnancy Care Guide | Maternity & Antenatal Info – Shivesh Nursing Home"
        description="Trimester-by-trimester pregnancy care guide, antenatal consultation preparation, and warning signs from Shivesh Nursing Home & Maternity Centre, Vikaspuri."
        path="/patient-resources/pregnancy-care-guide"
      />

      <PageHeader
        kicker="Patient Education"
        title="Pregnancy Care Guide"
        subtitle="Practical, trimester-by-trimester educational guidance to help expectant mothers prepare for antenatal visits, screening milestones, and childbirth."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Patient Resources', to: '/patient-resources' },
          { label: 'Pregnancy Care Guide' },
        ]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Intro */}
          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-[#123D46]/10 bg-white p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-[#F4EDE4] aspect-[4/3]">
                <EditorialImage
                  src={EDITORIAL_IMAGES.motherNewborn}
                  alt="Maternal and newborn care environment"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">Antenatal Education</p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#123D46]">
                Informed Pregnancy Care, One Milestone at a Time
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#253238]/85">
                Every pregnancy progresses differently. Understanding routine screenings, nutritional habits, and
                urgent warning symptoms empowers you to communicate clearly with your obstetrician during each visit.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-5 py-3 text-sm font-medium text-white hover:bg-[#0d2f36]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Antenatal Consultation</span>
                </Link>
                <Link
                  to="/departments/obstetrics-maternity"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#123D46]/20 px-5 py-3 text-sm font-medium text-[#123D46] hover:bg-[#F4EDE4]"
                >
                  <span>Obstetrics Department</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Trimester Articles */}
          <div className="mt-14 space-y-8">
            {pregnancyArticles.map((article, idx) => (
              <article
                key={article.id}
                id={article.id}
                className="rounded-2xl border border-[#123D46]/10 bg-white p-6 sm:p-10"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#527D72]">
                  <span className="font-mono font-semibold tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#123D46] sm:text-3xl">{article.title}</h2>
                <p className="mt-2 text-base text-[#253238]/80">{article.summary}</p>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {article.sections.map((sec) => (
                    <div key={sec.heading} className="rounded-xl bg-[#F8F7F2] p-5">
                      <h3 className="font-serif text-lg font-medium text-[#123D46]">{sec.heading}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#253238]/85">{sec.body}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#C58B78]/35 bg-[#F4EDE4]/70 p-4 text-xs leading-relaxed text-[#253238]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B78]" aria-hidden="true" />
                  <div>
                    <strong>When to Seek Prompt Medical Advice:</strong> {article.whenToSeekCare}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Care Pathway Overview */}
          <div className="mt-14 rounded-2xl border border-[#123D46]/10 bg-[#F4EDE4]/60 p-6 sm:p-10">
            <h2 className="font-serif text-2xl font-medium text-[#123D46]">
              Hospital Maternity Pathway Summary
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MATERNITY_JOURNEY_STEPS.map((st) => (
                <div key={st.step} className="rounded-xl bg-white p-5">
                  <span className="font-mono text-xs font-semibold text-[#C58B78] tabular-nums">{st.step}</span>
                  <h3 className="mt-1.5 font-serif text-lg font-medium text-[#123D46]">{st.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#253238]/80">{st.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Medical Education Disclaimer */}
          <p className="mt-10 text-xs leading-relaxed text-[#253238]/70">
            <strong>Educational Notice:</strong> This pregnancy guide provides general healthcare information and is not
            a substitute for personalised medical diagnosis or obstetric advice. Always consult Dr. Saloni Chopra or a
            qualified healthcare professional regarding your individual pregnancy.
          </p>
        </div>
      </section>
    </>
  );
}
