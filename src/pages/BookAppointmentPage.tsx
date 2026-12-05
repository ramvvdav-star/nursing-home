import { CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm';
import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';
import { getWhatsAppUrl } from '../data/hospitalData';

export function BookAppointmentPage() {
  const { hospitalInfo } = useHospital();

  return (
    <>
      <SEOHead
        title="Book an Appointment | Shivesh Nursing Home & Maternity Centre"
        description="Request an outpatient consultation with Dr. Saloni Chopra, Dr. Gaurav Chopra, or speciality departments at Shivesh Nursing Home, Vikaspuri, New Delhi."
        path="/book-appointment"
      />

      <PageHeader
        kicker="Consultation Enquiry"
        title="Book an Appointment"
        subtitle="Submit your preferred department, doctor, date, and OPD time window. Please note that online submissions are appointment requests confirmed by hospital reception staff."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Book an Appointment' }]}
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <AppointmentForm />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#123D46]/12 bg-white p-6">
              <h2 className="font-serif text-xl font-medium text-[#123D46]">How Confirmation Works</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#253238]/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#527D72]" aria-hidden="true" />
                  <span>Submit your preferred consultation date and morning, midday, or evening OPD window.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#527D72]" aria-hidden="true" />
                  <span>Our reception team reviews doctor availability and contacts you to confirm your exact slot.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#527D72]" aria-hidden="true" />
                  <span>Carry previous prescriptions, ultrasound scans, and blood reports on the day of your visit.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#123D46] p-6 text-white">
              <h2 className="font-serif text-xl font-medium">Direct Reception Desk</h2>
              <p className="mt-2 flex items-start gap-2 text-xs text-white/80">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B78]" aria-hidden="true" />
                <span>Routine OPD: {hospitalInfo.opdHours}</span>
              </p>
              <p className="mt-2 flex items-start gap-2 text-xs text-white/80">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C58B78]" aria-hidden="true" />
                <span>{hospitalInfo.address}</span>
              </p>
              <div className="mt-5 space-y-2.5">
                <a
                  href={hospitalInfo.primaryPhoneHref}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C58B78] px-4 py-2.5 text-sm font-semibold text-[#123D46] hover:bg-[#d39c8a]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{hospitalInfo.primaryPhone}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
