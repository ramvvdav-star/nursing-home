import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HospitalProvider } from './context/HospitalContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { DepartmentPage } from './pages/DepartmentPage';
import { DoctorProfilePage } from './pages/DoctorProfilePage';
import { DoctorsPage } from './pages/DoctorsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { MedicalDisclaimerPage, PrivacyPolicyPage } from './pages/LegalPages';
import { PatientResourcesPage } from './pages/PatientResourcesPage';
import { PregnancyCareGuidePage } from './pages/PregnancyCareGuidePage';
import { TestimonialsPage } from './pages/TestimonialsPage';

export default function App() {
  return (
    <HospitalProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/doctors/dr-saloni-chopra" element={<DoctorProfilePage slug="dr-saloni-chopra" />} />
            <Route path="/doctors/dr-gaurav-chopra" element={<DoctorProfilePage slug="dr-gaurav-chopra" />} />

            {/* All 12 Department Pages */}
            <Route
              path="/departments/obstetrics-maternity"
              element={<DepartmentPage slug="obstetrics-maternity" />}
            />
            <Route
              path="/departments/gynaecology-womens-health"
              element={<DepartmentPage slug="gynaecology-womens-health" />}
            />
            <Route
              path="/departments/infertility-fertility"
              element={<DepartmentPage slug="infertility-fertility" />}
            />
            <Route path="/departments/paediatrics" element={<DepartmentPage slug="paediatrics" />} />
            <Route
              path="/departments/general-laparoscopic-surgery"
              element={<DepartmentPage slug="general-laparoscopic-surgery" />}
            />
            <Route path="/departments/urology" element={<DepartmentPage slug="urology" />} />
            <Route path="/departments/orthopaedics" element={<DepartmentPage slug="orthopaedics" />} />
            <Route path="/departments/physiotherapy" element={<DepartmentPage slug="physiotherapy" />} />
            <Route path="/departments/dermatology" element={<DepartmentPage slug="dermatology" />} />
            <Route
              path="/departments/diagnostic-services"
              element={<DepartmentPage slug="diagnostic-services" />}
            />
            <Route
              path="/departments/ultrasound-imaging"
              element={<DepartmentPage slug="ultrasound-imaging" />}
            />
            <Route
              path="/departments/pathology-laboratory"
              element={<DepartmentPage slug="pathology-laboratory" />}
            />

            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/patient-resources" element={<PatientResourcesPage />} />
            <Route path="/patient-resources/pregnancy-care-guide" element={<PregnancyCareGuidePage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/medical-disclaimer" element={<MedicalDisclaimerPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HospitalProvider>
  );
}
