import { useState } from 'react';
import { AlertCircle, ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { EDITORIAL_IMAGES, HEALTH_ARTICLES } from '../data/hospitalData';

export function PatientResourcesPage() {
  const [category, setCategory] = useState<
    'All' | 'Pregnancy Care' | 'Maternal & Newborn' | "Women's Preventive Health"
  >('All');
  const [expandedId, setExpandedId] = useState<string>(HEALTH_ARTICLES[0].id);

  const filtered =
    category === 'All' ? HEALTH_ARTICLES : HEALTH_ARTICLES.filter((a) => a.category === category);

  return (
    <>
      <SEOHead
        title="Patient Resources & Women's Health Guides | Shivesh Nursing Home"
        description="Medically responsible guides on pregnancy trimesters, antenatal care, newborn care, breastfeeding, PCOS awareness, menstrual health, fertility, and postnatal recovery."
        path="/patient-resources"
      />

      <PageHeader
        kicker="Patient Information Centre"
        title="Health Education & Patient Resources"
        subtitle="Evidence-informed reading on pregnancy care, newborn and breastfeeding support, PCOS awareness, menstrual health, fertility awareness, and preventive wellness."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Patient Resources' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured Banner */}
          <div className="mb-12 grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#123D46]/10 bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl bg-[#F4EDE4] aspect-[4/3]">
                <EditorialImage
                  src={EDITORIAL_IMAGES.womensWellness}
                  alt="Women's preventive health editorial visual"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">Featured Resource</p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#123D46] sm:text-3xl">
                Pregnancy Care &amp; Trimester Guide
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#253238]/85">
                Explore our dedicated trimester-by-trimester maternity roadmap covering first antenatal visits,
                diagnostic ultrasound milestones, nutrition, and delivery preparation.
              </p>
              <Link
                to="/patient-resources/pregnancy-care-guide"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#123D46] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0d2f36]"
              >
                <span>Open Full Pregnancy Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#123D46]/12 bg-white p-1">
              {(['All', 'Pregnancy Care', 'Maternal & Newborn', "Women's Preventive Health"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    category === cat ? 'bg-[#123D46] text-white' : 'text-[#253238] hover:bg-[#F4EDE4]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs text-[#253238]/70 tabular-nums">{filtered.length} educational guides</span>
          </div>

          {/* Expandable Article List */}
          <div className="space-y-4">
            {filtered.map((article) => {
              const isOpen = expandedId === article.id;
              return (
                <article
                  key={article.id}
                  className="overflow-hidden rounded-2xl border border-[#123D46]/10 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : article.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-6 text-left hover:bg-[#F8F7F2]/60"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#527D72]">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-xl font-medium text-[#123D46] sm:text-2xl">
                        {article.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#253238]/80">{article.summary}</p>
                    </div>
                    <ChevronDown
                      className={`mt-2 h-5 w-5 shrink-0 text-[#123D46] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#123D46]/10 bg-[#F8F7F2]/40 px-6 py-6 sm:px-8">
                      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {article.sections.map((sec) => (
                          <div key={sec.heading}>
                            <h4 className="font-serif text-lg font-medium text-[#123D46]">{sec.heading}</h4>
                            <p className="mt-2 text-sm leading-relaxed text-[#253238]/85">{sec.body}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#F4EDE4] p-4 text-xs leading-relaxed text-[#253238]">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#123D46]" aria-hidden="true" />
                        <span>
                          <strong>Clinical Guidance:</strong> {article.whenToSeekCare}
                        </span>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Disclaimer */}
          <div className="mt-10 rounded-xl border border-[#123D46]/12 bg-white p-5 text-xs leading-relaxed text-[#253238]/75">
            <strong>Medical Disclaimer:</strong> Educational resources published on this website are intended solely
            for general patient awareness and do not substitute for an in-person consultation, clinical examination, or
            individualised medical advice.
          </div>
        </div>
      </section>
    </>
  );
}
