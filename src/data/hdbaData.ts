export type ServiceCategory =
  | 'urgences'
  | 'medecine'
  | 'chirurgie'
  | 'mere-enfant'
  | 'plateau';

export interface DoctorSchedule {
  name: string;
  days: string[];
  daysEn: string[];
  note?: string;
  noteEn?: string;
  phone?: string;
}

export interface MedicalService {
  id: string;
  category: ServiceCategory;
  nameFr: string;
  nameEn: string;
  summaryFr: string;
  summaryEn: string;
  doctors: DoctorSchedule[];
  featured?: boolean;
  bentoSpan?: 'wide' | 'tall' | 'normal';
  examsFr?: string[];
  examsEn?: string[];
}

export interface EmergencyDoctor {
  rank: number;
  name: string;
  phone: string;
  telHref: string;
}

export interface CardiologyDay {
  dayFr: string;
  dayEn: string;
  consultationDoctors: string[];
  echoDoctor: string;
}

export interface HistoryMilestone {
  year: string;
  image: string;
  titleFr: string;
  titleEn: string;
  descriptionFr: string;
  descriptionEn: string;
}

export interface PatientStep {
  number: string;
  id: string;
  image: string;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  documentsFr: string[];
  documentsEn: string[];
  animationType: 'check' | 'heart' | 'drop' | 'ambulance' | 'pulse';
}

export interface PublicHealthProgram {
  id: string;
  image: string;
  titleFr: string;
  titleEn: string;
  scheduleFr: string;
  scheduleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  ctaFr: string;
  ctaEn: string;
  animationType: 'heart' | 'drop' | 'check' | 'ambulance';
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  image: string;
  roleFr: string;
  roleEn: string;
  departmentFr: string;
  departmentEn: string;
  scheduleFr: string;
  scheduleEn: string;
  phone?: string;
}

export interface NewsItem {
  id: string;
  image: string;
  dateFr: string;
  dateEn: string;
  categoryFr: string;
  categoryEn: string;
  titleFr: string;
  titleEn: string;
  excerptFr: string;
  excerptEn: string;
  contentFr: string;
  contentEn: string;
}

export type GalleryCategory = 'campus' | 'equipe' | 'campagnes' | 'services';

export interface GalleryPhoto {
  id: string;
  src: string;
  category: GalleryCategory;
  titleFr: string;
  titleEn: string;
  captionFr: string;
  captionEn: string;
}

export const HDBA_IMAGES = {
  heroHospital: '/src/assets/images/hdba_hero_facade.jpg',
  heroSlides: [
    '/src/assets/images/hdba_hero_facade.jpg',
    '/src/assets/images/hdba_courtyard.jpg',
    '/src/assets/images/hdba_medicine_unit.jpg',
    '/src/assets/images/hdba_maternity_unit.jpg',
  ],
  emergencyBay: '/src/assets/images/hdba_emergency_team.jpg',
  cardiologyEcho: '/src/assets/images/hdba_cardiology_explorations.jpg',
  maternalCare: '/src/assets/images/hdba_maternity_unit.jpg',
  maternalOutreach: '/src/assets/images/hdba_maternal_outreach.jpg',
  labDiagnostics: '/src/assets/images/hdba_courtyard.jpg',
  receptionDesk: '/src/assets/images/hdba_reception_desk.jpg',
  publicCampaign: '/src/assets/images/hdba_public_campaign.jpg',
  outreachTents: '/src/assets/images/hdba_outreach_tents.jpg',
  campaignAvc: '/src/assets/images/hdba_campaign_avc.jpg',
  campaignOctobreRose: '/src/assets/images/hdba_campaign_octobre_rose.jpg',
  campusPlan: '/src/assets/images/hdba_campus_plan.jpg',
  waitingHall: '/src/assets/images/hdba_waiting_hall.jpg',
  waitingCorridor: '/src/assets/images/hdba_waiting_corridor.jpg',
  consultationOffice: '/src/assets/images/hdba_consultation_office.jpg',
  medicalBriefing: '/src/assets/images/hdba_medical_briefing.jpg',
  doctorsDiscussion: '/src/assets/images/hdba_doctors_discussion.jpg',
  teamRound: '/src/assets/images/hdba_team_round.jpg',
  wardBriefing: '/src/assets/images/hdba_ward_briefing.jpg',
  courtyardWide: '/src/assets/images/hdba_courtyard_wide.jpg',
  gardenPavilion: '/src/assets/images/hdba_garden_pavilion.jpg',
  hospitalWalkway: '/src/assets/images/hdba_hospital_walkway.jpg',
  patientsCourtyard: '/src/assets/images/hdba_patients_courtyard.jpg',
  staffOutreach: '/src/assets/images/hdba_staff_outreach.jpg',
  outreachTeamTent: '/src/assets/images/hdba_outreach_team_tent.jpg',
  campaignStand: '/src/assets/images/hdba_campaign_stand.jpg',
  doctorPortrait: '/src/assets/images/hdba_doctor_portrait.jpg',
  nursePortrait: '/src/assets/images/hdba_nurse_portrait.jpg',
  communityHealth: '/src/assets/images/hdba_community_health.jpg',
};

export function getServiceImage(serviceId: string, category: ServiceCategory): string {
  const byId: Record<string, string> = {
    urgences: HDBA_IMAGES.emergencyBay,
    cardiologie: HDBA_IMAGES.cardiologyEcho,
    gynecologie: HDBA_IMAGES.maternalCare,
    pediatrie: HDBA_IMAGES.maternalOutreach,
    radiologie: HDBA_IMAGES.courtyardWide,
    laboratoire: HDBA_IMAGES.receptionDesk,
    'chirurgie-ortho': HDBA_IMAGES.medicalBriefing,
    'chirurgie-viscerale': HDBA_IMAGES.teamRound,
    'chirurgie-cardio': HDBA_IMAGES.cardiologyEcho,
    urologie: HDBA_IMAGES.consultationOffice,
    ophtalmologie: HDBA_IMAGES.waitingHall,
    orl: HDBA_IMAGES.doctorsDiscussion,
    'hepato-gastro': '/src/assets/images/hdba_medicine_unit.jpg',
    neurologie: HDBA_IMAGES.campaignAvc,
    pneumologie: HDBA_IMAGES.wardBriefing,
    endocrinologie: HDBA_IMAGES.communityHealth,
    rhumatologie: HDBA_IMAGES.hospitalWalkway,
    dermatologie: HDBA_IMAGES.gardenPavilion,
    nephrologie: HDBA_IMAGES.doctorPortrait,
    psychologie: HDBA_IMAGES.patientsCourtyard,
  };
  if (byId[serviceId]) return byId[serviceId];
  switch (category) {
    case 'urgences':
      return HDBA_IMAGES.emergencyBay;
    case 'mere-enfant':
      return HDBA_IMAGES.maternalCare;
    case 'chirurgie':
      return HDBA_IMAGES.medicalBriefing;
    case 'plateau':
      return HDBA_IMAGES.courtyardWide;
    default:
      return HDBA_IMAGES.cardiologyEcho;
  }
}

export const HOSPITAL_GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: 'facade-principale',
    src: HDBA_IMAGES.heroHospital,
    category: 'campus',
    titleFr: 'Entrée principale de l’HDBA',
    titleEn: 'HDBA Main Entrance',
    captionFr: 'Vue aérienne du portail officiel de l’Hôpital de District de Biyem-Assi à Yaoundé VI.',
    captionEn: 'Aerial view of the official Biyem-Assi District Hospital gate in Yaoundé VI.',
  },
  {
    id: 'cour-interieure',
    src: HDBA_IMAGES.labDiagnostics,
    category: 'campus',
    titleFr: 'Cour intérieure & allées de soins',
    titleEn: 'Inner Courtyard & Clinical Wings',
    captionFr: 'Espaces verts entretenus et accès couvert vers les pavillons de consultations.',
    captionEn: 'Landscaped courtyard and covered walkways leading to consultation wings.',
  },
  {
    id: 'pavillon-medecine',
    src: '/src/assets/images/hdba_medicine_unit.jpg',
    category: 'services',
    titleFr: 'Bâtiment Médecine / Medical Unit',
    titleEn: 'Medicine / Medical Unit Wing',
    captionFr: 'Façade du secteur Médecine accueillant les consultations spécialisées et campagnes.',
    captionEn: 'Medicine sector building hosting specialist consultations and health drives.',
  },
  {
    id: 'maternite-hdba',
    src: HDBA_IMAGES.maternalCare,
    category: 'services',
    titleFr: 'Pavillon Maternité & Obstétrique',
    titleEn: 'Maternity & Obstetric Unit',
    captionFr: 'Unité dédiée aux consultations prénatales, accouchements sécurisés et suivi néonatal.',
    captionEn: 'Dedicated unit for antenatal care, safe deliveries, and neonatal follow-up.',
  },
  {
    id: 'explorations-fonctionnelles',
    src: HDBA_IMAGES.cardiologyEcho,
    category: 'services',
    titleFr: 'Explorations Fonctionnelles & Haut Standing',
    titleEn: 'Functional Explorations & Inpatient Wing',
    captionFr: 'Pôle d’explorations cardiologiques (ECG, MAPA, Holter, Écho) et hospitalisations.',
    captionEn: 'Cardiac diagnostics hub (ECG, ABPM, Holter, Echo) and inpatient rooms.',
  },
  {
    id: 'staff-medical',
    src: HDBA_IMAGES.emergencyBay,
    category: 'equipe',
    titleFr: 'Staff matinal de l’équipe médicale',
    titleEn: 'Morning Medical Team Briefing',
    captionFr: 'Transmission clinique quotidienne des médecins, internes et équipes soignantes.',
    captionEn: 'Daily clinical handover by physicians, residents, and nursing teams.',
  },
  {
    id: 'equipe-garde',
    src: HDBA_IMAGES.medicalBriefing,
    category: 'equipe',
    titleFr: 'Concertation pluridisciplinaire',
    titleEn: 'Multidisciplinary Clinical Rounds',
    captionFr: 'Coordination des rondes et de la permanence des soins entre spécialistes et généralistes.',
    captionEn: 'Coordination of ward rounds and on-call continuity across hospital units.',
  },
  {
    id: 'sensibilisation-tentes',
    src: HDBA_IMAGES.publicCampaign,
    category: 'campagnes',
    titleFr: 'Campagne de dépistage & sensibilisation',
    titleEn: 'Screening & Health Awareness Drive',
    captionFr: 'Mobilisation des infirmières et partenaires de santé auprès des usagers de Yaoundé VI.',
    captionEn: 'Nurses and health partners engaging families and visitors in Yaoundé VI.',
  },
  {
    id: 'mere-enfant-session',
    src: HDBA_IMAGES.maternalOutreach,
    category: 'campagnes',
    titleFr: 'Éducation sanitaire Mère-Enfant',
    titleEn: 'Maternal & Child Health Session',
    captionFr: 'Séances d’accompagnement destinées aux mamans et nourrissons dans la cour de l’hôpital.',
    captionEn: 'Guidance and education sessions for mothers and infants in the hospital courtyard.',
  },
  {
    id: 'campagne-avc',
    src: HDBA_IMAGES.campaignAvc,
    category: 'campagnes',
    titleFr: 'Journée Mondiale de l’AVC à l’HDBA',
    titleEn: 'World Stroke Day at HDBA',
    captionFr: 'Dépistage gratuit de l’hypertension artérielle et sensibilisation aux risques cardiovasculaires.',
    captionEn: 'Free blood pressure screening and cardiovascular risk awareness campaign.',
  },
  {
    id: 'octobre-rose',
    src: HDBA_IMAGES.campaignOctobreRose,
    category: 'campagnes',
    titleFr: 'Octobre Rose — Dépistage gratuit',
    titleEn: 'Pink October — Free Cancer Screening',
    captionFr: 'Dépistage gratuit du cancer du sein et du col de l’utérus au District de Biyem-Assi.',
    captionEn: 'Free breast and cervical cancer screening at Biyem-Assi District Hospital.',
  },
  {
    id: 'plan-orientation',
    src: HDBA_IMAGES.campusPlan,
    category: 'campus',
    titleFr: 'Plan officiel d’orientation du site',
    titleEn: 'Official Hospital Campus Directory',
    captionFr: 'Panneau d’orientation des services : Urgences, Maternité, Pédiatrie, Chirurgie et Médecine.',
    captionEn: 'Campus map guiding visitors to Emergency, Maternity, Pediatrics, Surgery, and Medicine.',
  },
  {
    id: 'hall-attente',
    src: HDBA_IMAGES.waitingHall,
    category: 'services',
    titleFr: 'Accueil & salle d’attente des consultations',
    titleEn: 'Reception & Outpatient Waiting Hall',
    captionFr: 'Espace d’accueil et d’orientation des patients avant le passage en consultation.',
    captionEn: 'Patient reception and waiting area prior to medical consultations.',
  },
  {
    id: 'echange-medecins',
    src: HDBA_IMAGES.doctorsDiscussion,
    category: 'equipe',
    titleFr: 'Échanges cliniques entre praticiens',
    titleEn: 'Clinical Collaboration Among Physicians',
    captionFr: 'Médecins en concertation sur les parcours et les gardes des services de l’HDBA.',
    captionEn: 'Physicians coordinating patient pathways and duty rosters across HDBA units.',
  },
  {
    id: 'equipe-soignante-terrain',
    src: HDBA_IMAGES.outreachTeamTent,
    category: 'campagnes',
    titleFr: 'Équipes infirmières en campagne de proximité',
    titleEn: 'Nursing Teams in Community Outreach',
    captionFr: 'Actions de dépistage, conseils médicaux et prévention dans l’enceinte de l’hôpital.',
    captionEn: 'On-site screening, medical counseling, and preventive care campaigns.',
  },
  {
    id: 'pavillon-jardin',
    src: HDBA_IMAGES.gardenPavilion,
    category: 'campus',
    titleFr: 'Allée des pavillons de consultations',
    titleEn: 'Consultation Wings Walkway',
    captionFr: 'Cadre arboré et calme desservant les bureaux de consultations spécialisées.',
    captionEn: 'Shaded, tranquil walkway serving the specialist consultation rooms.',
  },
];

export const HDBA_INSTITUTION = {
  shortName: 'HDBA',
  nameFr: 'Hôpital de District de Biyem-Assi',
  nameEn: 'Biyem-Assi District Hospital',
  ministryFr: 'Ministère de la Santé Publique · Délégation Régionale du Centre',
  ministryEn: 'Ministry of Public Health · Center Regional Delegation',
  districtFr: 'District de Santé de Biyem-Assi · Yaoundé VI',
  districtEn: 'Biyem-Assi Health District · Yaoundé VI',
  poBox: 'BP 31350 Yaoundé / BP 11 948 Yaoundé',
  telFax: '22 31 64 05',
  telFaxHref: 'tel:+237222316405',
  email: 'hospital-biyemassi@yahoo.fr',
  whatsappDisplay: '+237 657 11 10 32',
  whatsappHref: 'https://wa.me/237657111032',
  // Approximate coordinates for Biyem-Assi District Hospital, Yaoundé VI
  coordinates: [3.8384, 11.4867] as [number, number],
  consultationHoursRuleFr:
    'Consultations spécialisées : 7h30 – 15h30 (marge de 30 min acceptée). En cas d’urgence, le médecin spécialiste se rend disponible.',
  consultationHoursRuleEn:
    'Specialist consultations: 7:30 AM – 3:30 PM (30 min tolerance). In emergencies, the specialist makes themselves available.',
  directorTitleFr: 'Direction de l’HDBA · Dr Tanyom Fils Emmanuel (MD - MPH)',
  directorTitleEn: 'HDBA Management · Dr Tanyom Fils Emmanuel (MD - MPH)',
};

// Source: Official HDBA Emergency Doctors Roster
export const EMERGENCY_DOCTORS: EmergencyDoctor[] = [
  { rank: 1, name: 'Dr BANA', phone: '657 11 10 32', telHref: 'tel:+237657111032' },
  { rank: 2, name: 'Dr NKIPANG', phone: '654 56 61 59', telHref: 'tel:+237654566159' },
  { rank: 3, name: 'Dr NGA OBAMA', phone: '698 01 73 09', telHref: 'tel:+237698017309' },
  { rank: 4, name: 'Dr GUEPJO', phone: '691 12 35 10', telHref: 'tel:+237691123510' },
  { rank: 5, name: 'Dr DJILOUNG', phone: '681 76 30 71', telHref: 'tel:+237681763071' },
  { rank: 6, name: 'Dr NWESE', phone: '652 49 16 00', telHref: 'tel:+237652491600' },
  { rank: 7, name: 'Dr TEKALEU', phone: '658 80 99 07', telHref: 'tel:+237658809907' },
  { rank: 8, name: 'Dr AZEUTEUH', phone: '683 73 18 28', telHref: 'tel:+237683731828' },
  { rank: 9, name: 'Dr NDZINGA', phone: '699 16 10 71', telHref: 'tel:+237699161071' },
  { rank: 10, name: 'Dr OTTOU', phone: '693 99 05 72', telHref: 'tel:+237693990572' },
  { rank: 11, name: 'Dr FONGWI', phone: '672 67 50 00', telHref: 'tel:+237672675000' },
];

// Source: Official HDBA Cardiology Weekly Program
export const CARDIOLOGY_SCHEDULE: CardiologyDay[] = [
  {
    dayFr: 'Lundi',
    dayEn: 'Monday',
    consultationDoctors: ['Dr NGO-TJEN', 'Dr NGOUFACK'],
    echoDoctor: 'Dr NGO-TJEN',
  },
  {
    dayFr: 'Mardi',
    dayEn: 'Tuesday',
    consultationDoctors: ['Dr DJOUMESSI', 'Dr TONLEU'],
    echoDoctor: 'Dr TONLEU',
  },
  {
    dayFr: 'Mercredi',
    dayEn: 'Wednesday',
    consultationDoctors: ['Dr DJOUMESSI', 'Dr MBALLA'],
    echoDoctor: 'Dr DJOUMESSI',
  },
  {
    dayFr: 'Jeudi',
    dayEn: 'Thursday',
    consultationDoctors: ['Dr NGOUFACK', 'Dr TONLEU'],
    echoDoctor: 'Dr NGOUFACK',
  },
  {
    dayFr: 'Vendredi',
    dayEn: 'Friday',
    consultationDoctors: ['Dr NGO-TJEN', 'Dr MBALLA'],
    echoDoctor: 'Dr MBALLA',
  },
];

// Source: Official HDBA Specialist Consultation Program & Medicine Sector Roster
export const MEDICAL_SERVICES: MedicalService[] = [
  {
    id: 'urgences',
    category: 'urgences',
    nameFr: 'Service d’Urgence & Permanence 24h/24',
    nameEn: 'Emergency Department 24/7',
    summaryFr:
      'Accueil immédiat des urgences médicales, traumatologiques, pédiatriques et obstétricales jour et nuit, avec 11 médecins urgentistes joignables.',
    summaryEn:
      'Immediate day-and-night triage for medical, trauma, pediatric, and obstetric emergencies, staffed by 11 emergency physicians.',
    featured: true,
    bentoSpan: 'wide',
    examsFr: ['Tri & stabilisation', 'Surveillance continue', 'Orientation bloc / hospitalisation'],
    examsEn: ['Triage & stabilization', 'Continuous monitoring', 'Surgical / ward referral'],
    doctors: EMERGENCY_DOCTORS.slice(0, 4).map((d) => ({
      name: d.name,
      days: ['24h/24 · 7j/7'],
      daysEn: ['24/7'],
      phone: d.phone,
    })),
  },
  {
    id: 'cardiologie',
    category: 'medecine',
    nameFr: 'Cardiologie & Explorations Cardiaques',
    nameEn: 'Cardiology & Cardiac Testing',
    summaryFr:
      'Consultations spécialisées, ECG, MAPA, Holter-ECG et échographie cardiaque du lundi au vendredi sous la coordination du Dr NGO TJEN Irène.',
    summaryEn:
      'Specialist consultations, ECG, ABPM, Holter-ECG, and cardiac ultrasound Monday through Friday coordinated by Dr NGO TJEN Irène.',
    featured: true,
    bentoSpan: 'tall',
    examsFr: ['ECG', 'MAPA', 'Holter-ECG', 'Échographie cardiaque'],
    examsEn: ['ECG', 'ABPM', 'Holter-ECG', 'Cardiac ultrasound'],
    doctors: [
      {
        name: 'Dr NGO TJEN Irène',
        days: ['Lundi', 'Mercredi', 'Vendredi'],
        daysEn: ['Monday', 'Wednesday', 'Friday'],
        phone: '694 78 97 16',
        note: 'Chef de service Médecine · Écho Lundi',
        noteEn: 'Head of Medicine · Echo Monday',
      },
      {
        name: 'Dr NGOUFACK',
        days: ['Lundi', 'Jeudi'],
        daysEn: ['Monday', 'Thursday'],
        phone: '697 29 39 29',
        note: 'Échographie cardiaque Jeudi',
        noteEn: 'Cardiac echo Thursday',
      },
      {
        name: 'Dr TONLEU',
        days: ['Mardi', 'Jeudi'],
        daysEn: ['Tuesday', 'Thursday'],
        phone: '690 92 09 93',
        note: 'Échographie cardiaque Mardi',
        noteEn: 'Cardiac echo Tuesday',
      },
      {
        name: 'Dr DJOUMESSI',
        days: ['Mardi', 'Mercredi'],
        daysEn: ['Tuesday', 'Wednesday'],
        phone: '675 42 04 19',
        note: 'Échographie cardiaque Mercredi',
        noteEn: 'Cardiac echo Wednesday',
      },
      {
        name: 'Dr MBALLA',
        days: ['Mercredi', 'Vendredi'],
        daysEn: ['Wednesday', 'Friday'],
        phone: '691 43 92 37',
        note: 'Échographie cardiaque Vendredi',
        noteEn: 'Cardiac echo Friday',
      },
    ],
  },
  {
    id: 'gynecologie',
    category: 'mere-enfant',
    nameFr: 'Gynécologie & Santé Mère-Enfant',
    nameEn: 'Gynecology & Maternal Health',
    summaryFr:
      'Suivi de grossesse, consultations prénatales (CPN), accouchements sécurisés et prise en charge gynécologique du lundi au vendredi.',
    summaryEn:
      'Pregnancy monitoring, prenatal consultations (ANC), safe deliveries, and gynecological care Monday to Friday.',
    featured: true,
    bentoSpan: 'normal',
    doctors: [
      { name: 'Dr BALENG', days: ['Lundi', 'Mardi', 'Jeudi'], daysEn: ['Monday', 'Tuesday', 'Thursday'] },
      { name: 'Dr MOMO', days: ['Lundi', 'Mercredi', 'Vendredi'], daysEn: ['Monday', 'Wednesday', 'Friday'] },
      { name: 'Dr NGUIZAYE', days: ['Lundi', 'Mercredi', 'Vendredi'], daysEn: ['Monday', 'Wednesday', 'Friday'] },
      { name: 'Dr MONDA', days: ['Mardi', 'Mercredi', 'Jeudi'], daysEn: ['Tuesday', 'Wednesday', 'Thursday'] },
    ],
  },
  {
    id: 'pediatrie',
    category: 'mere-enfant',
    nameFr: 'Pédiatrie & Chirurgie Pédiatrique',
    nameEn: 'Pediatrics & Pediatric Surgery',
    summaryFr:
      'Consultations nourrissons et enfants, suivi vaccinal, pathologies pédiatriques courantes et chirurgie infantile.',
    summaryEn:
      'Infant and child consultations, vaccination follow-up, common pediatric care, and pediatric surgery.',
    featured: true,
    bentoSpan: 'normal',
    doctors: [
      { name: 'Dr KOMBA', days: ['Lundi', 'Mercredi', 'Jeudi'], daysEn: ['Monday', 'Wednesday', 'Thursday'] },
      { name: 'Dr NYEUMENOU', days: ['Mardi', 'Vendredi'], daysEn: ['Tuesday', 'Friday'] },
      {
        name: 'Dr OBONO',
        days: ['Mardi', 'Jeudi'],
        daysEn: ['Tuesday', 'Thursday'],
        note: 'Chirurgien pédiatre',
        noteEn: 'Pediatric surgeon',
      },
    ],
  },
  {
    id: 'radiologie',
    category: 'plateau',
    nameFr: 'Radiologie, Échographie & Scanner',
    nameEn: 'Radiology, Ultrasound & CT Scan',
    summaryFr:
      'Imagerie médicale diagnostique incluant radiographie conventionnelle, échographies spécialisées et scanner (mercredi).',
    summaryEn:
      'Diagnostic medical imaging including conventional radiography, specialized ultrasound, and CT scan (Wednesdays).',
    featured: true,
    bentoSpan: 'wide',
    examsFr: ['Radiographie', 'Échographie', 'Scanner (mercredi)'],
    examsEn: ['X-Ray', 'Ultrasound', 'CT Scan (Wednesday)'],
    doctors: [
      { name: 'Dr ADJALAOUL', days: ['Lundi', 'Mardi'], daysEn: ['Monday', 'Tuesday'] },
      { name: 'Dr NKADA', days: ['Mercredi', 'Vendredi'], daysEn: ['Wednesday', 'Friday'] },
      { name: 'Dr NGUEPI', days: ['Samedi'], daysEn: ['Saturday'] },
      {
        name: 'Dr AWANA',
        days: ['Mercredi'],
        daysEn: ['Wednesday'],
        note: 'Scanner',
        noteEn: 'CT Scan',
      },
    ],
  },
  {
    id: 'chirurgie-ortho',
    category: 'chirurgie',
    nameFr: 'Chirurgie-Traumatologie-Orthopédie',
    nameEn: 'Trauma & Orthopedic Surgery',
    summaryFr:
      'Prise en charge des fractures, lésions articulaires, traumatismes de la voie publique et chirurgie orthopédique.',
    summaryEn: 'Management of fractures, joint injuries, road trauma, and orthopedic surgical care.',
    doctors: [
      { name: 'Dr ASHU', days: ['Lundi', 'Mercredi', 'Vendredi'], daysEn: ['Monday', 'Wednesday', 'Friday'] },
      { name: 'Dr KOME', days: ['Mardi', 'Jeudi'], daysEn: ['Tuesday', 'Thursday'] },
    ],
  },
  {
    id: 'chirurgie-viscerale',
    category: 'chirurgie',
    nameFr: 'Chirurgie Viscérale / Proctologie',
    nameEn: 'Visceral Surgery & Proctology',
    summaryFr:
      'Chirurgie digestive, hernies, pathologies abdominales et consultations spécialisées en proctologie.',
    summaryEn: 'Digestive surgery, hernia repair, abdominal conditions, and proctology consultations.',
    doctors: [
      { name: 'Dr MBEM NGOS', days: ['Lundi', 'Mercredi', 'Vendredi'], daysEn: ['Monday', 'Wednesday', 'Friday'] },
      { name: 'Dr ATEMS', days: ['Mardi', 'Jeudi'], daysEn: ['Tuesday', 'Thursday'] },
    ],
  },
  {
    id: 'chirurgie-cardio',
    category: 'chirurgie',
    nameFr: 'Chirurgie Cardio-Vasculaire',
    nameEn: 'Cardiovascular Surgery',
    summaryFr: 'Évaluation et suivi spécialisé des pathologies vasculaires et chirurgicales cardiovasculaires.',
    summaryEn: 'Specialized evaluation and follow-up for vascular and cardiovascular surgical conditions.',
    doctors: [{ name: 'Dr AYMARD BILONG', days: ['Mardi', 'Jeudi'], daysEn: ['Tuesday', 'Thursday'] }],
  },
  {
    id: 'urologie',
    category: 'chirurgie',
    nameFr: 'Urologie',
    nameEn: 'Urology',
    summaryFr: 'Consultations urologiques masculines et féminines, troubles urinaires et suivi chirurgical.',
    summaryEn: 'Urological consultations, urinary tract care, and surgical follow-up.',
    doctors: [
      { name: 'Dr NOAH', days: ['Lundi', 'Mercredi', 'Vendredi 11h'], daysEn: ['Monday', 'Wednesday', 'Friday 11 AM'] },
      { name: 'Dr MELINGUI', days: ['Mardi', 'Jeudi'], daysEn: ['Tuesday', 'Thursday'] },
    ],
  },
  {
    id: 'ophtalmologie',
    category: 'chirurgie',
    nameFr: 'Ophtalmologie',
    nameEn: 'Ophthalmology',
    summaryFr: 'Bilans visuels, dépistage du glaucome, prise en charge des affections oculaires du lundi au vendredi.',
    summaryEn: 'Vision exams, glaucoma screening, and eye care from Monday to Friday.',
    doctors: [
      { name: 'Dr MADOCGNE', days: ['Lundi', 'Jeudi', 'Vendredi'], daysEn: ['Monday', 'Thursday', 'Friday'] },
      { name: 'Dr TOCKE', days: ['Mardi', 'Jeudi', 'Vendredi'], daysEn: ['Tuesday', 'Thursday', 'Friday'] },
      { name: 'Dr DOMBOU', days: ['Mercredi', 'Jeudi', 'Vendredi'], daysEn: ['Wednesday', 'Thursday', 'Friday'] },
    ],
  },
  {
    id: 'orl',
    category: 'chirurgie',
    nameFr: 'ORL (Oto-Rhino-Laryngologie)',
    nameEn: 'ENT (Ear, Nose & Throat)',
    summaryFr: 'Consultations ORL adultes et enfants et interventions programmées au bloc opératoire le mercredi.',
    summaryEn: 'Adult and pediatric ENT consultations with scheduled operating theater sessions on Wednesdays.',
    doctors: [
      {
        name: 'Dr PIRSOU',
        days: ['Lundi', 'Mardi', 'Mercredi (bloc)', 'Vendredi'],
        daysEn: ['Monday', 'Tuesday', 'Wednesday (OR)', 'Friday'],
      },
      { name: 'Dr DJARA YOUSSOUFA', days: ['Mercredi', 'Jeudi'], daysEn: ['Wednesday', 'Thursday'] },
    ],
  },
  {
    id: 'hepato-gastro',
    category: 'medecine',
    nameFr: 'Hépato-Gastro-Entérologie',
    nameEn: 'Hepato-Gastroenterology',
    summaryFr: 'Prise en charge des maladies du foie, de l’estomac et de l’appareil digestif.',
    summaryEn: 'Care for liver, stomach, and digestive system conditions.',
    doctors: [
      { name: 'Dr OMBOLO', days: ['Lundi', 'Vendredi'], daysEn: ['Monday', 'Friday'] },
      {
        name: 'Dr MENDOMO / Dr KHADIDJA',
        days: ['Mercredi'],
        daysEn: ['Wednesday'],
        phone: '690 60 48 53',
      },
    ],
  },
  {
    id: 'neurologie',
    category: 'medecine',
    nameFr: 'Neurologie',
    nameEn: 'Neurology',
    summaryFr: 'Suivi des AVC, céphalées chroniques, épilepsies et troubles neurologiques.',
    summaryEn: 'Stroke follow-up, chronic headaches, epilepsy, and neurological disorders.',
    doctors: [
      {
        name: 'Dr Daniel ATSA',
        days: ['Mardi', 'Jeudi'],
        daysEn: ['Tuesday', 'Thursday'],
        phone: '699 22 42 14',
      },
      { name: 'Dr HADIDJA', days: ['Lundi', 'Mercredi', 'Vendredi'], daysEn: ['Monday', 'Wednesday', 'Friday'] },
    ],
  },
  {
    id: 'pneumologie',
    category: 'medecine',
    nameFr: 'Pneumologie',
    nameEn: 'Pulmonology',
    summaryFr: 'Asthme, infections respiratoires, bronchopathies chroniques et suivi pulmonaire.',
    summaryEn: 'Asthma, respiratory infections, chronic lung diseases, and pulmonary follow-up.',
    doctors: [
      {
        name: 'Dr BOULLEYS',
        days: ['Mardi', 'Jeudi', 'Samedi'],
        daysEn: ['Tuesday', 'Thursday', 'Saturday'],
        phone: '658 73 76 70',
      },
    ],
  },
  {
    id: 'endocrinologie',
    category: 'medecine',
    nameFr: 'Endocrinologie / Diabétologie & Nutrition',
    nameEn: 'Endocrinology / Diabetology & Nutrition',
    summaryFr: 'Prise en charge coordonnée du diabète, des troubles thyroïdiens et accompagnement nutritionnel.',
    summaryEn: 'Coordinated diabetes care, thyroid disorders, and clinical nutrition counseling.',
    doctors: [
      { name: 'Dr MANI', days: ['Lundi', 'Jeudi'], daysEn: ['Monday', 'Thursday'], phone: '654 42 69 25' },
      { name: 'Dr ESSAMA', days: ['Mardi', 'Vendredi'], daysEn: ['Tuesday', 'Friday'] },
      {
        name: 'Mme GUEMTO (Nutritionniste)',
        days: ['Mardi 13h', 'Vendredi 8h'],
        daysEn: ['Tuesday 1 PM', 'Friday 8 AM'],
      },
    ],
  },
  {
    id: 'rhumatologie',
    category: 'medecine',
    nameFr: 'Rhumatologie',
    nameEn: 'Rheumatology',
    summaryFr: 'Douleurs articulaires, arthrose, rhumatismes inflammatoires et pathologies osseuses.',
    summaryEn: 'Joint pain, osteoarthritis, inflammatory rheumatism, and bone disorders.',
    doctors: [
      { name: 'Dr NKECK', days: ['Lundi', 'Mardi', 'Vendredi'], daysEn: ['Monday', 'Tuesday', 'Friday'], phone: '696 13 66 47' },
      { name: 'Dr NANSEU', days: ['Jeudi'], daysEn: ['Thursday'], phone: '697 06 56 32' },
      { name: 'Dr MOUGNUTOU', days: ['Mercredi 14h'], daysEn: ['Wednesday 2 PM'], phone: '696 90 94 58' },
    ],
  },
  {
    id: 'dermatologie',
    category: 'medecine',
    nameFr: 'Dermatologie',
    nameEn: 'Dermatology',
    summaryFr: 'Consultations cutanées, allergies dermatologiques et suivi des pathologies de la peau.',
    summaryEn: 'Skin consultations, dermatological allergies, and skin condition care.',
    doctors: [
      { name: 'Dr ZOUA', days: ['Lundi', 'Jeudi'], daysEn: ['Monday', 'Thursday'], phone: '659 04 45 22' },
      { name: 'Dr TSOGO', days: ['Mardi', 'Mercredi', 'Vendredi'], daysEn: ['Tuesday', 'Wednesday', 'Friday'], phone: '695 42 80 55' },
    ],
  },
  {
    id: 'nephrologie',
    category: 'medecine',
    nameFr: 'Néphrologie',
    nameEn: 'Nephrology',
    summaryFr: 'Dépistage et suivi des maladies rénales et de l’hypertension d’origine rénale.',
    summaryEn: 'Screening and follow-up of kidney diseases and renal hypertension.',
    doctors: [
      { name: 'Pr ZEH', days: ['Mardi', 'Jeudi'], daysEn: ['Tuesday', 'Thursday'] },
      { name: 'Dr SANTERRE', days: ['Vendredi'], daysEn: ['Friday'], phone: '699 81 83 46' },
    ],
  },
  {
    id: 'psychologie',
    category: 'medecine',
    nameFr: 'Psychologie Clinique',
    nameEn: 'Clinical Psychology',
    summaryFr: 'Écoute thérapeutique, accompagnement des patients chroniques et soutien psychologique familial.',
    summaryEn: 'Therapeutic counseling, chronic illness support, and family psychological care.',
    doctors: [{ name: 'Mr NDJAB', days: ['Mardi', 'Mercredi', 'Vendredi'], daysEn: ['Tuesday', 'Wednesday', 'Friday'] }],
  },
  {
    id: 'laboratoire',
    category: 'plateau',
    nameFr: 'Laboratoire d’Analyses & Banque de Sang',
    nameEn: 'Clinical Laboratory & Blood Bank',
    summaryFr:
      'Examens hématologiques, biochimiques, parasitologiques, dépistage et gestion des dons de sang pour les urgences.',
    summaryEn:
      'Hematology, biochemistry, parasitology, screening tests, and blood bank coordination for emergencies.',
    examsFr: ['Bilan sanguin complet', 'Parasitologie & sérologies', 'Compatibilité & don de sang'],
    examsEn: ['Complete blood panel', 'Parasitology & serology', 'Cross-matching & blood donation'],
    doctors: [
      {
        name: 'Équipe biologique de garde',
        days: ['Lundi – Dimanche'],
        daysEn: ['Monday – Sunday'],
        note: 'Continuité pour les urgences',
        noteEn: 'Continuous emergency support',
      },
    ],
  },
];

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: '1989',
    image: HDBA_IMAGES.heroHospital,
    titleFr: 'Fondation au cœur de Biyem-Assi',
    titleEn: 'Foundation in the heart of Biyem-Assi',
    descriptionFr:
      'Création de la structure sanitaire de proximité pour accompagner l’essor démographique de Yaoundé VI.',
    descriptionEn:
      'Establishment of the local public health facility to serve the rapidly growing communities of Yaoundé VI.',
  },
  {
    year: '1998',
    image: HDBA_IMAGES.gardenPavilion,
    titleFr: 'Érection en Hôpital de District',
    titleEn: 'Upgraded to District Hospital',
    descriptionFr:
      'Structuration des pôles Médecine, Maternité et Urgences au sein du District de Santé de Biyem-Assi.',
    descriptionEn:
      'Structuring of Medicine, Maternity, and Emergency units within the Biyem-Assi Health District.',
  },
  {
    year: '2012',
    image: HDBA_IMAGES.maternalCare,
    titleFr: 'Développement du plateau technique & imagerie',
    titleEn: 'Expansion of diagnostics & imaging',
    descriptionFr:
      'Renforcement du laboratoire, des blocs opératoires et de l’imagerie médicale pour réduire les transferts.',
    descriptionEn:
      'Strengthening of laboratory, operating theaters, and medical imaging to reduce external referrals.',
  },
  {
    year: '2026',
    image: HDBA_IMAGES.medicalBriefing,
    titleFr: '21 spécialités & permanence médicale structurée',
    titleEn: '21 specialties & structured medical coverage',
    descriptionFr:
      'Consultations spécialisées du lundi au samedi, explorations cardiologiques (ECG, MAPA, Holter, Écho), scanner le mercredi et garde de 11 médecins urgentistes.',
    descriptionEn:
      'Specialist consultations Monday through Saturday, cardiac testing (ECG, ABPM, Holter, Echo), Wednesday CT scans, and an 11-physician emergency roster.',
  },
];

export const PATIENT_JOURNEY_STEPS: PatientStep[] = [
  {
    number: '01',
    id: 'accueil',
    image: HDBA_IMAGES.receptionDesk,
    titleFr: 'Accueil et orientation',
    titleEn: 'Reception & Triage',
    subtitleFr: 'Entrée principale & Tri des urgences',
    subtitleEn: 'Main entrance & Emergency triage',
    descriptionFr:
      'Dès votre arrivée, l’équipe d’accueil identifie le degré d’urgence. En cas d’urgence vitale, la prise en charge est immédiate 24h/24 sans attente administrative préalable.',
    descriptionEn:
      'Upon arrival, the reception team assesses urgency. Life-threatening emergencies receive immediate 24/7 care without prior administrative delay.',
    documentsFr: ['Pièce d’identité (si disponible)', 'Carnet de santé ou ancien dossier'],
    documentsEn: ['ID card (if available)', 'Health booklet or prior medical file'],
    animationType: 'ambulance',
  },
  {
    number: '02',
    id: 'caisse',
    image: HDBA_IMAGES.waitingHall,
    titleFr: 'Caisse & enregistrement',
    titleEn: 'Cashier & Registration',
    subtitleFr: 'Tarifs publics réglementés',
    subtitleEn: 'Regulated public hospital rates',
    descriptionFr:
      'Ouverture ou mise à jour du dossier patient et règlement de la consultation au guichet officiel avec délivrance systématique d’un reçu.',
    descriptionEn:
      'Patient file creation or update and consultation payment at the official counter with a mandatory receipt.',
    documentsFr: ['Bon de consultation', 'Prise en charge / mutuelle le cas échéant'],
    documentsEn: ['Consultation slip', 'Insurance / mutual coverage document if applicable'],
    animationType: 'check',
  },
  {
    number: '03',
    id: 'consultation',
    image: HDBA_IMAGES.consultationOffice,
    titleFr: 'Consultation médicale',
    titleEn: 'Medical Consultation',
    subtitleFr: 'Médecine générale ou 21 spécialités',
    subtitleEn: 'General medicine or 21 specialties',
    descriptionFr:
      'Examen clinique par le médecin généraliste ou spécialiste selon le programme affiché (7h30 – 15h30) et prescription d’examens si nécessaire.',
    descriptionEn:
      'Clinical examination by a general practitioner or specialist according to the posted schedule (7:30 AM – 3:30 PM).',
    documentsFr: ['Ordonnances antérieures', 'Liste des traitements en cours'],
    documentsEn: ['Previous prescriptions', 'Current medication list'],
    animationType: 'heart',
  },
  {
    number: '04',
    id: 'examens',
    image: HDBA_IMAGES.cardiologyEcho,
    titleFr: 'Examens : laboratoire, échographie, scanner',
    titleEn: 'Diagnostics: Lab, Ultrasound, CT Scan',
    subtitleFr: 'Plateau technique sur site',
    subtitleEn: 'On-site diagnostic platform',
    descriptionFr:
      'Réalisation des prélèvements au laboratoire, radiographies, échographies (y compris cardiaque) et scanner programmé le mercredi avec le Dr AWANA.',
    descriptionEn:
      'Blood work at the laboratory, X-rays, ultrasounds (including cardiac echo), and Wednesday CT scans with Dr AWANA.',
    documentsFr: ['Bulletin d’examen prescrit', 'Reçu de caisse validé'],
    documentsEn: ['Prescribed test request', 'Validated cashier receipt'],
    animationType: 'drop',
  },
  {
    number: '05',
    id: 'soins',
    image: HDBA_IMAGES.waitingCorridor,
    titleFr: 'Soins, hospitalisation, suites',
    titleEn: 'Treatment, Admission & Follow-up',
    subtitleFr: 'Continuité clinique & rondes quotidiennes',
    subtitleEn: 'Clinical continuity & daily rounds',
    descriptionFr:
      'Administration des soins infirmiers, hospitalisation supervisée par les médecins généralistes et spécialistes de garde (rondes dès 8h00), puis suivi post-sortie.',
    descriptionEn:
      'Nursing care, inpatient monitoring by attending physicians and specialists on rounds from 8:00 AM, and discharge follow-up.',
    documentsFr: ['Compte-rendu de sortie', 'Rendez-vous de contrôle'],
    documentsEn: ['Discharge summary', 'Follow-up appointment'],
    animationType: 'pulse',
  },
];

export const PUBLIC_HEALTH_PROGRAMS: PublicHealthProgram[] = [
  {
    id: 'cpn',
    image: HDBA_IMAGES.maternalCare,
    titleFr: 'Consultation Prénatale (CPN)',
    titleEn: 'Antenatal Care (ANC)',
    scheduleFr: 'Lundi – Vendredi · Dès 7h30',
    scheduleEn: 'Monday – Friday · From 7:30 AM',
    descriptionFr:
      'Suivi mensuel de la grossesse, prévention du paludisme gestationnel, échographies obstétricales et préparation à l’accouchement sécurisé.',
    descriptionEn:
      'Monthly pregnancy monitoring, malaria prevention in pregnancy, obstetric ultrasounds, and safe birth preparation.',
    ctaFr: 'Préparer ma CPN',
    ctaEn: 'Prepare my ANC visit',
    animationType: 'heart',
  },
  {
    id: 'vaccination',
    image: HDBA_IMAGES.maternalOutreach,
    titleFr: 'Vaccination (PEV)',
    titleEn: 'Immunization (EPI)',
    scheduleFr: 'Séances hebdomadaires · Service Mère-Enfant',
    scheduleEn: 'Weekly sessions · Maternal & Child Unit',
    descriptionFr:
      'Application du Programme Élargi de Vaccination pour les nouveau-nés, nourrissons et femmes enceintes selon le calendrier national.',
    descriptionEn:
      'Expanded Program on Immunization for newborns, infants, and pregnant women following the national schedule.',
    ctaFr: 'Voir le parcours pédiatrique',
    ctaEn: 'View pediatric pathway',
    animationType: 'check',
  },
  {
    id: 'depistage-vih',
    image: HDBA_IMAGES.campaignStand,
    titleFr: 'Dépistage VIH & Prévention',
    titleEn: 'HIV Testing & Prevention',
    scheduleFr: 'Accueil confidentiel · Lundi – Samedi',
    scheduleEn: 'Confidential care · Monday – Saturday',
    descriptionFr:
      'Conseil et dépistage volontaire confidentiel, prévention de la transmission mère-enfant (PTME) et orientation vers la prise en charge.',
    descriptionEn:
      'Confidential voluntary counseling and testing, prevention of mother-to-child transmission (PMTCT), and care linkage.',
    ctaFr: 'S’orienter en toute discrétion',
    ctaEn: 'Confidential orientation',
    animationType: 'ambulance',
  },
  {
    id: 'don-de-sang',
    image: HDBA_IMAGES.outreachTeamTent,
    titleFr: 'Don de Sang & Banque de Sang',
    titleEn: 'Blood Donation & Blood Bank',
    scheduleFr: 'Permanence au Laboratoire',
    scheduleEn: 'Laboratory Blood Bank Desk',
    descriptionFr:
      'Collecte sécurisée auprès des donneurs familiaux et volontaires pour soutenir les urgences obstétricales, chirurgicales et pédiatriques.',
    descriptionEn:
      'Safe blood collection from family and voluntary donors supporting obstetric, surgical, and pediatric emergencies.',
    ctaFr: 'Conditions pour donner',
    ctaEn: 'Donor eligibility',
    animationType: 'drop',
  },
];

export const FEATURED_TEAM: TeamMember[] = [
  {
    id: 'ngo-tjen',
    name: 'Dr NGO TJEN Irène',
    initials: 'NT',
    image: HDBA_IMAGES.doctorPortrait,
    roleFr: 'Chef de Service de Médecine · Médecin Cardiologue',
    roleEn: 'Head of Medicine · Cardiologist',
    departmentFr: 'Cardiologie & Secteur Médecine',
    departmentEn: 'Cardiology & Medicine Sector',
    scheduleFr: 'Lun · Mer · Ven (Consultations & Écho Lun)',
    scheduleEn: 'Mon · Wed · Fri (Consultations & Mon Echo)',
    phone: '694 78 97 16',
  },
  {
    id: 'bana',
    name: 'Dr BANA',
    initials: 'BA',
    image: HDBA_IMAGES.emergencyBay,
    roleFr: 'Médecin du Service d’Urgence',
    roleEn: 'Emergency Physician',
    departmentFr: 'Urgences 24h/24',
    departmentEn: '24/7 Emergency Unit',
    scheduleFr: 'Permanence & garde urgences',
    scheduleEn: 'Emergency rotation',
    phone: '657 11 10 32',
  },
  {
    id: 'baleng',
    name: 'Dr BALENG',
    initials: 'BL',
    image: HDBA_IMAGES.maternalCare,
    roleFr: 'Médecin Gynécologue-Obstétricien',
    roleEn: 'Obstetrician-Gynecologist',
    departmentFr: 'Gynécologie & Maternité',
    departmentEn: 'Gynecology & Maternity',
    scheduleFr: 'Lun · Mar · Jeu',
    scheduleEn: 'Mon · Tue · Thu',
  },
  {
    id: 'komba',
    name: 'Dr KOMBA',
    initials: 'KO',
    image: HDBA_IMAGES.nursePortrait,
    roleFr: 'Médecin Pédiatre',
    roleEn: 'Pediatrician',
    departmentFr: 'Pédiatrie',
    departmentEn: 'Pediatrics',
    scheduleFr: 'Lun · Mer · Jeu',
    scheduleEn: 'Mon · Wed · Thu',
  },
  {
    id: 'ashu',
    name: 'Dr ASHU',
    initials: 'AS',
    image: HDBA_IMAGES.medicalBriefing,
    roleFr: 'Chirurgien Traumatologue-Orthopédiste',
    roleEn: 'Trauma & Orthopedic Surgeon',
    departmentFr: 'Chirurgie & Orthopédie',
    departmentEn: 'Surgery & Orthopedics',
    scheduleFr: 'Lun · Mer · Ven',
    scheduleEn: 'Mon · Wed · Fri',
  },
  {
    id: 'adjalaoul',
    name: 'Dr ADJALAOUL',
    initials: 'AD',
    image: HDBA_IMAGES.cardiologyEcho,
    roleFr: 'Médecin Radiologue',
    roleEn: 'Radiologist',
    departmentFr: 'Radiologie & Imagerie',
    departmentEn: 'Radiology & Imaging',
    scheduleFr: 'Lun · Mar',
    scheduleEn: 'Mon · Tue',
  },
  {
    id: 'mani',
    name: 'Dr MANI',
    initials: 'MA',
    image: HDBA_IMAGES.consultationOffice,
    roleFr: 'Endocrinologue / Diabétologue',
    roleEn: 'Endocrinologist / Diabetologist',
    departmentFr: 'Endocrinologie & Secteur Médecine',
    departmentEn: 'Endocrinology & Medicine',
    scheduleFr: 'Lun · Jeu',
    scheduleEn: 'Mon · Thu',
    phone: '654 42 69 25',
  },
  {
    id: 'pirsou',
    name: 'Dr PIRSOU',
    initials: 'PI',
    image: HDBA_IMAGES.doctorsDiscussion,
    roleFr: 'Médecin ORL',
    roleEn: 'ENT Specialist',
    departmentFr: 'Oto-Rhino-Laryngologie',
    departmentEn: 'Ear, Nose & Throat',
    scheduleFr: 'Lun · Mar · Mer (bloc) · Ven',
    scheduleEn: 'Mon · Tue · Wed (OR) · Fri',
  },
];

export const MEDICINE_CONTACTS = [
  { name: 'Dr NGO TJEN Irène', roleFr: 'Chef de service · Cardiologue', roleEn: 'Head of Service · Cardiologist', phone: '694 78 97 16' },
  { name: 'Dr MANI', roleFr: 'Endocrinologie / Médecine', roleEn: 'Endocrinology / Medicine', phone: '654 42 69 25' },
  { name: 'Dr Daniel ATSA', roleFr: 'Neurologie', roleEn: 'Neurology', phone: '699 22 42 14' },
  { name: 'Dr BOULLEYS', roleFr: 'Pneumologie', roleEn: 'Pulmonology', phone: '658 73 76 70' },
  { name: 'Dr TSOGO', roleFr: 'Dermatologie', roleEn: 'Dermatology', phone: '695 42 80 55' },
  { name: 'Dr MAÏGARI', roleFr: 'Secteur Médecine', roleEn: 'Medicine Sector', phone: '696 74 54 38' },
  { name: 'Dr NGOUFACK', roleFr: 'Cardiologie', roleEn: 'Cardiology', phone: '697 29 39 29' },
  { name: 'Dr KHADIDJA', roleFr: 'Hépato-Gastro / Médecine', roleEn: 'Hepato-Gastro / Medicine', phone: '690 60 48 53' },
  { name: 'Dr DJOUMESSI', roleFr: 'Cardiologie', roleEn: 'Cardiology', phone: '675 42 04 19' },
  { name: 'Dr MBALLA', roleFr: 'Cardiologie', roleEn: 'Cardiology', phone: '691 43 92 37' },
  { name: 'Dr SANTERRE', roleFr: 'Néphrologie', roleEn: 'Nephrology', phone: '699 81 83 46' },
  { name: 'Dr ZOUA', roleFr: 'Dermatologie', roleEn: 'Dermatology', phone: '659 04 45 22' },
  { name: 'Dr TONLEU', roleFr: 'Cardiologie', roleEn: 'Cardiology', phone: '690 92 09 93' },
  { name: 'Dr NKECK', roleFr: 'Rhumatologie', roleEn: 'Rheumatology', phone: '696 13 66 47' },
  { name: 'Dr MOUGNUTOU', roleFr: 'Rhumatologie', roleEn: 'Rheumatology', phone: '696 90 94 58' },
  { name: 'Dr NANSEU', roleFr: 'Rhumatologie', roleEn: 'Rheumatology', phone: '697 06 56 32' },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'planning-medecine-2026',
    image: HDBA_IMAGES.teamRound,
    dateFr: 'Novembre 2026 · Note de service',
    dateEn: 'November 2026 · Service Notice',
    categoryFr: 'Organisation médicale',
    categoryEn: 'Medical Organization',
    titleFr: 'Continuité des rondes médicales et gardes de week-end en secteur Médecine',
    titleEn: 'Continuity of medical rounds and weekend duties in the Medicine sector',
    excerptFr:
      'Les dossiers des patients hospitalisés sont préparés dès 08h00 avec transmission actualisée à chaque garde.',
    excerptEn:
      'Inpatient files are prepared from 8:00 AM with updated handover notes at the end of every ward round.',
    contentFr:
      'Sous la supervision du Dr NGO TJEN Irène, Chef de service de Médecine, les médecins généralistes et spécialistes assurent des rondes quotidiennes préparées dès 08h00 pour garantir la continuité des soins aux patients hospitalisés, y compris les week-ends.',
    contentEn:
      'Under the supervision of Dr NGO TJEN Irène, Head of Medicine, general practitioners and specialists conduct daily rounds prepared from 8:00 AM to ensure uninterrupted inpatient care, including weekends.',
  },
  {
    id: 'explorations-cardiologie',
    image: HDBA_IMAGES.cardiologyEcho,
    dateFr: 'Programme actif · Cardiologie',
    dateEn: 'Active Schedule · Cardiology',
    categoryFr: 'Plateau technique',
    categoryEn: 'Diagnostics',
    titleFr: 'ECG, MAPA, Holter-ECG et échographie cardiaque du lundi au vendredi',
    titleEn: 'ECG, ABPM, Holter-ECG, and cardiac ultrasound Monday to Friday',
    excerptFr:
      'Cinq cardiologues assurent en alternance les consultations spécialisées et les échographies cardiaques.',
    excerptEn:
      'Five cardiologists alternate daily to provide specialist consultations and cardiac ultrasounds.',
    contentFr:
      'Les patients de Yaoundé VI peuvent bénéficier d’explorations cardiovasculaires complètes sur place : électrocardiogramme, mesure ambulatoire de la pression artérielle (MAPA), Holter-ECG et échographie cardiaque.',
    contentEn:
      'Patients across Yaoundé VI have on-site access to comprehensive cardiovascular diagnostics: ECG, ambulatory blood pressure monitoring (ABPM), Holter-ECG, and cardiac ultrasound.',
  },
  {
    id: 'campagne-don-sang',
    image: HDBA_IMAGES.campaignAvc,
    dateFr: 'Campagne citoyenne',
    dateEn: 'Public Health Drive',
    categoryFr: 'Santé publique',
    categoryEn: 'Public Health',
    titleFr: 'Mobilisation pour le don de sang volontaire et le dépistage à Biyem-Assi',
    titleEn: 'Voluntary blood donation and screening awareness in Biyem-Assi',
    excerptFr:
      'Un appel permanent à la solidarité pour soutenir les urgences maternelles et chirurgicales du district.',
    excerptEn:
      'An ongoing call for voluntary blood donors supporting maternal and surgical emergencies.',
    contentFr:
      'Le laboratoire et la banque de sang de l’HDBA accueillent les donneurs volontaires afin de sécuriser les réserves indispensables aux accouchements à risque et aux interventions d’urgence.',
    contentEn:
      'The HDBA laboratory and blood bank welcome voluntary donors to maintain essential reserves for emergency obstetric and surgical care.',
  },
  {
    id: 'horaires-specialistes',
    image: HDBA_IMAGES.receptionDesk,
    dateFr: 'Règlement intérieur · Direction',
    dateEn: 'Hospital Directive · Management',
    categoryFr: 'Accueil patient',
    categoryEn: 'Patient Reception',
    titleFr: 'Horaires des consultations spécialisées : 7h30 à 15h30',
    titleEn: 'Specialist consultation hours: 7:30 AM to 3:30 PM',
    excerptFr:
      'Les consultations s’organisent entre 7h30 et 15h30, avec mobilisation du spécialiste en cas d’urgence.',
    excerptEn:
      'Specialist clinics operate between 7:30 AM and 3:30 PM, with emergency on-call availability.',
    contentFr:
      'Conformément à la note signée par la Direction de l’HDBA, les horaires de travail des consultations spécialisées sont compris entre 7h30 et 15h30 (marge de 30 minutes tolérée). En cas d’urgence, le médecin spécialiste se rend disponible.',
    contentEn:
      'Per the directive signed by HDBA Management, specialist consultation hours run from 7:30 AM to 3:30 PM (30-minute tolerance window). In emergencies, the specialist remains available on call.',
  },
];
