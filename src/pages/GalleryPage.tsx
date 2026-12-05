import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPlaceholderFrame } from '../components/EditorialImage';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';

const CATEGORIES = [
  'All',
  'Hospital Exterior',
  'Reception',
  'Consultation Rooms',
  'Doctor Photographs',
  'Maternity Facilities',
  'Diagnostic Facilities',
  'Operation Theatre',
  'Patient Waiting Area',
  'Medical Team',
] as const;

export function GalleryPage() {
  const { gallery } = useHospital();
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered =
    selectedCategory === 'All' ? gallery : gallery.filter((g) => g.category === selectedCategory);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, filtered.length]);

  return (
    <>
      <SEOHead
        title="Hospital Photo Gallery | Shivesh Nursing Home & Maternity Centre"
        description="Explore gallery categories for Shivesh Nursing Home & Maternity Centre in Vikaspuri, including consultation rooms, maternity ward, diagnostics, operation theatre, and waiting area."
        path="/gallery"
      />

      <PageHeader
        kicker="Hospital Visual Archive"
        title="Hospital Photo Gallery"
        subtitle="Photographic slots for authentic facility images of Shivesh Nursing Home & Maternity Centre. To maintain transparency, stock images are never presented as actual hospital rooms."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Buttons */}
          <div className="mb-10 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'border-[#123D46] bg-[#123D46] text-white'
                    : 'border-[#123D46]/15 bg-white text-[#253238] hover:bg-[#F4EDE4]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group overflow-hidden rounded-2xl border border-[#123D46]/10 bg-white text-left transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <GalleryPlaceholderFrame imageUrl={item.imageUrl} title={item.title} category={item.category} />
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-[#527D72]">{item.category}</p>
                  <h2 className="mt-1 font-serif text-lg font-medium text-[#123D46] group-hover:underline">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#253238]/75">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightboxIdx].title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
        >
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#123D46] shadow"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#F4EDE4]">
              <GalleryPlaceholderFrame
                imageUrl={filtered[lightboxIdx].imageUrl}
                title={filtered[lightboxIdx].title}
                category={filtered[lightboxIdx].category}
              />
            </div>

            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-medium text-[#527D72]">{filtered[lightboxIdx].category}</p>
                <p className="font-serif text-xl font-medium text-[#123D46]">{filtered[lightboxIdx].title}</p>
                <p className="mt-1 text-xs text-[#253238]/80">{filtered[lightboxIdx].caption}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)}
                  aria-label="Previous item"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#123D46]/20 text-[#123D46] hover:bg-[#F4EDE4]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                  aria-label="Next item"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#123D46]/20 text-[#123D46] hover:bg-[#F4EDE4]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
