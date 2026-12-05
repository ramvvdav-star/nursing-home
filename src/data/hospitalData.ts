export interface HospitalInfo {
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  locality: string;
  primaryPhone: string;
  primaryPhoneHref: string;
  secondaryPhone: string;
  secondaryPhoneHref: string;
  whatsappNumber: string;
  opdHours: string;
  opdNote: string;
  googleRating: string;
  googleReviewCount: string;
  domainNote: string;
  mapsQueryUrl: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  role: string;
  qualifications: string;
  qualificationsConfirmed: boolean;
  experience: string;
  registration: string;
  specialisations: string[];
  areasOfInterest: string[];
  bio: string;
  consultationNote: string;
  photoUrl: string | null;
  initials: string;
}

export interface DepartmentFAQ {
  question: string;
  answer: string;
}

export interface DepartmentData {
  slug: string;
  name: string;
  shortTitle: string;
  category: 'Women & Child' | 'Surgical & Speciality' | 'Diagnostics';
  summary: string;
  heroIntro: string;
  editorialImage?: string;
  servicesCovered: string[];
  consultationApproach: string[];
  clinicalNote?: string;
  faqs: DepartmentFAQ[];
  seoTitle: string;
  seoDescription: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  note?: string;
}

export interface HealthArticle {
  id: string;
  category: 'Pregnancy Care' | 'Maternal & Newborn' | "Women's Preventive Health";
  title: string;
  summary: string;
  readTime: string;
  sections: { heading: string; body: string }[];
  whenToSeekCare: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Hospital Exterior'
    | 'Reception'
    | 'Consultation Rooms'
    | 'Doctor Photographs'
    | 'Maternity Facilities'
    | 'Diagnostic Facilities'
    | 'Operation Theatre'
    | 'Patient Waiting Area'
    | 'Medical Team';
  caption: string;
  imageUrl: string | null;
}

export const EDITORIAL_IMAGES = {
  heroMaternity: '/src/assets/images/hero_maternity_care_1796477937145.jpg',
  welcomeLounge: '/src/assets/images/welcome_hospital_care_1796477937180.jpg',
  motherNewborn: '/src/assets/images/maternity_newborn_care_1796477938033.jpg',
  womensWellness: '/src/assets/images/womens_wellness_editorial_1796477937720.jpg',
  clinicalDiagnostics: '/src/assets/images/clinical_diagnostics_care_1796477938040.jpg',
} as const;

export const DEFAULT_HOSPITAL_INFO: HospitalInfo = {
  name: 'Shivesh Nursing Home & Maternity Centre',
  shortName: 'Shivesh Nursing Home',
  tagline: 'Maternity & Multispeciality Centre',
  address: 'A-96, Ground Floor, Shankar Garden, Opposite Rajmandir, Vikaspuri, New Delhi – 110018',
  locality: 'Vikaspuri, New Delhi',
  primaryPhone: '+91 77019 19868',
  primaryPhoneHref: 'tel:+917701919868',
  secondaryPhone: '+91 85870 50505',
  secondaryPhoneHref: 'tel:+918587050505',
  whatsappNumber: '917701919868',
  opdHours: 'Monday – Saturday, 9:00 AM – 7:45 PM',
  opdNote: 'Routine OPD hours (subject to confirmation on Sundays and public holidays; not advertised as 24-hour emergency availability)',
  googleRating: '4.8',
  googleReviewCount: '458',
  domainNote: 'shiveshnursinghome.com',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Shivesh+Nursing+Home+A-96+Shankar+Garden+Opposite+Rajmandir+Vikaspuri+New+Delhi+110018',
};

export function getWhatsAppUrl(customMessage?: string, phoneNumber = DEFAULT_HOSPITAL_INFO.whatsappNumber): string {
  const message =
    customMessage ||
    'Hello Shivesh Nursing Home, I would like to enquire about an appointment. Please share the available consultation details.';
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_DOCTORS: DoctorProfile[] = [
  {
    slug: 'dr-saloni-chopra',
    name: 'Dr. Saloni Chopra',
    role: 'Consultant Obstetrician, Gynaecologist & Infertility Specialist',
    qualifications: 'MBBS, MD (Obstetrics & Gynaecology), Diploma in Ultrasound',
    qualificationsConfirmed: true,
    experience: '14–15 Years of Clinical Experience',
    registration: 'DMC-58926 (Delhi Medical Council)',
    specialisations: [
      'Obstetrics & Maternity Care',
      'Gynaecology & Women’s Health',
      'Infertility Evaluation & Fertility Counselling',
      'Obstetric & Gynaecological Ultrasound',
    ],
    areasOfInterest: [
      'Antenatal care and routine & high-risk pregnancy monitoring',
      'Normal delivery planning, painless delivery options, and Caesarean delivery',
      'PCOS, menstrual irregularities, fibroids, ovarian cysts, and menopause management',
      'Male and female fertility evaluation and IVF consultation pathways',
      'Gynaecological laparoscopic procedures and diagnostic pelvic ultrasound',
    ],
    bio: 'Dr. Saloni Chopra leads women’s healthcare and maternity services at Shivesh Nursing Home & Maternity Centre in Vikaspuri, New Delhi. Holding an MBBS, an MD in Obstetrics & Gynaecology, and a Diploma in Ultrasound, she combines clinical experience spanning 14–15 years with thoughtful, patient-centred communication across every stage of a woman’s reproductive and preventive health journey.',
    consultationNote:
      'Consultations are scheduled during OPD hours (Monday – Saturday, 9:00 AM – 7:45 PM). Please confirm slot availability with the hospital reception desk prior to visiting.',
    photoUrl: null,
    initials: 'SC',
  },
  {
    slug: 'dr-gaurav-chopra',
    name: 'Dr. Gaurav Chopra',
    role: 'Consultant — Paediatrics & General Medicine',
    qualifications: 'Medical qualifications to be confirmed by hospital management',
    qualificationsConfirmed: false,
    experience: 'Associated Senior Consultant',
    registration: 'Registration details to be confirmed by hospital management',
    specialisations: ['Paediatrics & Child Healthcare', 'General Medicine'],
    areasOfInterest: [
      'Newborn and infant health monitoring (specific scope to be confirmed)',
      'Childhood vaccinations and growth assessment',
      'Common childhood illnesses and nutritional guidance',
      'General adult medical consultations (specific scope to be confirmed)',
    ],
    bio: 'Dr. Gaurav Chopra is associated with Shivesh Nursing Home & Maternity Centre across Paediatrics and General Medicine, supporting families with continuity of care from newborn check-ups through childhood and general family consultations. Specific academic degrees, registration details, and sub-speciality practice timings are maintained by hospital management.',
    consultationNote:
      'Please contact the hospital reception (+91 77019 19868) to verify Dr. Gaurav Chopra’s current OPD consultation schedule.',
    photoUrl: null,
    initials: 'GC',
  },
];

export const DEPARTMENTS: DepartmentData[] = [
  {
    slug: 'obstetrics-maternity',
    name: 'Obstetrics & Maternity Care',
    shortTitle: 'Obstetrics & Maternity',
    category: 'Women & Child',
    summary:
      'Structured antenatal monitoring, delivery planning, high-risk pregnancy oversight, and supportive postnatal recovery.',
    heroIntro:
      'From early pregnancy confirmation through delivery and postnatal follow-up, our maternity care is guided by Dr. Saloni Chopra with unhurried consultations and close diagnostic coordination.',
    editorialImage: EDITORIAL_IMAGES.heroMaternity,
    servicesCovered: [
      'Early pregnancy confirmation and initial dating evaluation',
      'Structured antenatal consultations across all three trimesters',
      'Routine pregnancy monitoring (blood pressure, growth, fetal well-being)',
      'High-risk pregnancy management and specialist coordination',
      'Normal vaginal delivery support and birth preparedness',
      'Painless delivery (epidural analgesia) options subject to clinical assessment',
      'Planned and emergency Caesarean delivery',
      'Postnatal maternal recovery and newborn transition care',
      'Maternal nutrition and childbirth education',
    ],
    consultationApproach: [
      'Clear trimester-by-trimester schedule of blood investigations and ultrasound scans.',
      'Transparent discussion of delivery preferences, pain relief options, and clinical indications.',
      'Integrated coordination with Paediatrics for immediate newborn examination after delivery.',
    ],
    clinicalNote:
      'Delivery mode and pain-management options depend on ongoing maternal and fetal clinical assessment throughout pregnancy and labour.',
    faqs: [
      {
        question: 'When should I schedule my first antenatal consultation?',
        answer:
          'We recommend booking an initial consultation shortly after a positive home pregnancy test—typically around 6 to 8 weeks from your last menstrual period—to confirm viability, review supplements, and plan early screenings.',
      },
      {
        question: 'Are painless delivery options available?',
        answer:
          'Pain-relief options during labour are discussed during third-trimester birth planning and depend on individual clinical suitability and anaesthesiology availability at the time of delivery.',
      },
      {
        question: 'Do you manage high-risk pregnancies such as gestational diabetes or hypertension?',
        answer:
          'Yes, Dr. Saloni Chopra monitors pregnancies involving gestational diabetes, thyroid disorders, hypertension, or prior obstetric complications with closer follow-up intervals and diagnostic support.',
      },
    ],
    seoTitle: 'Obstetrics & Maternity Care in Vikaspuri | Shivesh Nursing Home',
    seoDescription:
      'Comprehensive antenatal consultations, normal and Caesarean delivery, high-risk pregnancy management, and postnatal care in Vikaspuri, West Delhi.',
  },
  {
    slug: 'gynaecology-womens-health',
    name: "Gynaecology & Women's Health",
    shortTitle: 'Gynaecology',
    category: 'Women & Child',
    summary:
      'Confidential, evidence-based care for menstrual health, PCOS, fibroids, ovarian cysts, menopause, and minimally invasive procedures.',
    heroIntro:
      'Women’s healthcare extends well beyond pregnancy. We offer thoughtful medical and surgical gynaecology consultations addressing adolescent, reproductive-age, and menopausal health.',
    editorialImage: EDITORIAL_IMAGES.womensWellness,
    servicesCovered: [
      'Menstrual irregularities, heavy menstrual bleeding, and painful periods',
      'PCOS (Polycystic Ovary Syndrome) evaluation and long-term management',
      'Hormonal imbalances and perimenopausal / menopausal care',
      'Ovarian cysts and pelvic pain evaluation',
      'Uterine fibroids and uterine polyps management',
      'Ectopic pregnancy evaluation and urgent clinical management',
      'Contraception counselling and family planning services',
      'Abdominal, vaginal, and laparoscopic hysterectomy (as clinically indicated)',
      'Diagnostic and operative gynaecological laparoscopic procedures',
      'Medical Termination of Pregnancy (MTP) services, strictly subject to applicable Indian legal requirements (MTP Act) and clinical eligibility',
    ],
    consultationApproach: [
      'Respectful, private consultation environment allowing open discussion of symptoms.',
      'In-house ultrasound and pathology coordination to avoid unnecessary delays.',
      'Conservative medical management explored first whenever clinically appropriate.',
    ],
    clinicalNote:
      'MTP services are provided strictly in accordance with the Medical Termination of Pregnancy Act and applicable legal documentation and clinical criteria.',
    faqs: [
      {
        question: 'How is PCOS managed at Shivesh Nursing Home?',
        answer:
          'PCOS management combines clinical evaluation, hormonal and metabolic blood panels, pelvic ultrasound where needed, sustainable lifestyle guidance, and targeted medication tailored to your symptoms and fertility goals.',
      },
      {
        question: 'When is laparoscopic gynaecological surgery recommended?',
        answer:
          'Minimally invasive laparoscopy may be advised for certain ovarian cysts, fibroids, endometriosis, or diagnostic pelvic evaluation when conservative treatment is insufficient. Suitability depends on individual clinical findings.',
      },
    ],
    seoTitle: "Gynaecologist in Vikaspuri | Women's Health – Shivesh Nursing Home",
    seoDescription:
      'Gynaecology and women’s healthcare in Vikaspuri, New Delhi with Dr. Saloni Chopra covering PCOS, fibroids, menstrual health, menopause, and laparoscopy.',
  },
  {
    slug: 'infertility-fertility',
    name: 'Infertility & Fertility Care',
    shortTitle: 'Infertility & Fertility',
    category: 'Women & Child',
    summary:
      'Structured male and female fertility evaluation, hormonal profiling, ovulation tracking, and IVF consultation pathways.',
    heroIntro:
      'Navigating fertility questions requires patience, clarity, and balanced medical guidance. Our consultations focus on systematic evaluation of both partners before mapping an ethical, stepwise care plan.',
    editorialImage: EDITORIAL_IMAGES.welcomeLounge,
    servicesCovered: [
      'Comprehensive couple fertility assessment and medical history review',
      'Female fertility evaluation (ovarian reserve, ovulation tracking, tubal assessment)',
      'Male fertility factor screening and semen analysis coordination',
      'Hormonal profile and thyroid / prolactin evaluation',
      'Follicular monitoring via ultrasound',
      'Ovulation induction and timed-intercourse guidance',
      'IVF consultation pathway and pre-ART counselling (with external ART centre coordination where advanced embryology is required)',
      'Recurrent pregnancy loss evaluation',
    ],
    consultationApproach: [
      'Evaluation of both male and female factors early in the diagnostic pathway.',
      'Clear explanation of natural conception windows, lifestyle factors, and realistic clinical expectations.',
      'Transparent coordination when specialised assisted reproductive procedures (IVF/ICSI) are indicated.',
    ],
    clinicalNote:
      'IVF is offered as a structured consultation, diagnostic workup, and referral/coordination pathway unless on-site embryology laboratory procedures are expressly confirmed by the hospital. Fertility outcomes depend on individual biological factors and cannot be guaranteed.',
    faqs: [
      {
        question: 'When should a couple book a fertility evaluation?',
        answer:
          'Generally after 12 months of regular unprotected intercourse without conception, or after 6 months if the female partner is aged 35 or older, or earlier if there are known irregular cycles, PCOS, or prior pelvic conditions.',
      },
      {
        question: 'Does the first fertility consultation require both partners?',
        answer:
          'Attending together is encouraged because fertility evaluation assesses both female and male factors from the outset, helping avoid fragmented testing.',
      },
    ],
    seoTitle: 'Infertility Specialist in Vikaspuri | Fertility Care – Shivesh Nursing Home',
    seoDescription:
      'Ethical fertility evaluation, hormonal assessment, follicular monitoring, and IVF consultation pathways in Vikaspuri, West Delhi.',
  },
  {
    slug: 'paediatrics',
    name: 'Paediatrics & Child Healthcare',
    shortTitle: 'Paediatrics',
    category: 'Women & Child',
    summary:
      'Newborn wellness checks, growth and developmental tracking, childhood vaccinations, and everyday paediatric care.',
    heroIntro:
      'Dedicated child health consultations supporting families from their baby’s earliest days through infancy, toddlerhood, and school-going years.',
    editorialImage: EDITORIAL_IMAGES.motherNewborn,
    servicesCovered: [
      'Newborn health assessment and neonatal feeding follow-up',
      'Child growth, height, weight, and developmental milestone monitoring',
      'General paediatric outpatient consultations',
      'Routine childhood immunisation and vaccination schedule guidance',
      'Infant and childhood nutritional counselling',
      'Management of common childhood fevers, respiratory infections, and digestive concerns',
    ],
    consultationApproach: [
      'Seamless handover from maternity care to newborn paediatric follow-up.',
      'Calm, child-friendly consultation pace giving parents time to clarify feeding and immunisation questions.',
    ],
    faqs: [
      {
        question: 'How soon after birth should a newborn see a paediatrician?',
        answer:
          'Newborns are assessed shortly after delivery and scheduled for early follow-up checks in the first week to monitor weight, feeding establishment, and jaundice screening.',
      },
      {
        question: 'Can I bring my child for routine vaccinations during OPD hours?',
        answer:
          'Yes. Please call the reception desk ahead of your visit to confirm specific vaccine stock availability and Dr. Gaurav Chopra’s OPD consultation timings.',
      },
    ],
    seoTitle: 'Paediatrician in Vikaspuri | Child Healthcare – Shivesh Nursing Home',
    seoDescription:
      'Newborn care, childhood vaccinations, growth monitoring, and paediatric consultations in Vikaspuri, New Delhi.',
  },
  {
    slug: 'general-laparoscopic-surgery',
    name: 'General & Laparoscopic Surgery',
    shortTitle: 'General & Laparoscopic Surgery',
    category: 'Surgical & Speciality',
    summary:
      'Surgical consultations and minimally invasive laparoscopic evaluations for gallbladder, hernia, appendix, and stone conditions.',
    heroIntro:
      'Our surgical consultation service evaluates common abdominal and general surgical conditions, guiding patients clearly on conservative versus operative care.',
    servicesCovered: [
      'Gallbladder conditions (gallstones and biliary symptoms)',
      'Inguinal, umbilical, and incisional hernia assessment',
      'Appendix-related clinical evaluation and surgical care',
      'Kidney stone-related surgical evaluation and coordination',
      'General surgical outpatient consultations and wound care',
      'Minimally invasive laparoscopic surgical procedures',
    ],
    consultationApproach: [
      'Thorough diagnostic workup with ultrasound and blood investigations prior to surgical planning.',
      'Clear pre-operative counselling on recovery timelines, anaesthesia fitness, and post-operative follow-up.',
    ],
    clinicalNote:
      'Actual surgical procedures performed depend on individual clinical assessment, anaesthesia fitness, specialist availability, and hospital facility readiness at the time of scheduling.',
    faqs: [
      {
        question: 'Do all gallstones or hernias require immediate surgery?',
        answer:
          'Not always. Surgical timing depends on your symptoms, ultrasound findings, and overall health. A consultation helps determine whether watchful waiting or planned laparoscopic repair is appropriate.',
      },
    ],
    seoTitle: 'General & Laparoscopic Surgery in Vikaspuri | Shivesh Nursing Home',
    seoDescription:
      'Surgical consultations and laparoscopic assessment for gallbladder, hernia, appendix, and general surgery in Vikaspuri, New Delhi.',
  },
  {
    slug: 'urology',
    name: 'Urology',
    shortTitle: 'Urology',
    category: 'Surgical & Speciality',
    summary:
      'Diagnostic evaluation and consultation for urinary tract infections, kidney stones, prostate concerns, and bladder health.',
    heroIntro:
      'Confidential urological consultations addressing kidney, bladder, and urinary health concerns for men and women.',
    servicesCovered: [
      'Kidney stone evaluation and preventive guidance',
      'Recurrent urinary tract infections (UTIs)',
      'Prostate enlargement (BPH) and lower urinary tract symptoms',
      'Bladder control and urinary frequency concerns',
      'Haematuria (blood in urine) diagnostic workup',
    ],
    consultationApproach: [
      'Coordinated kidney-ureter-bladder (KUB) ultrasound and urine pathology testing.',
      'Specialist consultation scheduling based on diagnostic findings.',
    ],
    clinicalNote:
      'Consultation timings and procedural availability are confirmed upon booking through the reception desk.',
    faqs: [
      {
        question: 'What diagnostic tests are commonly needed before a urology consultation?',
        answer:
          'Often a routine urine examination and an abdominal/KUB ultrasound are helpful. Our reception team can guide you on whether fasting or a full bladder is needed before imaging.',
      },
    ],
    seoTitle: 'Urology Consultation in Vikaspuri | Shivesh Nursing Home',
    seoDescription:
      'Urological evaluation for kidney stones, urinary tract infections, and prostate or bladder health in Vikaspuri, New Delhi.',
  },
  {
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    shortTitle: 'Orthopaedics',
    category: 'Surgical & Speciality',
    summary:
      'Musculoskeletal consultations for joint pain, back and neck discomfort, sprains, arthritis care, and fracture follow-up.',
    heroIntro:
      'Focused bone, joint, and musculoskeletal consultations helping patients restore comfortable daily movement.',
    servicesCovered: [
      'Knee, hip, shoulder, and ankle joint pain evaluation',
      'Lower back pain, neck stiffness, and postural strain',
      'Osteoarthritis and age-related joint care',
      'Pregnancy-related pelvic girdle and lower back musculoskeletal guidance',
      'Minor sprain, strain, and post-fracture rehabilitation follow-up',
    ],
    consultationApproach: [
      'Conservative pain-relief planning, ergonomic advice, and close collaboration with our Physiotherapy department.',
    ],
    faqs: [
      {
        question: 'Can Orthopaedics and Physiotherapy be coordinated together?',
        answer:
          'Yes. Patients evaluated for joint stiffness, back pain, or post-injury recovery are frequently guided into structured physiotherapy sessions under coordinated clinical oversight.',
      },
    ],
    seoTitle: 'Orthopaedics Consultation in Vikaspuri | Shivesh Nursing Home',
    seoDescription:
      'Joint pain, back care, arthritis management, and musculoskeletal consultations in Vikaspuri, New Delhi.',
  },
  {
    slug: 'physiotherapy',
    name: 'Physiotherapy',
    shortTitle: 'Physiotherapy',
    category: 'Surgical & Speciality',
    summary:
      'Antenatal and postnatal pelvic/back support, orthopaedic rehabilitation, mobility restoration, and guided exercise therapy.',
    heroIntro:
      'Evidence-informed physical therapy supporting safe recovery after surgery, childbirth, and musculoskeletal strain.',
    servicesCovered: [
      'Antenatal posture, back pain, and pelvic comfort guidance',
      'Postnatal core and pelvic floor recovery programmes',
      'Neck, shoulder, and lumbar spine rehabilitation',
      'Post-operative joint mobility and strength restoration',
      'Guided therapeutic exercises and electrotherapy modalities',
    ],
    consultationApproach: [
      'Individualised movement assessment followed by manageable clinic sessions and safe home exercise plans.',
    ],
    faqs: [
      {
        question: 'Is physiotherapy safe during pregnancy or after a Caesarean delivery?',
        answer:
          'When cleared by your obstetrician, gentle antenatal and postnatal physiotherapy can significantly ease back discomfort and support safe core recovery.',
      },
    ],
    seoTitle: 'Physiotherapy in Vikaspuri | Maternal & Orthopaedic Rehab – Shivesh Nursing Home',
    seoDescription:
      'Antenatal/postnatal physiotherapy, back pain relief, and orthopaedic rehabilitation in Vikaspuri, West Delhi.',
  },
  {
    slug: 'dermatology',
    name: 'Dermatology',
    shortTitle: 'Dermatology',
    category: 'Surgical & Speciality',
    summary:
      'Clinical skin, hair, and nail consultations including pregnancy skin changes, acne, eczema, and fungal infections.',
    heroIntro:
      'Medical dermatology consultations addressing acute and chronic skin, scalp, and nail conditions across all age groups.',
    servicesCovered: [
      'Acne, pigmentation, and hormonal skin concerns (including PCOS-related skin changes)',
      'Pregnancy-safe dermatological guidance for skin sensitivity and rashes',
      'Eczema, dermatitis, urticaria, and allergic skin reactions',
      'Fungal and bacterial skin or nail infections',
      'Hair fall and scalp health evaluation',
    ],
    consultationApproach: [
      'Careful clinical skin examination with clear, pregnancy-safe topical guidance whenever expectant or breastfeeding mothers are treated.',
    ],
    faqs: [
      {
        question: 'Are dermatology treatments adjusted during pregnancy and breastfeeding?',
        answer:
          'Yes. Always inform your dermatologist if you are pregnant, planning pregnancy, or nursing so only compatible topical or medical therapies are considered.',
      },
    ],
    seoTitle: 'Dermatology Consultation in Vikaspuri | Shivesh Nursing Home',
    seoDescription:
      'Clinical skin, hair, nail, and pregnancy-safe dermatology consultations in Vikaspuri, New Delhi.',
  },
  {
    slug: 'diagnostic-services',
    name: 'Diagnostic Services',
    shortTitle: 'Diagnostics',
    category: 'Diagnostics',
    summary:
      'Integrated outpatient diagnostics combining ultrasound imaging, pathology lab testing, and ECG under one roof.',
    heroIntro:
      'Timely, reliable diagnostic testing allows clinicians to make informed decisions without sending patients across multiple centres.',
    editorialImage: EDITORIAL_IMAGES.clinicalDiagnostics,
    servicesCovered: [
      'Obstetric, gynaecological, and general abdominal ultrasound imaging',
      'Routine and specialised blood & urine pathology investigations',
      '12-lead Electrocardiogram (ECG) cardiac screening',
      'Antenatal blood panels, glucose tolerance testing, and thyroid screening',
      'Pre-operative diagnostic fitness panels',
    ],
    consultationApproach: [
      'Coordinated reporting directly aligned with your consulting doctor’s clinical review.',
      'Clear pre-test preparation instructions (fasting or hydration) provided at booking.',
    ],
    faqs: [
      {
        question: 'Can I walk in for blood tests or ECG during OPD hours?',
        answer:
          'Routine blood sample collection and ECG are available during OPD hours. Calling ahead ensures minimal waiting time and confirms any fasting requirements.',
      },
    ],
    seoTitle: 'Diagnostic Services in Vikaspuri | Ultrasound, Lab & ECG – Shivesh Nursing Home',
    seoDescription:
      'Ultrasound imaging, pathology laboratory testing, antenatal blood panels, and ECG services in Vikaspuri, New Delhi.',
  },
  {
    slug: 'ultrasound-imaging',
    name: 'Ultrasound & Imaging',
    shortTitle: 'Ultrasound & Imaging',
    category: 'Diagnostics',
    summary:
      'High-clarity obstetric, pelvic, follicular, and abdominal ultrasound scans supporting maternity and multispeciality care.',
    heroIntro:
      'Accurate ultrasound imaging is central to modern obstetrics, gynaecology, fertility monitoring, and abdominal diagnostics.',
    editorialImage: EDITORIAL_IMAGES.clinicalDiagnostics,
    servicesCovered: [
      'Early pregnancy viability and dating scans',
      'Fetal growth, amniotic fluid, and well-being scans',
      'Pelvic ultrasound for uterine fibroids, ovarian cysts, and endometrial assessment',
      'Serial follicular monitoring for fertility tracking',
      'General abdominal and KUB (Kidney, Ureter, Bladder) ultrasound',
    ],
    consultationApproach: [
      'Dr. Saloni Chopra holds a Diploma in Ultrasound, bringing clinical obstetric and gynaecological insight directly to diagnostic scanning.',
      'Performed in a calm, private room with clear communication of findings.',
    ],
    clinicalNote:
      'Pre-natal sex determination is strictly prohibited under the PCPNDT Act, and Shivesh Nursing Home adheres completely to all statutory regulations.',
    faqs: [
      {
        question: 'Do I need a full bladder for a pelvic or early pregnancy ultrasound?',
        answer:
          'Early pregnancy and transabdominal pelvic scans typically require a comfortably full bladder. Our reception team will advise you on water intake when scheduling your slot.',
      },
    ],
    seoTitle: 'Ultrasound & Imaging Centre in Vikaspuri | Shivesh Nursing Home',
    seoDescription:
      'Obstetric, pelvic, follicular monitoring, and abdominal ultrasound services in Vikaspuri, New Delhi.',
  },
  {
    slug: 'pathology-laboratory',
    name: 'Pathology Laboratory',
    shortTitle: 'Pathology Lab',
    category: 'Diagnostics',
    summary:
      'Essential haematology, biochemistry, antenatal screening, hormonal assays, and clinical urine/stool testing.',
    heroIntro:
      'Dependable laboratory testing supports accurate diagnosis across maternity care, paediatrics, surgical fitness, and general medicine.',
    servicesCovered: [
      'Complete Blood Count (CBC), blood grouping, and anaemia panels',
      'Antenatal screening panels and Oral Glucose Tolerance Tests (OGTT)',
      'Thyroid function tests (TSH, T3, T4) and reproductive hormone assays',
      'Liver and kidney function tests (LFT, KFT)',
      'Routine urine examination and culture coordination',
      'Pre-operative blood work and coagulation profiles',
    ],
    consultationApproach: [
      'Hygienic sample collection with clear guidance on fasting windows and report turnaround times.',
    ],
    faqs: [
      {
        question: 'When are fasting samples collected?',
        answer:
          'Fasting blood samples (such as fasting blood sugar or lipid profiles) are best given in the morning from 9:00 AM onwards after an 8–10 hour overnight fast with plain water permitted.',
      },
    ],
    seoTitle: 'Pathology Laboratory in Vikaspuri | Shivesh Nursing Home',
    seoDescription:
      'Antenatal blood panels, thyroid and hormonal tests, CBC, and routine pathology services in Vikaspuri, West Delhi.',
  },
];

export const FACILITIES_LIST: FacilityItem[] = [
  {
    id: 'operation-theatre',
    title: 'Operation Theatre',
    category: 'Surgical & Maternity Suite',
    description:
      'Equipped surgical theatre supporting planned and emergency obstetric deliveries, gynaecological procedures, and general surgical interventions under clinical protocols.',
  },
  {
    id: 'ultrasound',
    title: 'Ultrasound Facilities',
    category: 'Diagnostic Imaging',
    description:
      'Dedicated in-house ultrasound room supporting pregnancy scans, pelvic evaluations, follicular monitoring, and abdominal diagnostics.',
  },
  {
    id: 'pathology',
    title: 'Pathology Laboratory',
    category: 'Laboratory Testing',
    description:
      'On-site sample collection and clinical pathology testing for antenatal blood work, hormonal profiles, biochemistry, and routine haematology.',
  },
  {
    id: 'ecg',
    title: 'ECG Facility',
    category: 'Cardiac Screening',
    description:
      '12-lead Electrocardiogram testing available for pre-operative fitness checks, general medicine assessments, and maternal cardiac screening when advised.',
  },
  {
    id: 'pharmacy',
    title: 'In-House Pharmacy',
    category: 'Dispensary',
    description:
      'Convenient dispensary access for prescribed maternity supplements, paediatric formulations, and post-consultation medications.',
    note: '24-hour pharmacy availability is subject to management reconfirmation; standard OPD hours apply until confirmed.',
  },
  {
    id: 'accessibility',
    title: 'Wheelchair Accessibility',
    category: 'Patient Mobility',
    description:
      'Ground-floor location at A-96 Shankar Garden with wheelchair-accessible entry to make visits comfortable for expectant mothers, seniors, and patients with limited mobility.',
  },
  {
    id: 'waiting-area',
    title: 'Patient Waiting Area',
    category: 'Comfort & Reception',
    description:
      'Clean, calm, family-oriented waiting lounge designed to keep accompanying relatives and expectant mothers comfortable prior to consultation.',
  },
];

export const MATERNITY_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Pregnancy Confirmation',
    detail:
      'Early consultation to confirm pregnancy, calculate gestational age, initiate folic acid and essential prenatal nutrition, and review medical history.',
  },
  {
    step: '02',
    title: 'First Antenatal Consultation',
    detail:
      'Comprehensive baseline physical check-up, blood pressure and weight tracking, baseline blood panels, and scheduling of early viability ultrasound.',
  },
  {
    step: '03',
    title: 'Regular Pregnancy Monitoring',
    detail:
      'Scheduled trimester-wise visits to monitor maternal health, fetal growth, glucose screening, blood pressure, and emotional well-being.',
  },
  {
    step: '04',
    title: 'Ultrasound & Diagnostic Support',
    detail:
      'Coordinated antenatal imaging and laboratory assessments on-site so mothers receive timely clinical review without fragmented travel.',
  },
  {
    step: '05',
    title: 'Delivery Planning',
    detail:
      'Third-trimester birth preparedness discussions covering normal delivery, pain-relief options, Caesarean indications, and hospital admission readiness.',
  },
  {
    step: '06',
    title: 'Delivery & Newborn Care',
    detail:
      'Attentive obstetric and surgical support during labour and birth, paired with prompt paediatric assessment and breastfeeding initiation.',
  },
  {
    step: '07',
    title: 'Postnatal Follow-up',
    detail:
      'Continued maternal recovery checks, lactation support, contraception counselling, and newborn growth & vaccination scheduling.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Experienced Medical Leadership',
    description:
      'Led by Dr. Saloni Chopra (MBBS, MD, Diploma in Ultrasound; DMC-58926) with 14–15 years of clinical experience in obstetrics, gynaecology, and fertility care.',
  },
  {
    number: '02',
    title: "Dedicated Women's Healthcare",
    description:
      'Focused attention to every life stage—from menstrual health and PCOS to fertility guidance, pregnancy, and menopause.',
  },
  {
    number: '03',
    title: 'Comprehensive Maternity Services',
    description:
      'Structured antenatal check-ups, high-risk pregnancy monitoring, delivery planning, and coordinated postnatal recovery under one roof.',
  },
  {
    number: '04',
    title: 'Multispeciality Consultations',
    description:
      'Access to Paediatrics, General Medicine, General & Laparoscopic Surgery, Urology, Orthopaedics, Physiotherapy, and Dermatology.',
  },
  {
    number: '05',
    title: 'Diagnostic Support',
    description:
      'In-house ultrasound imaging, pathology sample testing, and ECG services reducing delays between consultation and clinical clarity.',
  },
  {
    number: '06',
    title: 'Compassionate Patient Care',
    description:
      'Unhurried, respectful communication in a clean, ground-floor, wheelchair-accessible Vikaspuri facility built around family comfort.',
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'pregnancy-care-guide',
    category: 'Pregnancy Care',
    title: 'Complete Pregnancy Care Guide: What to Expect at Every Stage',
    summary:
      'An overview of antenatal visits, balanced nutrition, warning signs, and preparing calmly for childbirth.',
    readTime: '6 min read',
    sections: [
      {
        heading: 'Regular Antenatal Monitoring',
        body: 'Consistent antenatal check-ups allow your obstetrician to track blood pressure, haemoglobin levels, urine protein, weight gain, and fetal growth. Even when you feel well, routine visits help detect subtle shifts such as gestational diabetes or anaemia early.',
      },
      {
        heading: 'Nutrition, Hydration & Rest',
        body: 'Focus on iron-rich greens, lentils, dairy or fortified calcium sources, whole grains, seasonal fruit, and adequate hydration. Take prescribed folic acid, iron, and calcium supplements as directed rather than self-medicating.',
      },
    ],
    whenToSeekCare:
      'Seek prompt clinical assessment if you notice vaginal bleeding, severe headache, sudden facial/hand swelling, persistent abdominal pain, fever, leaking fluid, or reduced fetal movements.',
  },
  {
    id: 'first-trimester',
    category: 'Pregnancy Care',
    title: 'First Trimester Guide (Weeks 1–12)',
    summary:
      'Early pregnancy symptoms, folic acid supplementation, baseline blood work, and the first viability scan.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Managing Nausea & Fatigue',
        body: 'Morning sickness and tiredness are common in the first 12 weeks. Small, frequent dry meals, ginger or lemon water, and adequate rest often help. Consult your doctor if vomiting prevents keeping fluids down.',
      },
      {
        heading: 'Early Screening Milestones',
        body: 'Your first antenatal visit typically includes blood group & Rh typing, CBC, thyroid screening, blood sugar, infection screening, and an early ultrasound to confirm gestational age.',
      },
    ],
    whenToSeekCare:
      'Contact the clinic promptly for one-sided pelvic pain, dizziness, or vaginal spotting during early pregnancy.',
  },
  {
    id: 'second-trimester',
    category: 'Pregnancy Care',
    title: 'Second Trimester Guide (Weeks 13–27)',
    summary:
      'Anomaly screening, glucose tolerance testing, gentle movement, and tracking your baby’s first kicks.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Key Mid-Pregnancy Checks',
        body: 'Around 18–20 weeks, a detailed anomaly scan reviews fetal anatomy. Between 24–28 weeks, screening for gestational diabetes (OGTT) and haemoglobin re-evaluation are commonly advised.',
      },
      {
        heading: 'Posture & Comfort',
        body: 'As your baby grows, sleeping on your side (particularly the left side), wearing supportive footwear, and doctor-approved antenatal stretches help ease lower back strain.',
      },
    ],
    whenToSeekCare:
      'Report persistent lower abdominal tightening, burning during urination, or unusual watery discharge.',
  },
  {
    id: 'third-trimester',
    category: 'Pregnancy Care',
    title: 'Third Trimester Guide (Weeks 28–40)',
    summary:
      'More frequent check-ups, fetal movement awareness, birth planning, and packing your hospital bag.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Fetal Movement & Growth Monitoring',
        body: 'Visits become more frequent in the third trimester to track fetal position, growth, amniotic fluid, and maternal blood pressure. Pay attention to your baby’s daily movement pattern.',
      },
      {
        heading: 'Preparing for Delivery',
        body: 'Keep your antenatal file, blood reports, ultrasound scans, and identification documents together. Discuss labour signs, pain-relief preferences, and emergency contact steps with your care team.',
      },
    ],
    whenToSeekCare:
      'Visit or call immediately if contractions become regular, your water breaks, bleeding occurs, or fetal movements drop noticeably.',
  },
  {
    id: 'antenatal-consultations',
    category: 'Pregnancy Care',
    title: 'Antenatal Consultation Information: Making the Most of Your Visit',
    summary:
      'How to prepare questions, diagnostic records, and medication lists for productive maternity appointments.',
    readTime: '3 min read',
    sections: [
      {
        heading: 'What to Bring',
        body: 'Carry all prior prescriptions, ultrasound films/reports, laboratory blood results, and a written list of any symptoms or questions you have noticed since your last visit.',
      },
    ],
    whenToSeekCare:
      'Never stop or change prescribed blood pressure, thyroid, or diabetes medication without speaking to your obstetrician first.',
  },
  {
    id: 'newborn-care',
    category: 'Maternal & Newborn',
    title: 'Newborn Care Basics for New Parents',
    summary:
      'Warmth, umbilical cord hygiene, safe sleep positioning, diaper cues, and early paediatric checks.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Safe Sleep & Warmth',
        body: 'Place your newborn on their back on a firm, flat mattress without loose pillows or heavy blankets. Dress the baby in breathable cotton layers suited to room temperature.',
      },
      {
        heading: 'Cord Care & Feeding Cues',
        body: 'Keep the umbilical cord stump clean and dry until it falls off naturally. Early feeding cues include rooting, lip smacking, or bringing hands to the mouth before crying begins.',
      },
    ],
    whenToSeekCare:
      'Consult a paediatrician immediately if a newborn has fever, rapid breathing, poor feeding, unusual lethargy, or yellowing of the eyes/skin.',
  },
  {
    id: 'breastfeeding-education',
    category: 'Maternal & Newborn',
    title: 'Breastfeeding Education & Latch Support',
    summary:
      'Initiating colostrum feeding, comfortable positioning, and recognising adequate milk intake.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Early Initiation & Comfort',
        body: 'Colostrum in the first few days is rich in protective antibodies. Ensuring the baby takes a deep latch—mouth wide over the areola rather than just the nipple—prevents soreness and supports milk flow.',
      },
      {
        heading: 'Signs of Good Feeding',
        body: 'Regular wet diapers (increasing over the first week), steady weight gain at paediatric visits, and a relaxed baby after feeds are reassuring indicators.',
      },
    ],
    whenToSeekCare:
      'Ask for clinical lactation support if you experience persistent pain, cracked skin, breast engorgement, or fever.',
  },
  {
    id: 'postnatal-recovery',
    category: 'Maternal & Newborn',
    title: 'Postnatal Recovery: Caring for the Mother After Birth',
    summary:
      'Physical healing after normal or Caesarean delivery, emotional well-being, and postpartum check-ups.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Physical Healing & Nutrition',
        body: 'Whether you had a normal or Caesarean birth, prioritise iron- and protein-rich warm meals, hydration, and gradual movement without heavy lifting in the early weeks.',
      },
      {
        heading: 'Emotional Well-Being',
        body: 'Mild tearfulness ("baby blues") in the first two weeks is common due to hormonal shifts and sleep loss. If sadness, anxiety, or overwhelm persists beyond two weeks, reach out for medical support.',
      },
    ],
    whenToSeekCare:
      'Seek medical review for heavy bleeding soaking pads rapidly, foul-smelling discharge, fever, calf swelling, or Caesarean incision redness.',
  },
  {
    id: 'womens-preventive-health',
    category: "Women's Preventive Health",
    title: "Women's Preventive Health Across Every Decade",
    summary:
      'Routine health screenings, bone and iron wellness, cervical screening, and thyroid awareness.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Preventive Screenings',
        body: 'Periodic haemoglobin, thyroid, vitamin D, blood sugar, blood pressure, and age-appropriate cervical (Pap smear) and breast health evaluations help identify treatable concerns early.',
      },
    ],
    whenToSeekCare:
      'Schedule an annual gynaecological review even when feeling healthy, or earlier if menstrual or pelvic patterns change.',
  },
  {
    id: 'pcos-awareness',
    category: "Women's Preventive Health",
    title: 'PCOS Awareness: Symptoms, Diagnosis & Balanced Management',
    summary:
      'Understanding Polycystic Ovary Syndrome beyond ultrasound findings—cycle health, insulin sensitivity, and skin care.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'How PCOS Presents',
        body: 'PCOS can involve irregular or delayed periods, acne, excess facial or body hair, weight fluctuations, or difficulty conceiving. Diagnosis requires clinical assessment alongside hormone and metabolic evaluation.',
      },
      {
        heading: 'Long-Term Care',
        body: 'Balanced protein-fibre meals, consistent strength and cardio activity, sleep hygiene, and targeted medical therapy help regulate cycles and protect long-term metabolic health.',
      },
    ],
    whenToSeekCare:
      'Consult a gynaecologist if cycles are consistently longer than 35 days or missed for multiple months.',
  },
  {
    id: 'menstrual-health',
    category: "Women's Preventive Health",
    title: 'Menstrual Health: Knowing What Is Typical & When to Consult',
    summary:
      'Cycle length norms, heavy bleeding clues, painful periods, and anaemia prevention.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Tracking Your Cycle',
        body: 'A typical menstrual cycle ranges from 21 to 35 days with 2 to 7 days of flow. Severe cramping that disrupts work/school or passing large clots warrants medical evaluation for fibroids, endometriosis, or hormonal causes.',
      },
    ],
    whenToSeekCare:
      'Seek care for bleeding between periods, bleeding after menopause, or heavy flow causing fatigue and breathlessness.',
  },
  {
    id: 'fertility-awareness',
    category: "Women's Preventive Health",
    title: 'Fertility Awareness & Preconception Planning',
    summary:
      'Preparing your body before pregnancy, understanding ovulation windows, and when to seek a couple assessment.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Preconception Health',
        body: 'Starting folic acid at least 1–3 months before conception, checking rubella/thyroid status, managing blood sugar, and avoiding tobacco or alcohol support a healthier early pregnancy.',
      },
    ],
    whenToSeekCare:
      'Book a preconception or fertility consultation if you have known thyroid, PCOS, or endometriosis history, or after 6–12 months of trying without conception.',
  },
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-exterior',
    title: 'Hospital Exterior & Ground-Floor Access',
    category: 'Hospital Exterior',
    caption: 'A-96, Ground Floor, Shankar Garden, Opposite Rajmandir, Vikaspuri — Official photograph pending management upload.',
    imageUrl: null,
  },
  {
    id: 'gal-reception',
    title: 'Reception & Patient Registration Desk',
    category: 'Reception',
    caption: 'Front-desk appointment assistance and OPD registration — Official photograph pending management upload.',
    imageUrl: null,
  },
  {
    id: 'gal-consultation',
    title: 'Obstetrics & Gynaecology Consultation Suite',
    category: 'Consultation Rooms',
    caption: 'Private consultation suite for maternity and women’s healthcare — Official photograph pending management upload.',
    imageUrl: null,
  },
  {
    id: 'gal-doctors',
    title: 'Medical Leadership & Consultant Team',
    category: 'Doctor Photographs',
    caption: 'Dr. Saloni Chopra & Dr. Gaurav Chopra — Official portrait photographs pending management upload.',
    imageUrl: null,
  },
  {
    id: 'gal-maternity',
    title: 'Maternity & Postnatal Recovery Ward',
    category: 'Maternity Facilities',
    caption: 'Clean, family-oriented maternity rooms — Official photograph pending management upload.',
    imageUrl: null,
  },
  {
    id: 'gal-diagnostics',
    title: 'Ultrasound, ECG & Pathology Wing',
    category: 'Diagnostic Facilities',
    caption: 'In-house diagnostic imaging and pathology collection area — Official photograph pending management upload.',
    imageUrl: null,
  },
  {
    id: 'gal-ot',
    title: 'Operation Theatre Complex',
    category: 'Operation Theatre',
    caption: 'Sterile surgical and delivery theatre — Official photograph pending management upload.',
    imageUrl: null,
  },
  {
    id: 'gal-waiting',
    title: 'Patient & Family Waiting Lounge',
    category: 'Patient Waiting Area',
    caption: 'Ground-floor wheelchair-accessible waiting area — Official photograph pending management upload.',
    imageUrl: null,
  },
  {
    id: 'gal-team',
    title: 'Nursing & Clinical Support Staff',
    category: 'Medical Team',
    caption: 'Dedicated nursing, reception, and support staff — Official photograph pending management upload.',
    imageUrl: null,
  },
];
