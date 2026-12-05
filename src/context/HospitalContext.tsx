import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_DOCTORS,
  DEFAULT_GALLERY_ITEMS,
  DEFAULT_HOSPITAL_INFO,
  type DoctorProfile,
  type GalleryItem,
  type HospitalInfo,
} from '../data/hospitalData';

interface HospitalContextValue {
  hospitalInfo: HospitalInfo;
  doctors: DoctorProfile[];
  gallery: GalleryItem[];
  storageMode: 'supabase' | 'preview';
  refreshPublicData: () => Promise<void>;
}

const HospitalContext = createContext<HospitalContextValue>({
  hospitalInfo: DEFAULT_HOSPITAL_INFO,
  doctors: DEFAULT_DOCTORS,
  gallery: DEFAULT_GALLERY_ITEMS,
  storageMode: 'preview',
  refreshPublicData: async () => {},
});

export function HospitalProvider({ children }: { children: React.ReactNode }) {
  const [hospitalInfo, setHospitalInfo] = useState<HospitalInfo>(DEFAULT_HOSPITAL_INFO);
  const [doctors, setDoctors] = useState<DoctorProfile[]>(DEFAULT_DOCTORS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY_ITEMS);
  const [storageMode, setStorageMode] = useState<'supabase' | 'preview'>('preview');

  const refreshPublicData = useCallback(async () => {
    try {
      const res = await fetch('/api/public/bootstrap');
      if (!res.ok) return;
      const data = await res.json();
      if (data.hospitalInfo) setHospitalInfo(data.hospitalInfo);
      if (Array.isArray(data.doctors) && data.doctors.length > 0) setDoctors(data.doctors);
      if (Array.isArray(data.gallery) && data.gallery.length > 0) setGallery(data.gallery);
      if (data.mode === 'supabase' || data.mode === 'preview') setStorageMode(data.mode);
    } catch {
      // Fallback to static hospital defaults seamlessly
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  return (
    <HospitalContext.Provider value={{ hospitalInfo, doctors, gallery, storageMode, refreshPublicData }}>
      {children}
    </HospitalContext.Provider>
  );
}

export function useHospital() {
  return useContext(HospitalContext);
}
