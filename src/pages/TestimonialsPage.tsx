import { Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';

export function TestimonialsPage() {
  const { hospitalInfo } = useHospital();

  return (
    <>
      <SEOHead
        title="Patient Testimonials & Google Reviews | Shivesh Nursing Home"
        description="Read verified public Google review metrics (4.8/5 from 458 reviews) and our ethical patient feedback policy at Shivesh Nursing Home & Maternity Centre, Vikaspuri."
        path="/testimonials"
      />

      <PageHeader
        kicker="Patient Feedback"
        title="Patient Testimonials & Verified Reviews"
        subtitle="We believe healthcare trust starts with honesty. Every review metric displayed on our website reflects verified public records rather than fabricated patient stories."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Patient Testimonials' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#123D46]/12 bg-white p-8 sm:p-12">
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
              <div className="rounded-xl bg-[#123D46] p-8 text-center text-white md:col-span-5">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C58B78]">
                  Sourced From Google
                </p>
                <p className="mt-3 font-serif text-5xl font-medium tabular-nums">
                  {hospitalInfo.googleRating}
                  <span className="text-2xl text-white/60"> / 5</span>
                </p>
                <p className="mt-2 text-sm font-medium text-[#F4EDE4] tabular-nums">
                  {hospitalInfo.googleReviewCount} Public Google Reviews
                </p>
                <a
                  href={hospitalInfo.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C58B78] px-4 py-3 text-sm font-semibold text-[#123D46] hover:bg-[#d39c8a]"
                >
                  <span>View Reviews on Google</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="space-y-4 md:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#527D72]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Authentic Review Policy</span>
                </div>
                <h2 className="font-serif text-2xl font-medium text-[#123D46] sm:text-3xl">
                  Committed to Genuine, Consented Patient Feedback
                </h2>
                <p className="text-sm leading-relaxed text-[#253238]/85">
                  Shivesh Nursing Home &amp; Maternity Centre never publishes invented patient names, stock portraits,
                  or unverified clinical outcome claims. Written patient testimonials appear on this page only after
                  express consent and approval by hospital management.
                </p>
                <p className="text-sm leading-relaxed text-[#253238]/85">
                  Prospective patients and families are encouraged to read unedited community experiences directly via
                  our public Google listing above.
                </p>

                <div className="pt-2">
                  <Link
                    to="/book-appointment"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#123D46]/25 px-5 py-2.5 text-sm font-medium text-[#123D46] hover:bg-[#F4EDE4]"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Book a Consultation</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
