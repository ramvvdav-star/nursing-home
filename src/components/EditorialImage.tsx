import { useState } from 'react';
import { Building2, Stethoscope, UserRound } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Shivesh Nursing Home & Maternity Centre',
  loading = 'lazy',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F4EDE4] via-[#F8F7F2] to-[#E6ECE9] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Stethoscope className="mb-3 h-8 w-8 text-[#527D72]" aria-hidden="true" />
        <p className="font-serif text-base font-medium text-[#123D46]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface DoctorPortraitFrameProps {
  photoUrl: string | null;
  name: string;
  initials: string;
  className?: string;
}

export function DoctorPortraitFrame({ photoUrl, name, initials, className = '' }: DoctorPortraitFrameProps) {
  const [imgError, setImgError] = useState(false);

  if (photoUrl && !imgError) {
    return (
      <img
        src={photoUrl}
        alt={`Official portrait of ${name}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#EDF2EF] to-[#F4EDE4] p-6 text-center ${className}`}
    >
      <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-[#123D46]/15 bg-white/80 text-[#123D46]">
        <span className="font-serif text-3xl font-medium tracking-wide">{initials}</span>
      </div>
      <div className="flex items-center gap-1.5 text-xs font-medium text-[#527D72]">
        <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Official Portrait Pending</span>
      </div>
      <p className="mt-1.5 max-w-[210px] text-xs leading-relaxed text-[#253238]/70">
        Authentic photograph to be provided by hospital management.
      </p>
    </div>
  );
}

interface GalleryPlaceholderFrameProps {
  imageUrl: string | null;
  title: string;
  category: string;
  className?: string;
}

export function GalleryPlaceholderFrame({
  imageUrl,
  title,
  category,
  className = '',
}: GalleryPlaceholderFrameProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={`${title} — ${category} at Shivesh Nursing Home & Maternity Centre`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4EDE4] via-[#F8F7F2] to-[#E9EFEA] p-6 text-center ${className}`}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#123D46]/15 bg-white/85 text-[#123D46]">
        <Building2 className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-[11px] font-medium tracking-wider uppercase text-[#527D72]">{category}</p>
      <p className="mt-1 font-serif text-base font-medium text-[#123D46]">{title}</p>
      <p className="mt-1.5 text-xs text-[#253238]/65">Official hospital photograph pending upload</p>
    </div>
  );
}
