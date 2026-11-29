import { EngineLang } from '../types';

export type LegalDocKind = 'privacy' | 'terms';

export interface LegalArticleItem {
  id: string;
  number: number;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalSupportCard {
  title: string;
  description: string;
  tag: string;
}

export interface LegalDocumentLocalizedContent {
  referenceId: string;
  docLabel: string;
  title: string;
  effectiveDate: string;
  jurisdiction: string;
  preamble: string;
  summaryTitle: string;
  summaryPoints: string[];
  articles: LegalArticleItem[];
  faqTitle: string;
  faqs: LegalFaqItem[];
  supportTitle: string;
  supportSubtitle: string;
  supportCards: LegalSupportCard[];
  slaLabel: string;
  slaValue: string;
  responsibleLabel: string;
  responsibleName: string;
}

export interface LegalHubUiStrings {
  hubTitle: string;
  privacyTab: string;
  termsTab: string;
  searchPlaceholder: string;
  clearSearch: string;
  printBtn: string;
  tocTitle: string;
  tocSummary: string;
  tocFaq: string;
  tocSupport: string;
  metaReference: string;
  metaJurisdiction: string;
  metaEffective: string;
  metaContact: string;
  effectiveDateLabel: string;
  jurisdictionLabel: string;
  customSyncNotice: string;
  searchResultsLabel: string;
  noSearchResults: string;
  sendEmailBtn: string;
  copyEmailBtn: string;
  copiedBtn: string;
  officialSiteLabel: string;
}

export const LEGAL_HUB_UI: Record<EngineLang, LegalHubUiStrings> = {
  ht: {
    hubTitle: 'OMNICHURCH PRO — Sant Legal & Konfidansyalite',
    privacyTab: 'Politik Konfidansyalite',
    termsTab: 'Kondisyon Itilizasyon',
    searchPlaceholder: 'Chache yon kloz, dwa oswa mo-kle...',
    clearSearch: 'Efase',
    printBtn: 'Enprime / PDF',
    tocTitle: 'Tab Matyè Dokiman an',
    tocSummary: 'Rezime Egzekitif (60s)',
    tocFaq: 'Kesyon Yo Poze Souvan (FAQ)',
    tocSupport: 'Sant Sipò Legal & DSAR',
    metaReference: 'Referans',
    metaJurisdiction: 'Jiridiksyon',
    metaEffective: 'Dat Antre an Vigè',
    metaContact: 'Kontak Dirèk',
    effectiveDateLabel: 'Dat Efektif',
    jurisdictionLabel: 'Jiridiksyon',
    customSyncNotice: 'Tèks pèsonalize senkronize an dirèk ak bazdone Cloud Firestore OmniChurch Pro.',
    searchResultsLabel: 'rezilta yo jwenn pou',
    noSearchResults: 'Pa gen okenn kloz oswa kesyon FAQ ki koresponn ak rechèch ou a.',
    sendEmailBtn: 'Voye Imèl Legal',
    copyEmailBtn: 'Kopye Imèl',
    copiedBtn: 'Kopye!',
    officialSiteLabel: 'Sit Ofisyèl',
  },
  fr: {
    hubTitle: 'OMNICHURCH PRO — Centre Légal & Confidentialité',
    privacyTab: 'Politique de Confidentialité',
    termsTab: "Conditions d'Utilisation",
    searchPlaceholder: 'Rechercher une clause, un droit ou un mot-clé...',
    clearSearch: 'Effacer',
    printBtn: 'Imprimer / PDF',
    tocTitle: 'Table des Matières',
    tocSummary: 'Résumé Exécutif (60s)',
    tocFaq: 'Questions Fréquentes (FAQ)',
    tocSupport: 'Centre Support Légal & DSAR',
    metaReference: 'Référence',
    metaJurisdiction: 'Juridiction',
    metaEffective: 'Date d’Entrée en Vigueur',
    metaContact: 'Contact Direct',
    effectiveDateLabel: 'Date d’Effet',
    jurisdictionLabel: 'Juridiction',
    customSyncNotice: 'Contenu personnalisé synchronisé en direct avec Cloud Firestore OmniChurch Pro.',
    searchResultsLabel: 'résultat(s) trouvé(s) pour',
    noSearchResults: 'Aucune clause ni question FAQ ne correspond à votre recherche.',
    sendEmailBtn: 'Envoyer un E-mail Légal',
    copyEmailBtn: "Copier l'E-mail",
    copiedBtn: 'Copié !',
    officialSiteLabel: 'Site Officiel',
  },
  en: {
    hubTitle: 'OMNICHURCH PRO — Legal & Trust Center',
    privacyTab: 'Privacy Policy',
    termsTab: 'Terms of Service',
    searchPlaceholder: 'Search a clause, right, or keyword...',
    clearSearch: 'Clear',
    printBtn: 'Print / PDF',
    tocTitle: 'Table of Contents',
    tocSummary: '60-Second Executive Summary',
    tocFaq: 'Frequently Asked Questions',
    tocSupport: 'Legal Support & DSAR Center',
    metaReference: 'Reference ID',
    metaJurisdiction: 'Jurisdiction',
    metaEffective: 'Effective Date',
    metaContact: 'Direct Contact',
    effectiveDateLabel: 'Effective Date',
    jurisdictionLabel: 'Jurisdiction',
    customSyncNotice: 'Custom policy synced live from OmniChurch Pro Cloud Firestore.',
    searchResultsLabel: 'match(es) found for',
    noSearchResults: 'No legal articles or FAQ entries match your search query.',
    sendEmailBtn: 'Email Legal Team',
    copyEmailBtn: 'Copy Email',
    copiedBtn: 'Copied!',
    officialSiteLabel: 'Official Website',
  },
  es: {
    hubTitle: 'OMNICHURCH PRO — Centro Legal y Privacidad',
    privacyTab: 'Política de Privacidad',
    termsTab: 'Términos de Servicio',
    searchPlaceholder: 'Buscar una cláusula, derecho o palabra clave...',
    clearSearch: 'Limpiar',
    printBtn: 'Imprimir / PDF',
    tocTitle: 'Tabla de Contenido',
    tocSummary: 'Resumen Ejecutivo (60s)',
    tocFaq: 'Preguntas Frecuentes (FAQ)',
    tocSupport: 'Centro de Soporte Legal y DSAR',
    metaReference: 'Referencia',
    metaJurisdiction: 'Jurisdicción',
    metaEffective: 'Fecha de Vigencia',
    metaContact: 'Contacto Directo',
    effectiveDateLabel: 'Fecha de Vigencia',
    jurisdictionLabel: 'Jurisdicción',
    customSyncNotice: 'Texto personalizado sincronizado en tiempo real con Cloud Firestore de OmniChurch Pro.',
    searchResultsLabel: 'resultado(s) encontrado(s) para',
    noSearchResults: 'Ninguna cláusula o pregunta frecuente coincide con su búsqueda.',
    sendEmailBtn: 'Enviar Correo Legal',
    copyEmailBtn: 'Copiar Correo',
    copiedBtn: '¡Copiado!',
    officialSiteLabel: 'Sitio Oficial',
  },
};

export const PRIVACY_CENTER_CONTENT: Record<EngineLang, LegalDocumentLocalizedContent> = {
  ht: {
    referenceId: 'OCP-PRIV-2026.11',
    docLabel: 'Dokiman Konfidansyalite',
    title: 'Politik Konfidansyalite OmniChurch Pro',
    effectiveDate: '17 Novanm 2026',
    jurisdiction: 'Ayiti & Konfòmite Entènasyonal',
    preamble:
      'Politik Konfidansyalite sa a dekri avèk transparans total kijan OmniChurch Pro kolekte, itilize, izole, pwoteje epi konsève enfòmasyon legliz yo, pastè yo, administratè yo, ak manm yo atravè Web, PWA, aplikasyon mobil Android, ak aplikasyon biwo Windows (v1.1.x+), ansanm ak pòtay ofisyèl https://omnichurch.download.',
    summaryTitle: 'Rezime Egzekitif nan 60 Segonn',
    summaryPoints: [
      'OmniChurch Pro pa janm vann, pa lwe, epi pa komèsyalize done pèsonèl okenn legliz oswa okenn manm bay twazyèm pati.',
      'Chak legliz fonksyone nan yon espas done izole nèt ale pa Idantifyan Legliz (churchId) — done yo pa janm melanje ant legliz yo.',
      'Done byometrik yo (WebAuthn, anprent dwèt, Face ID) rete sèlman anndan chip sekirite aparèy ou a epi yo pa janm voye sou sèvè nou yo.',
      'Ou kenbe tout dwa pou w wè, korije, ekspòte oswa mande sipresyon konplè kont ou ak done ou yo nenpòt kilè (DSAR).',
    ],
    articles: [
      {
        id: 'article-1',
        number: 1,
        title: 'Enfòmasyon Nou Kolekte',
        paragraphs: [
          'Nou kolekte sèlman enfòmasyon ki nesesè pou fè jesyon legliz ou, verifikasyon idantite QR, ak senkronizasyon sekirize fonksyone byen:',
        ],
        bullets: [
          'Done Manm yo: Non konplè, Nimewo Idantifikasyon Manm (Matrikil), nimewo telefòn, imèl, dat nesans, dat batèm, depatman oswa wòl nan ministè a, foto pwofil opsyonèl, epi kat idantite nasyonal (CIN/NIF) sèlman lè yo soumèt li pou verifikasyon ofisyèl.',
          'Done Legliz ak Administratè: Non legliz la, kòd kout (short code), adrès fizik, non pastè responsab la, dokiman legal RNC pou verifikasyon legliz la, siyati dijital otorize, ak imèl otantifikasyon Google/Firebase administratè a.',
          'Done Aktivite ak Prezans: Orè sèvis ak kil yo, anrejistreman prezans pa eskanè QR, anrejistreman vizitè ki soti nan lòt legliz patnè, anons, kòmantè ak reyaksyon.',
          'Done Teknik ak Sekirite: Eta fil datant senkronizasyon offline lan, jounal sekirite sistèm nan (audit logs), ak jeton lokal aparèy la pou deblokaj byometrik.',
        ],
      },
      {
        id: 'article-2',
        number: 2,
        title: 'Kijan Nou Itilize Enfòmasyon Yo',
        paragraphs: [
          'Enfòmasyon nou kolekte yo itilize sèlman pou delivre fonksyonalite ofisyèl OmniChurch Pro yo:',
        ],
        bullets: [
          'Anyè manm an tan reyèl, kreyasyon ak jesyon kat idantifikasyon QR dijital ak enprime, epi swivi prezans nan sèvis adorasyon yo.',
          'Otantifikasyon sekirize pou administratè sistèm, administratè legliz, ajan resepsyon, ak manm yo.',
          'Verifikasyon ofisyèl atravè pòtay piblik badj QR la pou konfime validite yon kat manm oswa yon legliz verifye.',
          'Senkronizasyon offline-an-nwaj (offline-to-cloud) ant telefòn mobil, tablèt, ak òdinatè biwo.',
          'Prevansyon fwod, fo kat, aksè san otorizasyon, ak pwoteksyon entegrite kominote a.',
        ],
      },
      {
        id: 'article-3',
        number: 3,
        title: 'Baz Pataj ak Izolasyon Done Ant Legliz yo',
        paragraphs: [
          'OmniChurch Pro PA JANM vann, pa lwe, epi pa komèsyalize done pèsonèl legliz oswa manm bay okenn twazyèm pati pou maketing oswa pou okenn lòt rezon.',
          'Chak legliz fonksyone nan yon espas travay milti-lokal izole nèt ale pa Idantifyan Legliz li (churchId). Done manm yon legliz pa janm pataje ak yon lòt legliz, eksepte nan de sitiyasyon klè sa yo:',
        ],
        bullets: [
          'Lè yon manm volontèman prezante epi eskane badj QR li kòm vizitè nan yon lòt legliz patnè.',
          'Lè yon kat QR ofisyèl eskane sou pòtay piblik verifikasyon badj la pou konfime otantisite li.',
        ],
      },
      {
        id: 'article-4',
        number: 4,
        title: 'Founisè Enfrastrikti ak Sèvis Twazyèm Pati',
        paragraphs: [
          'Pou asire estabilite, sekirite, ak disponibilite mondyal platfòm nan, nou itilize sèvis enfrastrikti verifye sa yo:',
        ],
        bullets: [
          'Google Firebase (Authentication & Cloud Firestore): tout done ki senkronize ant aparèy yo transpòte anba chifreman HTTPS/TLS.',
          'WebAuthn / Byometrik Aparèy (Anprent Dwèt / Face ID): done byometrik ou yo rete estrikteman anndan chip sekirite pyès ki nan konpitè aparèy ou a epi yo PA JANM voye ni estoke sou sèvè OmniChurch Pro yo.',
          'Google AdMob: piblisite estanda ka parèt sèlman sou kont nivo gratis ki pa gen yon lisans komèsyal aktif; tout legliz ki gen yon lisans Pro aktif fonksyone 100% san piblisite.',
        ],
      },
      {
        id: 'article-5',
        number: 5,
        title: 'Sekirite ak Konsèvasyon Done',
        paragraphs: [
          'Nou aplike mezi sekirite teknik ak òganizasyonèl solid pou pwoteje tout rejis legliz ou:',
        ],
        bullets: [
          'Chifreman HTTPS/TLS pou tout kominikasyon rezo ak API.',
          'Hachaj kriptografik pou tout kòd PIN ak kòd sekrè administratè yo.',
          'Kontwòl Aksè Strik ki Baze sou Wòl (RBAC): System Admin, Church Admin, Reception, ak Member.',
          'Pwopagasyon sipresyon pèmanan: lè yon administratè efase yon dosye, sipresyon an aplike ni nan memwa lokal aparèy la ni nan depo nwaj Cloud Firestore la.',
        ],
      },
      {
        id: 'article-6',
        number: 6,
        title: 'Dwa Itilizatè yo (Aksè, Koreksyon ak Sipresyon)',
        paragraphs: [
          'Chak manm ak chak administratè gen dwa konplè sou enfòmasyon pèsonèl li:',
        ],
        bullets: [
          'Wè ak verifye done pwofil ou anndan aplikasyon an oswa atravè administrasyon legliz ou a.',
          'Mande koreksyon nenpòt enfòmasyon ki pa kòrèk oswa ki pa ajou.',
          'Mande sipresyon konplè kont ou ak tout done pèsonèl ou yo (DSAR) atravè administratè legliz ou a oswa dirèkteman via charlesjj3186@gmail.com.',
        ],
      },
      {
        id: 'article-7',
        number: 7,
        title: 'Pwoteksyon Minè',
        paragraphs: [
          'OmniChurch Pro respekte pwoteksyon timoun ak jèn nan kominote kretyèn nan. Tout enfòmasyon minè pou lekòl dimanch, koral jèn, oswa aktivite jenès yo dwe anrejistre sèlman avèk otorizasyon paran oswa responsab legal timoun nan, anba responsablite dirèk administrasyon legliz lokal la.',
        ],
      },
      {
        id: 'article-8',
        number: 8,
        title: 'Chanjman nan Politik sa a ak Kontak',
        paragraphs: [
          'Nou ka mete Politik Konfidansyalite sa a ajou pou reflete amelyorasyon sekirite oswa nouvo fonksyonalite platfòm nan. Tout mizajou ofisyèl pibliye an dirèk nan Sant Legal sa a avèk dat efektif li.',
          'Responsab Platfòm: Jackson Charles — Imèl: charlesjj3186@gmail.com | Sit Ofisyèl: https://omnichurch.download',
        ],
      },
    ],
    faqTitle: 'Kesyon Yo Poze Souvan — FAQ',
    faqs: [
      {
        id: 'priv-faq-1',
        question: 'Èske yon lòt legliz ka wè lis manm, nimewo telefòn oswa foto legliz pa m nan?',
        answer:
          'Non. Chak legliz gen yon espas travay totalman izole pa Idantifyan Legliz li (churchId). Okenn lòt legliz pa ka li ni chache anyè manm ou yo. Sèl echanj ki egziste se lè yon manm chwazi li menm pou l eskane badj QR li kòm vizitè nan yon lòt legliz.',
      },
      {
        id: 'priv-faq-2',
        question: 'Kote anprent dwèt mwen oswa Face ID mwen anrejistre lè m aktive deblokaj byometrik?',
        answer:
          'Done byometrik yo pa janm kite telefòn ou oswa òdinatè w la. Yo trete sèlman anndan chip sekirite aparèy ou a (WebAuthn / Secure Enclave / Keystore). OmniChurch Pro resevwa sèlman yon konfimasyon lokal ki di idantite a valide.',
      },
      {
        id: 'priv-faq-3',
        question: 'Èske OmniChurch Pro travay lè pa gen entènèt nan zòn legliz la?',
        answer:
          'Wi. Rejis manm yo ak eskanè prezans QR la fonksyone an mòd offline. Tout operasyon ki fèt san entènèt estoke nan yon fil datant lokal epi yo senkronize otomatikman ak Cloud Firestore kou koneksyon entènèt la retounen.',
      },
      {
        id: 'priv-faq-4',
        question: 'Poukisa yo mande dokiman RNC oswa CIN/NIF nan kèk ka?',
        answer:
          'Dokiman sa yo totalman opsyonèl pou itilizasyon nòmal. Yo mande RNC legliz la sèlman lè yon legliz soumèt demann pou resevwa badj ofisyèl "Legliz Verifye" a, epi CIN/NIF yon manm itilize sèlman si administrasyon an vle l pou verifikasyon ofisyèl.',
      },
      {
        id: 'priv-faq-5',
        question: 'Kijan m ka mande pou efase tout done mwen oswa done legliz mwen nèt?',
        answer:
          'Manm yo ka kontakte administrasyon legliz yo pou sipresyon imedyat, epi administratè oswa itilizatè yo ka voye yon demann DSAR dirèkteman bay charlesjj3186@gmail.com pou nou trete sipresyon an nan 24 a 48 èdtan ouvrab.',
      },
    ],
    supportTitle: 'Sant Sipò Legal & Kontwòl Done',
    supportSubtitle:
      'Ekip platfòm lan reponn tout demann konfidansyalite, aksè done, ak verifikasyon legliz anba pwosedi strik ak rapid.',
    supportCards: [
      {
        tag: 'Sipò Jeneral',
        title: 'Asistans Legal & Konfidansyalite',
        description:
          'Kesyon sou fason OmniChurch Pro pwoteje done manm yo, konfigirasyon offline, ak paramèt sekirite legliz la.',
      },
      {
        tag: 'DSAR',
        title: 'Demann Aksè oswa Sipresyon Done',
        description:
          'Egzèse dwa ou pou konsilte, korije, ekspòte oswa efase tout rejis kont ou ak done pèsonèl ou yo nèt.',
      },
      {
        tag: 'Verifikasyon Ofisyèl',
        title: 'Verifikasyon Legliz (RNC) & Badj',
        description:
          'Soumèt oswa verifye dokiman legal legliz ou a (RNC) ak aktivasyon lisans komèsyal san piblisite.',
      },
    ],
    slaLabel: 'Angajman Repons (SLA)',
    slaValue: '24 a 48 èdtan ouvrab',
    responsibleLabel: 'Responsab Platfòm',
    responsibleName: 'Jackson Charles',
  },
  fr: {
    referenceId: 'OCP-PRIV-2026.11',
    docLabel: 'Document de Confidentialité',
    title: 'Politique de Confidentialité OmniChurch Pro',
    effectiveDate: '17 novembre 2026',
    jurisdiction: 'Haïti & Conformité Internationale',
    preamble:
      "La présente Politique de Confidentialité explique de façon transparente comment OmniChurch Pro collecte, utilise, isole, sécurise et conserve les données des églises, pasteurs, administrateurs et membres sur le Web, PWA, Android et Windows Desktop (v1.1.x+), ainsi que sur le portail officiel https://omnichurch.download.",
    summaryTitle: 'Résumé Exécutif en 60 Secondes',
    summaryPoints: [
      'OmniChurch Pro ne vend, ne loue et ne commercialise jamais les données personnelles d’une église ou d’un membre à des tiers.',
      'Chaque église opère dans un espace strictement isolé par identifiant d’église (churchId) — aucune donnée n’est partagée entre assemblées.',
      'Les données biométriques (WebAuthn, empreinte digitale, Face ID) restent dans la puce sécurisée de votre appareil et ne sont jamais transmises à nos serveurs.',
      'Vous conservez le droit complet de consulter, rectifier, exporter ou demander la suppression définitive de vos données (DSAR).',
    ],
    articles: [
      {
        id: 'article-1',
        number: 1,
        title: 'Données Collectées',
        paragraphs: [
          'Nous collectons uniquement les données nécessaires à la gestion de votre assemblée, à l’identification par QR code et à la synchronisation sécurisée :',
        ],
        bullets: [
          'Données des Membres : nom complet, numéro matricule (Member ID), téléphone, e-mail, date de naissance, date de baptême, département ou rôle ministériel, photo de profil facultative, et pièce d’identité nationale (CIN/NIF) uniquement lorsqu’elle est soumise pour vérification officielle.',
          'Données de l’Église et de l’Administrateur : nom de l’église, code court, adresse physique, nom du pasteur responsable, document légal RNC pour vérification, signature numérique autorisée et adresse e-mail d’authentification Google/Firebase.',
          'Données d’Activité et de Présence : horaires des cultes, pointages de présence par QR code, enregistrements de visiteurs entre églises partenaires, annonces, commentaires et réactions.',
          'Données Techniques et de Sécurité : état de la file de synchronisation hors ligne, journaux d’audit de sécurité et jetons locaux de déverrouillage biométrique.',
        ],
      },
      {
        id: 'article-2',
        number: 2,
        title: 'Utilisation des Données',
        paragraphs: [
          'Les données collectées servent exclusivement à fournir les fonctionnalités officielles d’OmniChurch Pro :',
        ],
        bullets: [
          'Répertoire des membres en temps réel, cartes d’identification QR numériques et imprimables, et suivi des présences aux cultes.',
          'Authentification sécurisée pour les administrateurs, agents d’accueil et membres.',
          'Contrôles via le portail public de vérification officielle des badges QR.',
          'Synchronisation hors ligne vers le cloud entre smartphones, tablettes et ordinateurs.',
          'Prévention de la fraude, des fausses cartes et des accès non autorisés.',
        ],
      },
      {
        id: 'article-3',
        number: 3,
        title: 'Partage et Isolation des Données entre Églises',
        paragraphs: [
          'OmniChurch Pro ne vend, ne loue ni ne commercialise jamais de données personnelles d’églises ou de membres à des tiers.',
          'Chaque église opère dans un environnement multi-locataire strictement isolé par son identifiant (churchId). Les données ne sont jamais partagées entre églises, sauf dans les deux cas volontaires suivants :',
        ],
        bullets: [
          'Lorsqu’un membre scanne volontairement son badge QR en tant que visiteur dans une autre église partenaire.',
          'Lorsqu’un badge QR officiel est scanné sur le portail public de vérification d’authenticité.',
        ],
      },
      {
        id: 'article-4',
        number: 4,
        title: 'Services Tiers et Infrastructure',
        paragraphs: [
          'Pour assurer la fiabilité et la sécurité du service, nous nous appuyons sur les composants d’infrastructure suivants :',
        ],
        bullets: [
          'Google Firebase (Authentication & Cloud Firestore) sur connexion chiffrée HTTPS/TLS.',
          'WebAuthn / Biométrie de l’Appareil (Empreinte digitale / Face ID) : les données biométriques restent strictement dans le composant matériel sécurisé de l’appareil et ne sont jamais envoyées ni stockées sur nos serveurs.',
          'Google AdMob : des annonces standard peuvent apparaître uniquement sur les comptes gratuits sans licence commerciale active ; les églises sous licence sont 100 % sans publicité.',
        ],
      },
      {
        id: 'article-5',
        number: 5,
        title: 'Sécurité et Conservation des Données',
        paragraphs: [
          'Nous appliquons des mesures rigoureuses pour protéger les registres de chaque assemblée :',
        ],
        bullets: [
          'Chiffrement de transport HTTPS/TLS sur toutes les communications.',
          'Hachage cryptographique des codes secrets et PIN administrateurs.',
          'Contrôle d’accès strict basé sur les rôles (System Admin, Church Admin, Reception, Member).',
          'Propagation permanente des suppressions entre le stockage local et le cloud.',
        ],
      },
      {
        id: 'article-6',
        number: 6,
        title: 'Vos Droits (Accès, Rectification et Suppression)',
        paragraphs: [
          'Chaque utilisateur dispose d’un contrôle direct sur ses données personnelles :',
        ],
        bullets: [
          'Consulter ses informations de profil et historiques de présence.',
          'Demander la correction de données inexactes.',
          'Demander la suppression complète de son compte et de ses données (DSAR) via l’administrateur de l’église ou directement à charlesjj3186@gmail.com.',
        ],
      },
      {
        id: 'article-7',
        number: 7,
        title: 'Protection des Mineurs',
        paragraphs: [
          'Les données de mineurs destinées à l’école du dimanche ou aux activités de jeunesse doivent être enregistrées avec l’autorisation des parents ou tuteurs légaux, sous la responsabilité directe de l’administration de l’église locale.',
        ],
      },
      {
        id: 'article-8',
        number: 8,
        title: 'Modifications et Contact',
        paragraphs: [
          'Nous pouvons mettre à jour la présente Politique de Confidentialité afin de refléter les évolutions techniques ou légales. Toute version à jour est publiée dans ce Centre Légal avec sa date d’effet.',
          'Responsable Plateforme : Jackson Charles — E-mail : charlesjj3186@gmail.com | Site officiel : https://omnichurch.download',
        ],
      },
    ],
    faqTitle: 'Questions Fréquemment Posées — FAQ',
    faqs: [
      {
        id: 'priv-faq-1',
        question: 'Une autre église peut-elle voir les membres ou les téléphones de mon assemblée ?',
        answer:
          'Non. Chaque église fonctionne dans un espace isolé identifié par son churchId. Aucune autre église ne peut consulter votre répertoire. Seul le scan volontaire d’un badge QR visiteur permet de vérifier l’identité d’un visiteur.',
      },
      {
        id: 'priv-faq-2',
        question: 'Où sont stockées mes empreintes ou données Face ID ?',
        answer:
          'Elles restent exclusivement dans la puce matérielle sécurisée de votre appareil. OmniChurch Pro ne reçoit jamais d’image biométrique ni de modèle d’empreinte sur ses serveurs.',
      },
      {
        id: 'priv-faq-3',
        question: 'L’application continue-t-elle à fonctionner sans Internet ?',
        answer:
          'Oui. Les listes et scans de présence QR fonctionnent hors ligne grâce à la file d’attente locale, qui se synchronise automatiquement dès que la connexion Internet revient.',
      },
      {
        id: 'priv-faq-4',
        question: 'Pourquoi un document RNC ou CIN/NIF peut-il être demandé ?',
        answer:
          'Ces pièces ne sont demandées que de façon ciblée : le RNC pour attribuer le badge officiel « Église Vérifiée », et la CIN/NIF uniquement si l’administration locale l’exige pour une vérification officielle.',
      },
      {
        id: 'priv-faq-5',
        question: 'Comment demander la suppression définitive d’un compte ou d’une église ?',
        answer:
          'Contactez l’administrateur de votre église ou envoyez directement votre demande DSAR à charlesjj3186@gmail.com pour traitement sous 24 à 48 heures ouvrables.',
      },
    ],
    supportTitle: 'Centre de Support Légal & Contrôle des Données',
    supportSubtitle:
      'Notre équipe traite les demandes de confidentialité, d’accès aux données (DSAR) et de vérification d’église dans des délais courts.',
    supportCards: [
      {
        tag: 'Support Général',
        title: 'Assistance Légale & Confidentialité',
        description:
          'Questions sur la protection des registres de membres, le mode hors ligne et la sécurité de votre espace.',
      },
      {
        tag: 'DSAR',
        title: 'Accès ou Suppression des Données',
        description:
          'Exercez vos droits de consultation, rectification, exportation ou suppression complète de votre compte.',
      },
      {
        tag: 'Vérification',
        title: 'Vérification d’Église (RNC) & Licence',
        description:
          'Validation des documents légaux RNC pour le badge officiel et activation de licence sans publicité.',
      },
    ],
    slaLabel: 'Délai de Réponse (SLA)',
    slaValue: '24 à 48 heures ouvrables',
    responsibleLabel: 'Responsable Plateforme',
    responsibleName: 'Jackson Charles',
  },
  en: {
    referenceId: 'OCP-PRIV-2026.11',
    docLabel: 'Privacy Policy',
    title: 'OmniChurch Pro Privacy Policy',
    effectiveDate: 'November 17, 2026',
    jurisdiction: 'Haiti & International Compliance',
    preamble:
      'This Privacy Policy transparently explains how OmniChurch Pro collects, uses, isolates, secures, and retains information belonging to churches, pastors, administrators, and members across Web, PWA, Android, and Windows Desktop (v1.1.x+), as well as our official portal https://omnichurch.download.',
    summaryTitle: '60-Second Executive Summary',
    summaryPoints: [
      'OmniChurch Pro NEVER sells, rents, or commercializes church or member personal data to any third party.',
      'Every church operates inside a strictly isolated tenant workspace (churchId) — congregation data is never shared across churches.',
      'Biometric unlock data (WebAuthn, Fingerprint, Face ID) stays inside your device hardware security chip and never touches our servers.',
      'You retain full rights to view, correct, export, or request permanent deletion of your account and member data (DSAR).',
    ],
    articles: [
      {
        id: 'article-1',
        number: 1,
        title: 'Information We Collect',
        paragraphs: [
          'We collect only the information strictly necessary to power church administration, QR verification, and secure synchronization:',
        ],
        bullets: [
          'Member data: Full name, Member ID (Matricule), phone number, email address, birth date, baptism date, department/ministry role, optional profile photo, and optional government ID (CIN/NIF) strictly when submitted for official verification.',
          'Church & Admin data: Church name, short code, physical address, responsible pastor name, legal RNC document for verification, authorized digital signature, and Google/Firebase admin authentication email.',
          'Activity & Attendance data: Service schedules, QR check-in attendance records, cross-church visitor check-ins, announcements, comments, and reactions.',
          'Technical & Security data: Offline sync queue state, security audit logs, and local device tokens for biometric unlock.',
        ],
      },
      {
        id: 'article-2',
        number: 2,
        title: 'How We Use Information',
        paragraphs: [
          'Collected information is used solely to deliver official OmniChurch Pro capabilities:',
        ],
        bullets: [
          'Real-time member directory, digital and printable QR ID cards, and worship service attendance tracking.',
          'Secure role-based authentication for system admins, church admins, reception staff, and members.',
          'Official QR verification portal checks confirming badge or church authenticity.',
          'Offline-to-cloud synchronization across mobile phones, tablets, and desktop PCs.',
          'Fraud and abuse prevention, protecting platform integrity and church records.',
        ],
      },
      {
        id: 'article-3',
        number: 3,
        title: 'Zero Data Selling & Multi-Tenant Isolation',
        paragraphs: [
          'OmniChurch Pro NEVER sells, rents, or commercializes church or member personal data to third parties.',
          'Every church operates in a strictly isolated tenant workspace identified by churchId. Data is never shared across churches except when:',
        ],
        bullets: [
          'A member voluntarily scans their QR badge as a visitor at another partner church.',
          'An official QR badge is scanned on the public verification portal.',
        ],
      },
      {
        id: 'article-4',
        number: 4,
        title: 'Infrastructure & Third-Party Services',
        paragraphs: [
          'To deliver reliable synchronization and security, we rely on the following verified infrastructure services:',
        ],
        bullets: [
          'Google Firebase (Authentication & Cloud Firestore) operating over encrypted HTTPS/TLS.',
          'WebAuthn / Device Biometrics (Fingerprint / Face ID): Biometric data stays strictly inside the user’s device hardware security chip and is NEVER transmitted to or stored on OmniChurch Pro servers.',
          'Google AdMob: Standard ads may appear only on free-tier accounts without an active commercial license; licensed churches are 100% ad-free.',
        ],
      },
      {
        id: 'article-5',
        number: 5,
        title: 'Security & Data Retention',
        paragraphs: [
          'We enforce technical and administrative safeguards to keep church records secure:',
        ],
        bullets: [
          'End-to-end HTTPS/TLS transport encryption across all network calls.',
          'Cryptographically hashed admin passcodes and member PINs.',
          'Strict Role-Based Access Control (System Admin, Church Admin, Reception, Member).',
          'Permanent deletion propagation across local device storage and cloud storage.',
        ],
      },
      {
        id: 'article-6',
        number: 6,
        title: 'User Rights — Access, Correction & Deletion',
        paragraphs: [
          'Every member and administrator retains clear rights over their personal data:',
        ],
        bullets: [
          'Right to view profile data and attendance logs.',
          'Right to request corrections to inaccurate records.',
          'Right to request complete account and data deletion (DSAR) through your church administrator or directly via charlesjj3186@gmail.com.',
        ],
      },
      {
        id: 'article-7',
        number: 7,
        title: 'Protection of Minors',
        paragraphs: [
          'Minor data for Sunday School or youth ministry must be registered only with parental or legal guardian authorization under the direct responsibility of local church administration.',
        ],
      },
      {
        id: 'article-8',
        number: 8,
        title: 'Updates & Contact',
        paragraphs: [
          'We may update this Privacy Policy periodically as security standards and platform features evolve. All active revisions are published here with their effective date.',
          'Platform Responsible: Jackson Charles — Email: charlesjj3186@gmail.com | Official Website: https://omnichurch.download',
        ],
      },
    ],
    faqTitle: 'Frequently Asked Questions — FAQ',
    faqs: [
      {
        id: 'priv-faq-1',
        question: 'Can another church view our congregation directory, phone numbers, or photos?',
        answer:
          'No. Every church operates inside an isolated tenant workspace (churchId). No other church can browse or query your directory. Cross-church data only occurs when a member voluntarily scans their QR badge as a visitor at a partner church.',
      },
      {
        id: 'priv-faq-2',
        question: 'Where is my fingerprint or Face ID stored when using biometric unlock?',
        answer:
          'Biometric data never leaves your device. Hardware security chips (WebAuthn / Secure Enclave / Keystore) perform verification locally and never upload biometric templates to OmniChurch Pro servers.',
      },
      {
        id: 'priv-faq-3',
        question: 'Does OmniChurch Pro work if our church loses internet access?',
        answer:
          'Yes. Directories and QR attendance scans continue working offline via local persistence and sync automatically to Cloud Firestore once connectivity is restored.',
      },
      {
        id: 'priv-faq-4',
        question: 'When are RNC or CIN/NIF documents requested?',
        answer:
          'RNC documentation is requested only when a church applies for an official Verified Church badge, and CIN/NIF is strictly optional and collected only when submitted for official identity verification.',
      },
      {
        id: 'priv-faq-5',
        question: 'How do I request permanent deletion of my account or church workspace?',
        answer:
          'Contact your church administrator or email a Data Subject Access/Deletion Request (DSAR) directly to charlesjj3186@gmail.com for completion within 24 to 48 business hours.',
      },
    ],
    supportTitle: 'Legal Support & Data Compliance Center',
    supportSubtitle:
      'Our platform compliance team handles privacy inquiries, DSAR deletion requests, and official church verifications promptly.',
    supportCards: [
      {
        tag: 'General Support',
        title: 'Privacy & Compliance Assistance',
        description:
          'Questions regarding congregation privacy isolation, offline storage, or platform safeguards.',
      },
      {
        tag: 'DSAR',
        title: 'Data Access & Deletion Requests',
        description:
          'Exercise your right to inspect, rectify, export, or permanently delete personal and account data.',
      },
      {
        tag: 'Verification',
        title: 'Church RNC & Official Verification',
        description:
          'Submit or update RNC verification documents and manage ad-free commercial license activation.',
      },
    ],
    slaLabel: 'Response SLA',
    slaValue: '24 to 48 business hours',
    responsibleLabel: 'Platform Responsible',
    responsibleName: 'Jackson Charles',
  },
  es: {
    referenceId: 'OCP-PRIV-2026.11',
    docLabel: 'Documento de Privacidad',
    title: 'Política de Privacidad de OmniChurch Pro',
    effectiveDate: '17 de noviembre de 2026',
    jurisdiction: 'Haití y Cumplimiento Internacional',
    preamble:
      'Esta Política de Privacidad explica con total transparencia cómo OmniChurch Pro recopila, utiliza, aísla, protege y conserva la información de iglesias, pastores, administradores y miembros en Web, PWA, Android y Windows Desktop (v1.1.x+), así como en https://omnichurch.download.',
    summaryTitle: 'Resumen Ejecutivo en 60 Segundos',
    summaryPoints: [
      'OmniChurch Pro NUNCA vende, alquila ni comercializa datos personales de ninguna iglesia o miembro a terceros.',
      'Cada iglesia opera en un espacio estrictamente aislado por identificador (churchId); los datos nunca se comparten entre iglesias.',
      'Los datos biométricos (WebAuthn, huella digital, Face ID) permanecen en el chip seguro de su dispositivo y nunca se envían a nuestros servidores.',
      'Usted conserva pleno derecho para consultar, corregir, exportar o solicitar la eliminación definitiva de sus datos (DSAR).',
    ],
    articles: [
      {
        id: 'article-1',
        number: 1,
        title: 'Información que Recopilamos',
        paragraphs: [
          'Recopilamos únicamente la información necesaria para administrar su iglesia, verificar códigos QR y sincronizar de forma segura:',
        ],
        bullets: [
          'Datos de Miembros: nombre completo, número de matrícula (Member ID), teléfono, correo electrónico, fecha de nacimiento y bautismo, departamento o rol ministerial, foto de perfil opcional y documento nacional (CIN/NIF) únicamente cuando se envía para verificación oficial.',
          'Datos de la Iglesia y Administrador: nombre de la iglesia, código corto, dirección física, pastor responsable, documento legal RNC para verificación, firma digital autorizada y correo de autenticación Google/Firebase del administrador.',
          'Datos de Actividad y Asistencia: horarios de cultos, registros de asistencia por QR, registros de visitantes entre iglesias asociadas, anuncios, comentarios y reacciones.',
          'Datos Técnicos y de Seguridad: estado de la cola de sincronización sin conexión, registros de auditoría de seguridad y tokens locales para desbloqueo biométrico.',
        ],
      },
      {
        id: 'article-2',
        number: 2,
        title: 'Cómo Utilizamos la Información',
        paragraphs: [
          'Utilizamos los datos recopilados exclusivamente para ofrecer las funciones oficiales de OmniChurch Pro:',
        ],
        bullets: [
          'Directorio de miembros en tiempo real, credenciales QR digitales e imprimibles y seguimiento de asistencia.',
          'Autenticación segura por roles para administradores, personal de recepción y miembros.',
          'Verificación pública de credenciales QR oficiales.',
          'Sincronización sin conexión hacia la nube entre teléfonos, tabletas y PC.',
          'Prevención de fraude, suplantación y accesos no autorizados.',
        ],
      },
      {
        id: 'article-3',
        number: 3,
        title: 'Cero Venta de Datos y Aislamiento Multi-Iglesia',
        paragraphs: [
          'OmniChurch Pro NUNCA vende, alquila ni comercializa datos personales a terceros.',
          'Cada iglesia opera en un espacio estrictamente aislado mediante su churchId. Los datos no se comparten entre iglesias salvo cuando:',
        ],
        bullets: [
          'Un miembro escanea voluntariamente su tarjeta QR como visitante en otra iglesia asociada.',
          'Una credencial QR oficial se escanea en el portal público de verificación.',
        ],
      },
      {
        id: 'article-4',
        number: 4,
        title: 'Infraestructura y Servicios de Terceros',
        paragraphs: [
          'Para garantizar disponibilidad global y cifrado seguro utilizamos:',
        ],
        bullets: [
          'Google Firebase (Authentication y Cloud Firestore) bajo cifrado HTTPS/TLS.',
          'WebAuthn / Biometría del Dispositivo (Huella / Face ID): los datos biométricos permanecen exclusivamente en el chip de seguridad del dispositivo y NUNCA se transmiten ni almacenan en servidores de OmniChurch Pro.',
          'Google AdMob: puede mostrar anuncios estándar únicamente en cuentas gratuitas sin licencia comercial activa; las iglesias con licencia están 100 % libres de anuncios.',
        ],
      },
      {
        id: 'article-5',
        number: 5,
        title: 'Seguridad y Conservación de Datos',
        paragraphs: [
          'Aplicamos medidas técnicas y organizativas estrictas:',
        ],
        bullets: [
          'Cifrado HTTPS/TLS en todas las comunicaciones.',
          'Hash criptográfico para contraseñas numéricas y códigos PIN.',
          'Control estricto de acceso por roles (System Admin, Church Admin, Reception, Member).',
          'Propagación permanente de eliminaciones entre almacenamiento local y nube.',
        ],
      },
      {
        id: 'article-6',
        number: 6,
        title: 'Derechos del Usuario (Acceso, Corrección y Eliminación)',
        paragraphs: [
          'Todo miembro y administrador conserva derechos claros sobre su información personal:',
        ],
        bullets: [
          'Consultar los datos de su perfil y registros de asistencia.',
          'Solicitar correcciones de información inexacta.',
          'Solicitar la eliminación completa de su cuenta y datos (DSAR) a través de la administración de su iglesia o directamente a charlesjj3186@gmail.com.',
        ],
      },
      {
        id: 'article-7',
        number: 7,
        title: 'Protección de Menores',
        paragraphs: [
          'Los datos de menores para escuela dominical o ministerio juvenil deben registrarse únicamente con autorización de padres o tutores legales bajo responsabilidad directa de la administración de la iglesia local.',
        ],
      },
      {
        id: 'article-8',
        number: 8,
        title: 'Modificaciones y Contacto',
        paragraphs: [
          'Podemos actualizar esta Política de Privacidad periódicamente. Cualquier revisión oficial se publica aquí con su fecha de vigencia.',
          'Responsable de la Plataforma: Jackson Charles — Correo: charlesjj3186@gmail.com | Sitio Oficial: https://omnichurch.download',
        ],
      },
    ],
    faqTitle: 'Preguntas Frecuentes — FAQ',
    faqs: [
      {
        id: 'priv-faq-1',
        question: '¿Puede otra iglesia ver el directorio o los teléfonos de nuestra congregación?',
        answer:
          'No. Cada iglesia opera en un espacio aislado identificado por su churchId. Ninguna otra iglesia puede consultar sus registros salvo cuando un miembro escanea voluntariamente su código QR como visitante.',
      },
      {
        id: 'priv-faq-2',
        question: '¿Dónde se guarda mi huella digital o Face ID?',
        answer:
          'Los datos biométricos nunca salen de su dispositivo. La verificación ocurre dentro del hardware seguro local y nunca se envía a los servidores de OmniChurch Pro.',
      },
      {
        id: 'priv-faq-3',
        question: '¿Funciona OmniChurch Pro si la iglesia se queda sin Internet?',
        answer:
          'Sí. El directorio y el escaneo de asistencia QR funcionan sin conexión mediante cola local y se sincronizan automáticamente al recuperar la conexión.',
      },
      {
        id: 'priv-faq-4',
        question: '¿Cuándo se solicitan documentos RNC o CIN/NIF?',
        answer:
          'El RNC se solicita únicamente cuando la iglesia solicita la insignia oficial de Iglesia Verificada, y el CIN/NIF es opcional para verificaciones oficiales.',
      },
      {
        id: 'priv-faq-5',
        question: '¿Cómo solicito la eliminación completa de mi cuenta o datos?',
        answer:
          'Contacte al administrador de su iglesia o envíe una solicitud DSAR directamente a charlesjj3186@gmail.com para atención en 24 a 48 horas hábiles.',
      },
    ],
    supportTitle: 'Centro de Soporte Legal y Control de Datos',
    supportSubtitle:
      'Nuestro equipo atiende consultas de privacidad, solicitudes de acceso/eliminación (DSAR) y verificaciones oficiales de iglesias.',
    supportCards: [
      {
        tag: 'Soporte General',
        title: 'Asistencia Legal y Privacidad',
        description:
          'Consultas sobre aislamiento de datos entre iglesias, uso sin conexión y medidas de seguridad.',
      },
      {
        tag: 'DSAR',
        title: 'Acceso o Eliminación de Datos',
        description:
          'Ejerza su derecho a consultar, corregir, exportar o eliminar definitivamente sus registros.',
      },
      {
        tag: 'Verificación',
        title: 'Verificación RNC y Licencias',
        description:
          'Validación oficial de documentos legales RNC y activación de licencias comerciales sin anuncios.',
      },
    ],
    slaLabel: 'Compromiso de Respuesta (SLA)',
    slaValue: '24 a 48 horas hábiles',
    responsibleLabel: 'Responsable de la Plataforma',
    responsibleName: 'Jackson Charles',
  },
};

export const TERMS_CENTER_CONTENT: Record<EngineLang, LegalDocumentLocalizedContent> = {
  ht: {
    referenceId: 'OCP-TOS-2026.11',
    docLabel: 'Kondisyon Itilizasyon',
    title: 'Kondisyon Itilizasyon OmniChurch Pro',
    effectiveDate: '17 Novanm 2026',
    jurisdiction: 'Ayiti & Konfòmite Entènasyonal',
    preamble:
      'Kondisyon Itilizasyon sa yo gouvène aksè ak itilizasyon ekosistèm OmniChurch Pro a atravè Web, PWA, Android, ak Windows Desktop (v1.1.x+) pa administratè legliz yo, ajan resepsyon yo, ak manm yo, ansanm ak pòtay ofisyèl https://omnichurch.download.',
    summaryTitle: 'Rezime Egzekitif nan 60 Segonn',
    summaryPoints: [
      'Chak legliz konsève pwopriyete 100% sou done manm li yo, logo li, ak dosye kominote l yo.',
      'Administratè legliz yo responsab pou egzaktitid enfòmasyon legliz la, verifikasyon RNC la, ak jesyon aksè manm yo.',
      'Plan gratis la gen tout zouti esansyèl yo; lisans Pro komèsyal la retire tout piblisite pou legliz ki gen lisans lan.',
      'Nenpòt legliz ka ekspòte done li yo epi fèmen espas travay li nenpòt kilè san okenn penalite.',
    ],
    articles: [
      {
        id: 'article-1',
        number: 1,
        title: 'Akseptasyon Kondisyon yo',
        paragraphs: [
          'Lè w kreye yon kont, telechaje, oswa itilize OmniChurch Pro sou Web, PWA, Android, oswa Windows Desktop (v1.1.x+), ou aksepte Kondisyon Itilizasyon sa yo nan non pa w oswa nan non legliz ou reprezante a.',
        ],
      },
      {
        id: 'article-2',
        number: 2,
        title: 'Deskripsyon Sèvis la',
        paragraphs: [
          'OmniChurch Pro se yon platfòm jesyon plizyè legliz ki ofri yon seri zouti pwofesyonèl:',
        ],
        bullets: [
          'Anyè manm konplè ak kat idantifikasyon QR ofisyèl (dijital ak pou enprime).',
          'Eskanè ak swivi prezans QR an tan reyèl ak an mòd offline.',
          'Anons kominotè, rapò finansye ak estatistik, ak pòtay piblik verifikasyon badj QR.',
        ],
      },
      {
        id: 'article-3',
        number: 3,
        title: 'Kreye Kont Legliz, Verifikasyon RNC ak Responsablite Administratè',
        paragraphs: [
          'Legliz yo dwe bay enfòmasyon enskripsyon ki egzak ak otantik lè y ap ouvè espas yo sou platfòm nan.',
          'Pou jwenn badj ofisyèl « Legliz Verifye » a, legliz la dwe soumèt dokiman legal valid (tankou RNC). Administratè legliz yo aji kòm Responsab Tretman Done (Data Controllers) pou rejis manm yo ak pèmisyon aksè ekip yo.',
        ],
      },
      {
        id: 'article-4',
        number: 4,
        title: 'Kondwit Itilizatè yo ak Règ Kominote a',
        paragraphs: [
          'Pou pwoteje entegrite tout legliz ak manm yo, aksyon sa yo entèdi fòmèlman:',
        ],
        bullets: [
          'Kreye fo legliz, fo pwofil, oswa fo kat idantifikasyon QR.',
          'Tante aksede san otorizasyon nan espas yon lòt legliz oswa nan enfrastrikti sèvè a.',
          'Pibliye kontni ofansif, difamatwa, spam oswa ilegal nan anons ak kòmantè legliz yo.',
        ],
      },
      {
        id: 'article-5',
        number: 5,
        title: 'Lisans, Plan Gratis, Piblisite ak Donasyon',
        paragraphs: [
          'OmniChurch Pro disponib sou de mòd prensipal: nivo gratis la (kote piblisite estanda ka parèt) ak lisans Pro komèsyal la ki ofri yon anviwònman 100% san piblisite.',
          'Tout donasyon volontè pou sipòte yon legliz oswa platfòm lan trete deyò sistèm lan atravè chanèl peman donatè a chwazi dirèkteman (tankou PayPal, MonCash, Wise, Binance oswa Zelle).',
        ],
      },
      {
        id: 'article-6',
        number: 6,
        title: 'Pwopriyete Entelektyèl',
        paragraphs: [
          'Lojisyèl OmniChurch Pro a, kòd sous la, achitekti a, ak mak la rete pwopriyete entelektyèl eksklizif OmniChurch Pro ak Jackson Charles.',
          'Chak legliz konsève 100% pwopriyete sou done kongregasyon li, foto manm li yo, ak logo legliz la.',
        ],
      },
      {
        id: 'article-7',
        number: 7,
        title: 'Disponibilite Sèvis la, Mòd Offline ak Limit Responsablite',
        paragraphs: [
          'OmniChurch Pro entegre yon fil datant lokal (offline queue) ki pèmèt legliz yo kontinye travay san entènèt epi senkronize otomatikman ak Cloud Firestore lè koneksyon an retounen.',
          'Nou pa responsab pou pann rezo entènèt ekstèn, pann kouran, oswa movèz jesyon ak pataj kòd PIN/modpas pa administratè lokal yo.',
        ],
      },
      {
        id: 'article-8',
        number: 8,
        title: 'Rezilyasyon Kont ak Kontak Ofisyèl',
        paragraphs: [
          'Chak legliz gen libète pou ekspòte done li yo epi fèmen espas travay li nenpòt kilè. Nou gen dwa sispann kont ki vyole règleman sekirite oswa ki fè fwod.',
          'Kontak Ofisyèl : Jackson Charles — Imèl: charlesjj3186@gmail.com | Sit Ofisyèl: https://omnichurch.download',
        ],
      },
    ],
    faqTitle: 'Kesyon Yo Poze Souvan — FAQ',
    faqs: [
      {
        id: 'tos-faq-1',
        question: 'Kiyès ki mèt done manm yo ak rejis legliz nou an?',
        answer:
          'Legliz ou a rete mèt 100% sou tout done manm li yo, foto, prezans, ak logo li. OmniChurch Pro sèlman founi enfrastrikti lojisyèl la epi li pa reklame okenn pwopriyete sou rejis asanble a.',
      },
      {
        id: 'tos-faq-2',
        question: 'Ki diferans ant Plan Gratis la ak Lisans Komèsyal Pro a?',
        answer:
          'Toude plan yo gen zouti jesyon manm, kat QR, ak eskanè offline yo. Plan gratis la ka montre piblisite estanda Google AdMob, alòske lisans Pro a retire tout piblisite nèt pou legliz la.',
      },
      {
        id: 'tos-faq-3',
        question: 'Kijan legliz nou an ka jwenn badj "Legliz Verifye" a?',
        answer:
          'Administratè legliz la soumèt enfòmasyon ofisyèl legliz la ak dokiman legal RNC la pou ekip verifikasyon nou an konfime otantisite asanble a.',
      },
      {
        id: 'tos-faq-4',
        question: 'Kisa k ap pase si nou chanje administratè oswa nou vle fèmen kont legliz la?',
        answer:
          'Ou ka mete ajou pèmisyon administratè yo nan zouti jesyon an, ekspòte tout dosye w yo, epi mande fèmen espas legliz la nenpòt kilè.',
      },
      {
        id: 'tos-faq-5',
        question: 'Èske OmniChurch Pro kolekte komisyon sou donasyon yo?',
        answer:
          'Non. Donasyon volontè yo fèt atravè chanèl ekstèn donatè a chwazi dirèkteman san okenn entèmedyè sou bò platfòm nan.',
      },
    ],
    supportTitle: 'Sant Sipò Legal & Kontwòl Done',
    supportSubtitle:
      'Ekip nou an disponib pou tout kesyon legal, verifikasyon RNC legliz yo, ak jesyon lisans.',
    supportCards: [
      {
        tag: 'Sipò Jeneral',
        title: 'Kesyon sou Kondisyon Itilizasyon',
        description:
          'Klarifikasyon sou wòl administratè, kondwit kominote a, ak disponiblite offline/online.',
      },
      {
        tag: 'DSAR',
        title: 'Ekspòtasyon & Rezilyasyon Kont',
        description:
          'Asistans pou ekspòte rejis kongregasyon an oswa fèmen yon espas legliz nèt.',
      },
      {
        tag: 'RNC & Lisans',
        title: 'Verifikasyon Legliz & Lisans Pro',
        description:
          'Validasyon dokiman legal RNC pou badj ofisyèl ak jesyon lisans san piblisite.',
      },
    ],
    slaLabel: 'Angajman Repons (SLA)',
    slaValue: '24 a 48 èdtan ouvrab',
    responsibleLabel: 'Responsab Platfòm',
    responsibleName: 'Jackson Charles',
  },
  fr: {
    referenceId: 'OCP-TOS-2026.11',
    docLabel: "Conditions d'Utilisation",
    title: "Conditions d'Utilisation OmniChurch Pro",
    effectiveDate: '17 novembre 2026',
    jurisdiction: 'Haïti & Conformité Internationale',
    preamble:
      "Les présentes Conditions d'Utilisation régissent l’accès et l’usage d’OmniChurch Pro sur Web, PWA, Android et Windows Desktop (v1.1.x+) par les administrateurs d’église, agents d’accueil et membres, ainsi que sur le portail officiel https://omnichurch.download.",
    summaryTitle: 'Résumé Exécutif en 60 Secondes',
    summaryPoints: [
      'Chaque église conserve l’entière propriété (100 %) de ses listes de membres, logos et archives.',
      'Les administrateurs sont responsables de l’exactitude de l’inscription RNC et de la gestion des droits d’accès de leur assemblée.',
      'La version gratuite inclut les outils essentiels ; la licence commerciale Pro supprime 100 % de la publicité pour l’église.',
      'Chaque église peut exporter ses données et fermer son espace à tout moment.',
    ],
    articles: [
      {
        id: 'article-1',
        number: 1,
        title: 'Acceptation des Conditions',
        paragraphs: [
          "En utilisant OmniChurch Pro sur le Web, PWA, Android ou Windows Desktop (v1.1.x+), vous acceptez d'être lié par les présentes Conditions d'Utilisation, en votre nom personnel ou pour le compte de l’église que vous représentez.",
        ],
      },
      {
        id: 'article-2',
        number: 2,
        title: 'Description du Service',
        paragraphs: [
          'OmniChurch Pro est une plateforme de gestion multi-églises offrant :',
        ],
        bullets: [
          'Un répertoire complet des membres et des cartes d’identification QR officielles.',
          'Un suivi des présences par QR en temps réel et en mode hors ligne.',
          'Des annonces communautaires, rapports financiers/statistiques et un portail public de vérification de badge QR.',
        ],
      },
      {
        id: 'article-3',
        number: 3,
        title: 'Création de Compte Église, Vérification RNC et Responsabilité',
        paragraphs: [
          'Les églises doivent fournir des informations exactes lors de leur enregistrement. Le badge officiel « Église Vérifiée » requiert la soumission d’un document légal valide (tel que le RNC).',
          'Les administrateurs d’église agissent comme Responsables de Traitement (Data Controllers) pour les dossiers de leurs membres et autorisations d’accès.',
        ],
      },
      {
        id: 'article-4',
        number: 4,
        title: 'Conduite des Utilisateurs et Règles de Communauté',
        paragraphs: [
          'Il est strictement interdit :',
        ],
        bullets: [
          'De créer de fausses églises ou de fausses cartes d’identification QR.',
          'De tenter d’accéder sans autorisation aux données d’une autre assemblée ou à l’infrastructure.',
          'De publier des contenus injurieux, diffamatoires ou illégaux dans les annonces et commentaires.',
        ],
      },
      {
        id: 'article-5',
        number: 5,
        title: 'Licences, Plan Gratuit, Publicités et Dons',
        paragraphs: [
          'La plateforme propose un niveau gratuit (pouvant inclure des annonces standard) et une licence commerciale Pro entièrement sans publicité.',
          'Les dons volontaires destinés aux églises ou à la plateforme sont traités via des canaux de paiement externes choisis directement par le donateur.',
        ],
      },
      {
        id: 'article-6',
        number: 6,
        title: 'Propriété Intellectuelle',
        paragraphs: [
          'Le logiciel OmniChurch Pro, son code source, son architecture et sa marque demeurent la propriété exclusive d’OmniChurch Pro et de Jackson Charles.',
          'Chaque église demeure propriétaire à 100 % des données et logos de sa congrégation.',
        ],
      },
      {
        id: 'article-7',
        number: 7,
        title: 'Disponibilité, Mode Hors Ligne et Limitation de Responsabilité',
        paragraphs: [
          'La file de synchronisation hors ligne garantit la continuité des opérations sans Internet et synchronise automatiquement dès le retour de la connexion.',
          'OmniChurch Pro n’est pas responsable des pannes réseau externes ou d’une mauvaise gestion des identifiants par les administrateurs locaux.',
        ],
      },
      {
        id: 'article-8',
        number: 8,
        title: 'Résiliation et Contact Officiel',
        paragraphs: [
          'Les églises peuvent exporter leurs archives et fermer leur espace à tout moment.',
          'Contact Officiel : Jackson Charles — E-mail : charlesjj3186@gmail.com | Site Officiel : https://omnichurch.download',
        ],
      },
    ],
    faqTitle: 'Questions Fréquentes — FAQ',
    faqs: [
      {
        id: 'tos-faq-1',
        question: 'À qui appartiennent les registres et logos importés par notre église ?',
        answer:
          'Votre église conserve l’entière propriété de ses dossiers de membres, photos et logos.',
      },
      {
        id: 'tos-faq-2',
        question: 'Comment supprimer la publicité sur le compte de notre église ?',
        answer:
          'L’activation d’une licence commerciale Pro valide rend votre espace église 100 % sans publicité.',
      },
      {
        id: 'tos-faq-3',
        question: 'Comment obtenir le badge « Église Vérifiée » ?',
        answer:
          'Soumettez les pièces légales de l’église (RNC) via l’espace d’administration pour vérification.',
      },
      {
        id: 'tos-faq-4',
        question: 'Peut-on quitter la plateforme et emporter nos données ?',
        answer:
          'Oui. Vous pouvez exporter vos données et fermer votre espace à tout moment.',
      },
      {
        id: 'tos-faq-5',
        question: 'Les dons transitent-ils par OmniChurch Pro ?',
        answer:
          'Non, les dons volontaires sont traités directement par les canaux externes choisis par le donateur.',
      },
    ],
    supportTitle: 'Centre de Support Légal & Conformité',
    supportSubtitle:
      'Notre équipe accompagne les responsables d’églises pour toute question contractuelle ou de vérification.',
    supportCards: [
      {
        tag: 'Support Général',
        title: 'Conditions & Rôles Administrateurs',
        description:
          'Questions sur la responsabilité des administrateurs, les permissions et le mode hors ligne.',
      },
      {
        tag: 'DSAR',
        title: 'Exportation & Fermeture de Compte',
        description:
          'Accompagnement pour l’exportation complète et la clôture d’un espace église.',
      },
      {
        tag: 'RNC & Licence',
        title: 'Vérification RNC & Licence Pro',
        description:
          'Validation des documents officiels RNC et gestion des licences sans publicité.',
      },
    ],
    slaLabel: 'Délai de Réponse (SLA)',
    slaValue: '24 à 48 heures ouvrables',
    responsibleLabel: 'Responsable Plateforme',
    responsibleName: 'Jackson Charles',
  },
  en: {
    referenceId: 'OCP-TOS-2026.11',
    docLabel: 'Terms of Service',
    title: 'OmniChurch Pro Terms of Service',
    effectiveDate: 'November 17, 2026',
    jurisdiction: 'Haiti & International Compliance',
    preamble:
      'These Terms of Service govern access to and use of OmniChurch Pro across Web, PWA, Android, and Windows Desktop (v1.1.x+) by church administrators, reception staff, and members, as well as the official portal https://omnichurch.download.',
    summaryTitle: '60-Second Executive Summary',
    summaryPoints: [
      'Each church retains 100% ownership of its congregation member records, photos, and logos.',
      'Church administrators act as Data Controllers responsible for accurate registration, RNC verification, and staff permissions.',
      'Free tier provides full core management tools; an active commercial Pro license makes the church workspace 100% ad-free.',
      'Churches may export their data and close their workspace at any time.',
    ],
    articles: [
      {
        id: 'article-1',
        number: 1,
        title: 'Acceptance of Terms',
        paragraphs: [
          'By using OmniChurch Pro across Web, PWA, Android, and Windows Desktop (v1.1.x+), church administrators, reception staff, and members agree to be bound by these Terms of Service.',
        ],
      },
      {
        id: 'article-2',
        number: 2,
        title: 'Service Description',
        paragraphs: [
          'OmniChurch Pro is a multi-church management platform delivering:',
        ],
        bullets: [
          'Comprehensive member directories and official digital/printable QR identification cards.',
          'Real-time and offline QR attendance scanning with automatic synchronization.',
          'Community announcements, financial/statistical reporting, and public QR badge verification.',
        ],
      },
      {
        id: 'article-3',
        number: 3,
        title: 'Church Accounts, RNC Verification & Admin Responsibility',
        paragraphs: [
          'Churches must provide accurate registration details. Earning the official "Verified Church" badge requires valid legal documentation (such as RNC).',
          'Church administrators are the Data Controllers for their congregation’s member records and access permissions.',
        ],
      },
      {
        id: 'article-4',
        number: 4,
        title: 'Acceptable Use & Community Rules',
        paragraphs: [
          'The following activities are strictly prohibited:',
        ],
        bullets: [
          'Creating fraudulent churches or counterfeit QR identification cards.',
          'Attempting unauthorized access across church tenants or infrastructure.',
          'Posting offensive, defamatory, or unlawful content in announcements and comments.',
        ],
      },
      {
        id: 'article-5',
        number: 5,
        title: 'Licensing, Free Tier, Ads & Donations',
        paragraphs: [
          'OmniChurch Pro offers a free tier (where standard ads may appear) and a Pro commercial license (100% ad-free).',
          'Voluntary church or platform donations are processed externally through the designated payment channels chosen directly by the donor.',
        ],
      },
      {
        id: 'article-6',
        number: 6,
        title: 'Intellectual Property',
        paragraphs: [
          'OmniChurch Pro software, source code, architecture, and branding remain the exclusive intellectual property of OmniChurch Pro / Jackson Charles.',
          'Each church retains full ownership of its own congregation data, member media, and logos.',
        ],
      },
      {
        id: 'article-7',
        number: 7,
        title: 'Service Availability, Offline Mode & Limitation of Liability',
        paragraphs: [
          'Built-in offline queue persistence ensures continuous local operation with automatic cloud sync when internet returns.',
          'Standard limitation of liability applies for external network outages, power interruptions, or administrator credential misuse.',
        ],
      },
      {
        id: 'article-8',
        number: 8,
        title: 'Account Termination & Official Contact',
        paragraphs: [
          'Churches may export their data and close their workspace at any time. Accounts violating anti-fraud or security terms may be suspended.',
          'Official Contact: Jackson Charles — Email: charlesjj3186@gmail.com | Official Website: https://omnichurch.download',
        ],
      },
    ],
    faqTitle: 'Frequently Asked Questions — FAQ',
    faqs: [
      {
        id: 'tos-faq-1',
        question: 'Who owns the church records and member photos stored in OmniChurch Pro?',
        answer:
          'Each church retains 100% ownership of its congregation data and logos. OmniChurch Pro only supplies the platform software.',
      },
      {
        id: 'tos-faq-2',
        question: 'How does the Free Tier differ from the Pro Commercial License?',
        answer:
          'Both provide core management, QR cards, and offline scanning. The Pro license removes all standard advertisements for the licensed church.',
      },
      {
        id: 'tos-faq-3',
        question: 'How does our church obtain the "Verified Church" badge?',
        answer:
          'Submit valid legal documentation (such as RNC) through the verification flow for compliance review.',
      },
      {
        id: 'tos-faq-4',
        question: 'Can we export our data and close our church workspace anytime?',
        answer:
          'Yes. Churches can export records and request closure at any time with zero lock-in.',
      },
      {
        id: 'tos-faq-5',
        question: 'Does OmniChurch Pro process donations directly inside the app?',
        answer:
          'No. Voluntary donations are processed externally through the payment channel selected by the donor.',
      },
    ],
    supportTitle: 'Legal Support & Compliance Center',
    supportSubtitle:
      'Reach out for licensing questions, church RNC verification, or account closure assistance.',
    supportCards: [
      {
        tag: 'General Support',
        title: 'Terms & Administrator Guidance',
        description:
          'Questions about church roles, acceptable use policies, or offline/online behavior.',
      },
      {
        tag: 'DSAR',
        title: 'Data Export & Account Closure',
        description:
          'Support for exporting congregation archives and closing a church workspace.',
      },
      {
        tag: 'RNC & License',
        title: 'Church RNC & Commercial Pro License',
        description:
          'Verification of official RNC documents and ad-free commercial license activation.',
      },
    ],
    slaLabel: 'Response SLA',
    slaValue: '24 to 48 business hours',
    responsibleLabel: 'Platform Responsible',
    responsibleName: 'Jackson Charles',
  },
  es: {
    referenceId: 'OCP-TOS-2026.11',
    docLabel: 'Términos de Servicio',
    title: 'Términos de Servicio de OmniChurch Pro',
    effectiveDate: '17 de noviembre de 2026',
    jurisdiction: 'Haití y Cumplimiento Internacional',
    preamble:
      'Estos Términos de Servicio regulan el acceso y uso de OmniChurch Pro en Web, PWA, Android y Windows Desktop (v1.1.x+) por parte de administradores, personal de recepción y miembros, así como en https://omnichurch.download.',
    summaryTitle: 'Resumen Ejecutivo en 60 Segundos',
    summaryPoints: [
      'Cada iglesia conserva el 100 % de la propiedad sobre sus registros de miembros y logotipos.',
      'Los administradores actúan como Responsables de Datos de su congregación y permisos de acceso.',
      'El plan gratuito ofrece herramientas esenciales; la licencia comercial Pro elimina toda publicidad.',
      'Las iglesias pueden exportar sus datos y cerrar su espacio en cualquier momento.',
    ],
    articles: [
      {
        id: 'article-1',
        number: 1,
        title: 'Aceptación de los Términos',
        paragraphs: [
          'Al utilizar OmniChurch Pro en Web, PWA, Android o Windows Desktop (v1.1.x+), usted acepta cumplir estos Términos de Servicio en nombre propio o de su iglesia.',
        ],
      },
      {
        id: 'article-2',
        number: 2,
        title: 'Descripción del Servicio',
        paragraphs: [
          'OmniChurch Pro es una plataforma de gestión multi-iglesia que proporciona:',
        ],
        bullets: [
          'Directorios de miembros y tarjetas de identificación QR digitales e imprimibles.',
          'Escaneo y control de asistencia QR en tiempo real y sin conexión.',
          'Anuncios comunitarios, reportes financieros/estadísticos y verificación pública QR.',
        ],
      },
      {
        id: 'article-3',
        number: 3,
        title: 'Cuentas de Iglesia, Verificación RNC y Responsabilidad del Administrador',
        paragraphs: [
          'Las iglesias deben proporcionar datos exactos de registro. La insignia oficial de "Iglesia Verificada" requiere documentación legal válida (como RNC).',
          'Los administradores de la iglesia son los Responsables del Tratamiento de los registros y permisos de su congregación.',
        ],
      },
      {
        id: 'article-4',
        number: 4,
        title: 'Uso Aceptable y Reglas de Comunidad',
        paragraphs: [
          'Queda estrictamente prohibido:',
        ],
        bullets: [
          'Crear iglesias fraudulentas o credenciales QR falsas.',
          'Intentar accesos no autorizados entre iglesias o sobre la infraestructura.',
          'Publicar contenido ofensivo, difamatorio o ilegal en anuncios y comentarios.',
        ],
      },
      {
        id: 'article-5',
        number: 5,
        title: 'Licencias, Nivel Gratuito, Anuncios y Donaciones',
        paragraphs: [
          'Ofrecemos un nivel gratuito (con anuncios estándar) y una licencia comercial Pro 100 % sin anuncios.',
          'Las donaciones voluntarias se procesan externamente mediante los canales de pago elegidos por el donante.',
        ],
      },
      {
        id: 'article-6',
        number: 6,
        title: 'Propiedad Intelectual',
        paragraphs: [
          'El software OmniChurch Pro, código, arquitectura y marca pertenecen exclusivamente a OmniChurch Pro / Jackson Charles.',
          'Cada iglesia conserva la propiedad total de los datos y logotipos de su congregación.',
        ],
      },
      {
        id: 'article-7',
        number: 7,
        title: 'Disponibilidad, Modo Sin Conexión y Limitación de Responsabilidad',
        paragraphs: [
          'La persistencia local en cola sin conexión sincroniza automáticamente con la nube al volver Internet.',
          'Se aplica limitación estándar de responsabilidad por fallos de red externos o mal uso de credenciales locales.',
        ],
      },
      {
        id: 'article-8',
        number: 8,
        title: 'Terminación de Cuenta y Contacto Oficial',
        paragraphs: [
          'Las iglesias pueden exportar sus datos y cerrar su espacio en cualquier momento.',
          'Contacto Oficial: Jackson Charles — Correo: charlesjj3186@gmail.com | Sitio Oficial: https://omnichurch.download',
        ],
      },
    ],
    faqTitle: 'Preguntas Frecuentes — FAQ',
    faqs: [
      {
        id: 'tos-faq-1',
        question: '¿A quién pertenecen los datos de miembros y logotipos de la iglesia?',
        answer:
          'Cada iglesia conserva el 100 % de la propiedad sobre sus registros de congregación y logotipos.',
      },
      {
        id: 'tos-faq-2',
        question: '¿Cuál es la diferencia entre el plan gratuito y la licencia Pro?',
        answer:
          'Ambos incluyen gestión, tarjetas QR y modo sin conexión; la licencia Pro elimina toda publicidad.',
      },
      {
        id: 'tos-faq-3',
        question: '¿Cómo se obtiene la insignia de "Iglesia Verificada"?',
        answer:
          'Enviando la documentación legal válida de la iglesia (como el RNC) para su verificación.',
      },
      {
        id: 'tos-faq-4',
        question: '¿Podemos exportar nuestros datos y cerrar la cuenta en cualquier momento?',
        answer:
          'Sí, en cualquier momento y sin penalizaciones.',
      },
      {
        id: 'tos-faq-5',
        question: '¿Cómo se procesan las donaciones voluntarias?',
        answer:
          'Se procesan externamente a través del canal de pago seleccionado por el donante.',
      },
    ],
    supportTitle: 'Centro de Soporte Legal y Cumplimiento',
    supportSubtitle:
      'Nuestro equipo atiende consultas sobre términos, verificación RNC y licencias comerciales.',
    supportCards: [
      {
        tag: 'Soporte General',
        title: 'Términos y Roles de Administrador',
        description:
          'Consultas sobre responsabilidades de administración, uso aceptable y modo sin conexión.',
      },
      {
        tag: 'DSAR',
        title: 'Exportación y Cierre de Cuenta',
        description:
          'Asistencia para exportar archivos y cerrar el espacio de una iglesia.',
      },
      {
        tag: 'RNC y Licencia',
        title: 'Verificación RNC y Licencia Pro',
        description:
          'Validación de documentos oficiales RNC y activación sin anuncios.',
      },
    ],
    slaLabel: 'Compromiso de Respuesta (SLA)',
    slaValue: '24 a 48 horas hábiles',
    responsibleLabel: 'Responsable de la Plataforma',
    responsibleName: 'Jackson Charles',
  },
};
