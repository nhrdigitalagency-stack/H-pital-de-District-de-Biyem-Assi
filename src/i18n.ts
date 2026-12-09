import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        services: 'Services',
        journey: 'Parcours',
        news: 'Actualités',
        contact: 'Contact',
        emergencyBtn: 'Urgences 24/7',
        menu: 'Menu',
        close: 'Fermer',
      },
      utility: {
        emergencyStatus: 'Urgences ouvertes 24h/24 · 7j/7',
        call: 'Appeler',
        whatsapp: 'WhatsApp',
        directions: 'Itinéraire',
        emergencyLine: 'Standard médecine : 22 31 64 05',
      },
      hero: {
        kicker: 'District de Santé de Biyem-Assi · Yaoundé VI',
        title: 'L’excellence du service public hospitalier, au cœur de Biyem-Assi.',
        subtitle:
          'Urgences médicales et chirurgicales ouvertes 24h/24, 21 spécialités cliniques, maternité et plateau d’imagerie pour les familles de Yaoundé VI.',
        ctaAppointment: 'Prendre rendez-vous',
        ctaFindUs: 'Nous trouver',
        hoursNote: 'Consultations spécialisées : Lun – Sam · 7h30 – 15h30',
      },
      stats: {
        specialties: 'Spécialités médicales & chirurgicales programmées',
        emergency: 'Ouverture continue des urgences (11 urgentistes)',
        years: 'Ans de présence au service de Biyem-Assi depuis 1989',
        doctors: 'Médecins référencés en secteur Médecine',
      },
      history: {
        kicker: 'Notre histoire depuis 1989',
        title: 'Un ancrage public bâti avec et pour Yaoundé VI',
        subtitle:
          'De structure de proximité à hôpital de district de référence, l’HDBA accompagne Biyem-Assi, Etoug-Ebe, Melen et Mendong.',
      },
      services: {
        kicker: 'Offre de soins & programme officiel',
        title: 'Des spécialistes mobilisés chaque jour de la semaine',
        subtitle:
          'Consultez les jours de présence de nos équipes médicales, chirurgicales, mère-enfant et d’imagerie.',
        filterAll: 'Tous les pôles',
        filterUrgences: 'Urgences',
        filterMedecine: 'Médecine',
        filterChirurgie: 'Chirurgie',
        filterMereEnfant: 'Mère-Enfant',
        filterPlateau: 'Imagerie & Labo',
        searchPlaceholder: 'Rechercher une spécialité ou un médecin (ex. Cardiologie, Dr KOMBA)...',
        viewAll: 'Explorer tout le programme',
        cardioTitle: 'Programme hebdomadaire de Cardiologie',
        cardioConsult: 'Consultation · ECG · MAPA · Holter-ECG',
        cardioEcho: 'Échographie Cardiaque',
      },
      journey: {
        kicker: 'Parcours patient',
        title: 'Cinq étapes claires, de l’accueil jusqu’aux soins',
        subtitle:
          'Anticipez chaque passage à l’hôpital : tri, caisse publique, consultation, examens et hospitalisation.',
        docsLabel: 'À prévoir :',
        fullPageCta: 'Infos pratiques & tarifs publics',
      },
      publicHealth: {
        kicker: 'Mère-Enfant & Santé Publique',
        title: 'Prévention, maternité sécurisée et solidarité sanitaire',
        subtitle:
          'Des unités dédiées à la santé maternelle, à la vaccination infantile, au dépistage confidentiel et au don de sang.',
      },
      team: {
        kicker: 'Équipe médicale & gardes',
        title: 'Des médecins spécialistes et urgentistes identifiés',
        subtitle:
          'Noms, spécialités et jours de présence issus des plannings officiels affichés à l’hôpital.',
        staffBadge: 'Praticien HDBA',
        emergencyRosterTitle: 'Liste officielle des 11 médecins du Service d’Urgence',
      },
      news: {
        kicker: 'Actualités & notes de service',
        title: 'La vie hospitalière et les campagnes de santé',
        sourceTag: 'Note officielle HDBA',
        readMore: 'Lire la note',
      },
      appointment: {
        kicker: 'Demande d’orientation & rendez-vous',
        title: 'Préparer votre venue en consultation',
        subtitle:
          'Indiquez la spécialité souhaitée et vos disponibilités. En cas d’urgence vitale, appelez directement un médecin d’urgence ou présentez-vous 24h/24.',
        fullName: 'Nom et prénom du patient',
        phone: 'Numéro de téléphone (Cameroun)',
        service: 'Spécialité souhaitée',
        preferredDay: 'Jour souhaité',
        reason: 'Motif ou précision utile (facultatif)',
        submit: 'Préparer la demande',
        submitting: 'Enregistrement...',
        successTitle: 'Demande préparée avec succès',
        successText:
          'Votre pré-demande locale est enregistrée. Pour confirmation immédiate ou urgence, contactez le secrétariat ou utilisez WhatsApp ci-dessous.',
        sendWhatsapp: 'Transmettre sur WhatsApp',
        newRequest: 'Nouvelle demande',
      },
      contact: {
        kicker: 'Accès, localisation & urgences',
        title: 'Venir à l’Hôpital de District de Biyem-Assi',
        subtitle:
          'Situé à Biyem-Assi (Yaoundé VI), accessible depuis Etoug-Ebe, Melen, Mendong et Acacia.',
        openOsm: 'Ouvrir dans OpenStreetMap',
        copyCoords: 'Copier les coordonnées GPS',
        copied: 'Coordonnées copiées',
        landmarksTitle: 'Repères d’accès depuis Yaoundé VI',
      },
      footer: {
        rights: 'Hôpital de District de Biyem-Assi (HDBA) — Yaoundé VI, Cameroun.',
        institutionalNotice:
          'Établissement public de santé au service des populations de Yaoundé VI et des environs.',
      },
      officialScans: {
        title: 'Documents et plannings officiels de l’HDBA',
        subtitle: 'Scans des affiches officielles et plannings de garde de l’hôpital de district de Biyem-Assi.',
        viewDoc: 'Afficher le document officiel',
        doc1: 'Programme des médecins cardiologues',
        doc2: 'Liste des médecins du service d’urgence',
        doc3: 'Planning superviseur des rondes et week-ends',
        doc4: 'Programme des spécialistes (Médecine)',
        doc5: 'Programme des spécialistes (Chirurgie & Spécialités)',
      },
      gallery: {
        kicker: 'Reportage photo réel sur le site',
        title: 'La vie de l’hôpital en images authentiques',
        subtitle: 'Découvrez les infrastructures, les équipes médicales mobilisées, les unités de soins et les campagnes de santé publique à Biyem-Assi.',
        filterAll: 'Toutes les photos',
        filterCampus: 'Campus & Plan',
        filterServices: 'Unités de soins',
        filterEquipe: 'Équipe médicale',
        filterCampagnes: 'Santé publique',
        modeCarousel: 'Carrousel 3D',
        modeGrid: 'Grille photo',
      },
    },
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        services: 'Services',
        journey: 'Patient Guide',
        news: 'News',
        contact: 'Contact',
        emergencyBtn: 'Emergency 24/7',
        menu: 'Menu',
        close: 'Close',
      },
      utility: {
        emergencyStatus: 'Emergency open 24/7 · All year',
        call: 'Call',
        whatsapp: 'WhatsApp',
        directions: 'Directions',
        emergencyLine: 'Medicine Desk: 22 31 64 05',
      },
      hero: {
        kicker: 'Biyem-Assi Health District · Yaoundé VI',
        title: 'Public healthcare excellence in the heart of Biyem-Assi.',
        subtitle:
          '24/7 medical and surgical emergencies, 21 clinical specialties, maternity care, and diagnostic imaging serving families across Yaoundé VI.',
        ctaAppointment: 'Book an appointment',
        ctaFindUs: 'Find us',
        hoursNote: 'Specialist clinics: Mon – Sat · 7:30 AM – 3:30 PM',
      },
      stats: {
        specialties: 'Scheduled medical & surgical specialties',
        emergency: 'Continuous emergency care (11 emergency doctors)',
        years: 'Years serving Biyem-Assi since 1989',
        doctors: 'Listed physicians in the Medicine sector',
      },
      history: {
        kicker: 'Our history since 1989',
        title: 'A public hospital built with and for Yaoundé VI',
        subtitle:
          'From a neighborhood clinic to a referral district hospital serving Biyem-Assi, Etoug-Ebe, Melen, and Mendong.',
      },
      services: {
        kicker: 'Clinical care & official schedule',
        title: 'Specialists available every day of the week',
        subtitle:
          'Browse consultation days for our medical, surgical, maternal-child, and diagnostic imaging teams.',
        filterAll: 'All departments',
        filterUrgences: 'Emergency',
        filterMedecine: 'Medicine',
        filterChirurgie: 'Surgery',
        filterMereEnfant: 'Mother & Child',
        filterPlateau: 'Imaging & Lab',
        searchPlaceholder: 'Search a specialty or doctor (e.g. Cardiology, Dr KOMBA)...',
        viewAll: 'Explore full schedule',
        cardioTitle: 'Weekly Cardiology Program',
        cardioConsult: 'Consultation · ECG · ABPM · Holter-ECG',
        cardioEcho: 'Cardiac Ultrasound',
      },
      journey: {
        kicker: 'Patient journey',
        title: 'Five clear steps from reception to care',
        subtitle:
          'Know what to expect at every stage: triage, public cashier, consultation, diagnostics, and admission.',
        docsLabel: 'Bring along:',
        fullPageCta: 'Practical info & public fees',
      },
      publicHealth: {
        kicker: 'Mother-Child & Public Health',
        title: 'Prevention, safe maternity, and community health',
        subtitle:
          'Dedicated units for antenatal care, child immunization, confidential HIV testing, and blood donation.',
      },
      team: {
        kicker: 'Medical team & duty roster',
        title: 'Named specialists and emergency physicians',
        subtitle:
          'Names, specialties, and consultation schedules sourced directly from official hospital rosters.',
        staffBadge: 'HDBA Physician',
        emergencyRosterTitle: 'Official roster of 11 Emergency Department physicians',
      },
      news: {
        kicker: 'News & service notices',
        title: 'Hospital updates and health campaigns',
        sourceTag: 'HDBA Official Notice',
        readMore: 'Read notice',
      },
      appointment: {
        kicker: 'Orientation & appointment request',
        title: 'Prepare your consultation visit',
        subtitle:
          'Select your desired specialty and preferred day. For urgent medical issues, call an emergency physician directly or walk in 24/7.',
        fullName: 'Patient full name',
        phone: 'Phone number (Cameroon)',
        service: 'Desired specialty',
        preferredDay: 'Preferred day',
        reason: 'Reason or helpful note (optional)',
        submit: 'Prepare request',
        submitting: 'Saving...',
        successTitle: 'Request prepared',
        successText:
          'Your local pre-request is ready. For immediate confirmation or urgent care, call the hospital desk or send via WhatsApp below.',
        sendWhatsapp: 'Send via WhatsApp',
        newRequest: 'New request',
      },
      contact: {
        kicker: 'Access, map & emergencies',
        title: 'Getting to Biyem-Assi District Hospital',
        subtitle:
          'Located in Biyem-Assi (Yaoundé VI), directly accessible from Etoug-Ebe, Melen, Mendong, and Acacia.',
        openOsm: 'Open in OpenStreetMap',
        copyCoords: 'Copy GPS coordinates',
        copied: 'Coordinates copied',
        landmarksTitle: 'Access landmarks in Yaoundé VI',
      },
      footer: {
        rights: 'Biyem-Assi District Hospital (HDBA) — Yaoundé VI, Cameroon.',
        institutionalNotice:
          'Public healthcare institution serving families across Yaoundé VI and neighboring districts.',
      },
      officialScans: {
        title: 'Official HDBA schedules and documents',
        subtitle: 'Scans of official posted hospital notices and duty rosters at Biyem-Assi District Hospital.',
        viewDoc: 'View official document',
        doc1: 'Cardiology doctors schedule',
        doc2: 'Emergency department roster',
        doc3: 'Supervisor rounds & weekend planning',
        doc4: 'Specialist consultation program (Medicine)',
        doc5: 'Specialist consultation program (Surgery & Specialties)',
      },
      gallery: {
        kicker: 'Real on-site photography',
        title: 'Inside Biyem-Assi District Hospital',
        subtitle: 'Explore real photos of our hospital buildings, mobilized clinical teams, care units, and community health outreach.',
        filterAll: 'All photos',
        filterCampus: 'Campus & Map',
        filterServices: 'Care Units',
        filterEquipe: 'Medical Team',
        filterCampagnes: 'Public Health',
        modeCarousel: '3D Carousel',
        modeGrid: 'Photo Grid',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'fr',
  fallbackLng: 'fr',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
