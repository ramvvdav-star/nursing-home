import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  kicker?: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHeader({ kicker, title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="border-b border-[#123D46]/10 bg-[#F4EDE4]/70 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#253238]/70">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#527D72]" aria-hidden="true" />}
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#123D46] hover:underline">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-medium text-[#123D46]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        {kicker && (
          <p className="mb-3 text-xs font-medium tracking-[0.14em] uppercase text-[#527D72]">{kicker}</p>
        )}
        <h1 className="max-w-3xl font-serif text-3xl font-medium tracking-tight text-[#123D46] sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#253238]/85 sm:text-lg">{subtitle}</p>
      </div>
    </section>
  );
}
