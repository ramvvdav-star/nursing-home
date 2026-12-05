import { PageHeader } from '../components/PageHeader';
import { SEOHead } from '../components/SEOHead';
import { useHospital } from '../context/HospitalContext';

export function PrivacyPolicyPage() {
  const { hospitalInfo } = useHospital();

  return (
    <>
      <SEOHead
        title="Privacy Policy | Shivesh Nursing Home & Maternity Centre"
        description="Privacy policy explaining how appointment enquiries and contact details are handled at Shivesh Nursing Home & Maternity Centre, Vikaspuri."
        path="/privacy-policy"
      />

      <PageHeader
        kicker="Governance & Privacy"
        title="Privacy Policy"
        subtitle="How Shivesh Nursing Home & Maternity Centre collects, protects, and uses contact details submitted through this website."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-[#253238]/90 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#123D46]/10 bg-white p-8 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-medium text-[#123D46]">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit an appointment enquiry or contact message on this website, we collect only the scheduling
                and contact details you provide—such as your name, mobile number, optional email address, preferred
                department, preferred doctor, and preferred date/time window. We intentionally ask visitors not to
                submit sensitive clinical records or detailed medical histories through general web forms.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-medium text-[#123D46]">2. Purpose of Use</h2>
              <p className="mt-2">
                Submitted details are used exclusively by authorised reception and management staff of{' '}
                {hospitalInfo.name} to respond to your enquiry, verify doctor OPD availability, and coordinate
                consultation scheduling. We do not sell, rent, or distribute your contact details to third-party
                marketers.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-medium text-[#123D46]">3. Data Protection &amp; Access</h2>
              <p className="mt-2">
                Appointment enquiries and contact messages are restricted to authorised hospital staff and are not
                publicly readable. When connected to our configured backend database, row-level access controls ensure
                enquiries remain strictly confidential.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-medium text-[#123D46]">4. Contact for Privacy Questions</h2>
              <p className="mt-2">
                To request correction or removal of an online enquiry record, please contact the hospital reception at{' '}
                {hospitalInfo.primaryPhone} or visit {hospitalInfo.address}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function MedicalDisclaimerPage() {
  const { hospitalInfo } = useHospital();

  return (
    <>
      <SEOHead
        title="Medical Disclaimer | Shivesh Nursing Home & Maternity Centre"
        description="Important medical, appointment confirmation, and statutory compliance notices for Shivesh Nursing Home & Maternity Centre, Vikaspuri."
        path="/medical-disclaimer"
      />

      <PageHeader
        kicker="Clinical & Legal Notice"
        title="Medical Disclaimer"
        subtitle="Important guidance regarding online health information, appointment enquiry confirmation, and emergency care."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Medical Disclaimer' }]}
      />

      <section className="py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 text-sm leading-relaxed text-[#253238]/90 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#123D46]/10 bg-white p-8 space-y-6">
            <div>
              <h2 className="font-serif text-xl font-medium text-[#123D46]">1. Informational Content Only</h2>
              <p className="mt-2">
                All articles, pregnancy guides, department descriptions, and FAQs published on this website are provided
                for general patient education only. They do not constitute medical diagnosis, clinical prescription, or a
                substitute for an in-person evaluation by a qualified registered medical practitioner.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-medium text-[#123D46]">2. Appointment Enquiry Confirmation</h2>
              <p className="mt-2">
                Submitting an online appointment request does not create a confirmed consultation slot or a doctor–patient
                relationship. Appointment confirmation is completed solely by hospital staff via phone or direct
                message subject to doctor availability.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-medium text-[#123D46]">3. Clinical Services &amp; Statutory Compliance</h2>
              <p className="mt-2">
                Specific procedures—including surgical interventions, painless labour analgesia, IVF/ART coordination, and
                Medical Termination of Pregnancy (MTP)—are subject to individual clinical assessment, facility readiness,
                and applicable Indian medical statutes including the MTP Act and PCPNDT Act. Pre-natal sex determination
                is strictly prohibited and not performed under any circumstances.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-medium text-[#123D46]">4. OPD Hours &amp; Urgent Situations</h2>
              <p className="mt-2">
                Routine OPD hours are {hospitalInfo.opdHours}. Routine OPD hours should not be construed as 24-hour
                emergency availability. In the event of an acute medical or obstetric emergency outside confirmed clinic
                coverage, please proceed immediately to the nearest equipped emergency hospital or call emergency services.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
