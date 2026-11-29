import {
  DeveloperEngineAppUpdate,
  DeveloperEngineConfig,
  DeveloperEngineDonations,
  DeveloperEngineLegalConfig,
  EngineLang,
  LocalizedLegalDocument,
} from '../types';
import { DEFAULT_LINKS, DEV_INFO } from './defaultData';

export const SUPER_DEVELOPER_EMAIL = 'charlesjj3186@gmail.com';
export const UNIFIED_FIRESTORE_DB_ID =
  'ai-studio-applegizplatfmmu-438b9782-c8b8-4863-805f-d40924b9f1d1';
export const DEVELOPER_ENGINE_COLLECTION = 'app_config';
export const DEVELOPER_ENGINE_DOC_ID = 'developer_engine';

export const BUILTIN_PRIVACY_DOCS: Record<EngineLang, Required<LocalizedLegalDocument>> = {
  ht: {
    title: 'Politik Konfidansyalite',
    lastUpdatedDate: '17 Novanm 2026',
    content: `## 1. Enfòmasyon Nou Kolekte
- Enfòmasyon Manm: non konplè, Nimewo Idantifikasyon / Matrikil Manm, telefòn, imèl, dat nesans ak batèm, depatman oswa wòl nan legliz la, foto pwofil opsyonèl, ak pyès idantite gouvènmantal opsyonèl (CIN/NIF) sèlman lè yo soumèt li pou verifikasyon ofisyèl.
- Enfòmasyon Legliz ak Administratè: non legliz la, kòd kout (short code), adrès fizik, pastè prensipal, dokiman legal RNC pou verifikasyon, siyati dijital otorize, ak adrès imèl otantifikasyon Google/Firebase administratè a.
- Done Aktivite ak Prezans: orè sèvis adorasyon, anrejistreman prezans pa QR, anrejistreman vizitè ki soti nan lòt legliz patnè, anons, kòmantè ak reyaksyon.
- Done Teknik ak Sekirite: fil datant senkronizasyon offline, jounal sekirite, ak idantifyan deblokaj byometrik ki rete lokalman sou aparèy la.

## 2. Kijan Nou Itilize Enfòmasyon Yo
- Jere anyè manm yo, kreye kat idantifikasyon dijital ak enprime avèk kòd QR, epi swiv prezans an tan reyèl.
- Garanti otantifikasyon sekirize pa wòl, pòtay piblik verifikasyon badj QR, senkronizasyon milti-aparèy offline/online, ak prevansyon fwod oswa abi.

## 3. Baz Pataj ak Izolasyon Done Ant Legliz yo
- OmniChurch Pro pa janm vann ni lwe done pèsonèl pèsonn.
- Chak legliz gen yon espas travay izole nèt ale pa Idantifyan Legliz (Church ID), eksepte lè yon manm eskane kat QR li volontèman kòm vizitè nan yon lòt legliz patnè oswa lè yon lyen verifikasyon QR piblik ofisyèl eskane.

## 4. Founisè Enfrastrikti ak Sèvis Twazyèm Pati
- Google Firebase (Authentication ak Cloud Firestore) pou otantifikasyon ak bazdone nwaj sekirize.
- Byometrik Aparèy (WebAuthn / Anprent / Face ID) : done byometrik yo pa janm kite pyès ki nan konpitè sekirize aparèy ou a.
- Google AdMob (afiche sèlman sou legliz nan nivo gratis ki pa gen yon lisans komèsyal aktif; legliz ki gen lisans yo pa gen okenn piblisite).

## 5. Sekirite ak Konsèvasyon Done
- Chifreman HTTPS/TLS pou tout kominikasyon, hachaj kriptografik pou kòd PIN, kontwòl aksè strik pa wòl (System Admin, Church Admin, Reception, Deacon, Member), ak pwopagasyon efasman an tan reyèl.

## 6. Dwa Itilizatè yo (Aksè, Koreksyon ak Sipresyon)
- Ou gen dwa pou wè, korije, oswa mande sipresyon konplè kont ou ak done manm ou yo atravè administrasyon legliz ou a oswa ekip platfòm nan.

## 7. Pwoteksyon Minè
- Dosye minè pou aktivite legliz yo (lekòl dimanch, jenès) jere anba responsablite dirèk administrasyon legliz lokal la avèk konsantman paran oswa responsab legal la.

## 8. Chanjman nan Politik sa a ak Kontak
- Politik sa a ka mete ajou detanzantan selon evolisyon sèvis la.
- Kontak Ofisyèl: Jackson Charles — Imèl: charlesjj3186@gmail.com | Sit ofisyèl: https://omnichurch.download`,
  },
  fr: {
    title: 'Politique de Confidentialité',
    lastUpdatedDate: '17 novembre 2026',
    content: `## 1. Données Collectées
- Informations sur les membres : nom complet, numéro d'identification / matricule, téléphone, e-mail, date de naissance et de baptême, département ou rôle, photo de profil facultative, et pièce d'identité gouvernementale facultative (CIN/NIF) uniquement lorsqu'elle est soumise pour vérification officielle.
- Informations sur l'église et l'administrateur : nom de l'église, code court, adresse physique, pasteur principal, document légal de vérification RNC, signature numérique autorisée et adresse e-mail d'authentification Google/Firebase de l'administrateur.
- Données d'activité et de présence : horaires des cultes, pointages de présence par QR code, enregistrements de visiteurs entre églises partenaires, annonces, commentaires et réactions.
- Données techniques et de sécurité : file d'attente de synchronisation hors ligne, journaux de sécurité et identifiants locaux de déverrouillage biométrique sur l'appareil.

## 2. Utilisation des Données
- Gérer le répertoire des membres, générer des cartes d'identité QR numériques et imprimables, assurer le suivi des présences en temps réel, sécuriser l'authentification par rôle, opérer le portail public de vérification de badge QR, synchroniser plusieurs appareils hors ligne/en ligne et prévenir la fraude ou les abus.

## 3. Partage et Isolation des Données
- OmniChurch Pro ne vend ni ne loue jamais de données personnelles.
- Chaque église dispose d'un espace strictement isolé par identifiant d'église (Church ID), sauf lorsqu'un membre scanne volontairement sa carte QR comme visiteur dans une autre église partenaire ou lorsqu'un lien officiel de vérification publique de badge QR est scanné.

## 4. Services Tiers et Infrastructure
- Google Firebase (Authentication et Cloud Firestore) pour l'authentification et la base de données sécurisée.
- Biométrie de l'appareil (WebAuthn / Empreinte digitale / Face ID) : les données biométriques ne quittent jamais le matériel sécurisé de votre appareil.
- Google AdMob (affiché uniquement pour les églises sans licence commerciale active ; les églises disposant d'une licence sont entièrement sans publicité).

## 5. Sécurité et Conservation
- Chiffrement HTTPS/TLS, hachage cryptographique des codes PIN, contrôle d'accès strict par rôle (System Admin, Church Admin, Reception, Deacon, Member) et propagation en temps réel des suppressions.

## 6. Vos Droits
- Vous disposez du droit de consulter, rectifier ou demander la suppression complète de votre compte et de vos données de membre par l'intermédiaire de l'administration de votre église ou de l'équipe de la plateforme.

## 7. Mineurs
- Les dossiers des mineurs destinés aux activités de l'église (école du dimanche, jeunesse) sont gérés sous la responsabilité de l'administration locale de l'église avec le consentement des parents ou tuteurs légaux.

## 8. Modifications et Contact
- Nous pouvons mettre à jour cette politique périodiquement pour refléter les améliorations du service.
- Contact : Jackson Charles — E-mail : charlesjj3186@gmail.com | Site officiel : https://omnichurch.download`,
  },
  en: {
    title: 'Privacy Policy',
    lastUpdatedDate: 'November 17, 2026',
    content: `## 1. Information We Collect
- Member information: full name, Member ID / Matricule, phone number, email address, birth and baptism dates, church department or role, optional profile photo, and optional government ID (CIN/NIF) strictly when submitted for official verification.
- Church & Admin information: church name, short code, physical address, lead pastor, legal RNC verification document, authorized digital signature, and admin Google/Firebase authentication email.
- Activity & Attendance data: worship service schedules, QR attendance check-ins, cross-church visitor check-ins, announcements, comments, and reactions.
- Technical & Security data: offline sync queue, security logs, and local device biometric unlock identifiers.

## 2. How We Use Information
- Maintain the congregation member directory, generate digital and printable QR ID cards, track real-time attendance, enforce secure role authentication, power the public QR badge verification portal, synchronize multi-device offline/online state, and prevent fraud or abuse.

## 3. Data Sharing & Tenant Isolation
- OmniChurch Pro never sells or rents personal data.
- Each church operates inside a strictly isolated workspace identified by Church ID, except when a member voluntarily scans their QR card as a visitor at another partner church or when an official public QR verification link is scanned.

## 4. Third-Party Infrastructure & Services
- Google Firebase (Authentication & Cloud Firestore) for identity and cloud synchronization.
- Device Biometrics (WebAuthn / Fingerprint / Face ID): biometric templates never leave your device's secure hardware.
- Google AdMob: displayed strictly on free-tier churches without an active commercial license; licensed churches are completely ad-free.

## 5. Security & Data Retention
- HTTPS/TLS transport encryption, cryptographic PIN hashing, strict role-based access control (System Admin, Church Admin, Reception, Deacon, Member), and real-time deletion propagation.

## 6. Your Rights
- You have the right to access, rectify, or request complete deletion of your account and member records through your church administration or the platform team.

## 7. Children’s Privacy
- Minor records for church activities (Sunday school, youth ministry) are managed under the responsibility of local church administration with parent or legal guardian consent.

## 8. Changes & Contact
- We may update this Privacy Policy periodically as the platform evolves.
- Contact: Jackson Charles — Email: charlesjj3186@gmail.com | Official site: https://omnichurch.download`,
  },
  es: {
    title: 'Política de Privacidad',
    lastUpdatedDate: '17 de noviembre de 2026',
    content: `## 1. Información que Recopilamos
- Información de miembros: nombre completo, número de identificación / matrícula, teléfono, correo electrónico, fecha de nacimiento y bautismo, departamento o rol, foto de perfil opcional y documento de identidad gubernamental opcional (CIN/NIF) únicamente cuando se envía para verificación oficial.
- Información de la iglesia y administrador: nombre de la iglesia, código corto, dirección física, pastor principal, documento legal de verificación RNC, firma digital autorizada y correo de autenticación Google/Firebase del administrador.
- Datos de actividad y asistencia: horarios de cultos, registros de asistencia por QR, registros de visitantes entre iglesias asociadas, anuncios, comentarios y reacciones.
- Datos técnicos y de seguridad: cola de sincronización sin conexión, registros de seguridad e identificadores locales de desbloqueo biométrico en el dispositivo.

## 2. Cómo Utilizamos la Información
- Gestionar el directorio de miembros, generar tarjetas de identificación QR digitales e imprimibles, registrar asistencia en tiempo real, garantizar autenticación segura por roles, operar el portal público de verificación de credenciales QR, sincronizar múltiples dispositivos con y sin conexión y prevenir fraudes o abusos.

## 3. Compartición y Aislamiento de Datos
- OmniChurch Pro nunca vende ni alquila datos personales.
- Cada iglesia dispone de un espacio estrictamente aislado mediante su Church ID, excepto cuando un miembro escanea voluntariamente su tarjeta QR como visitante en otra iglesia asociada o cuando se escanea un enlace oficial de verificación pública QR.

## 4. Infraestructura y Servicios de Terceros
- Google Firebase (Authentication y Cloud Firestore) para autenticación y sincronización segura en la nube.
- Biometría del dispositivo (WebAuthn / Huella digital / Face ID): los datos biométricos nunca abandonan el hardware seguro de su dispositivo.
- Google AdMob: se muestra únicamente en iglesias del nivel gratuito sin una licencia comercial activa; las iglesias con licencia están libres de anuncios.

## 5. Seguridad y Conservación de Datos
- Cifrado HTTPS/TLS, hash criptográfico de códigos PIN, control estricto de acceso por roles (System Admin, Church Admin, Reception, Deacon, Member) y propagación de eliminaciones en tiempo real.

## 6. Derechos del Usuario
- Tiene derecho a ver, corregir o solicitar la eliminación completa de su cuenta y datos de miembro a través de la administración de su iglesia o del equipo de la plataforma.

## 7. Protección de Menores
- Los registros de menores para actividades de la iglesia (escuela dominical, jóvenes) se gestionan bajo la responsabilidad de la administración local de la iglesia con el consentimiento de padres o tutores.

## 8. Modificaciones y Contacto
- Esta política puede actualizarse periódicamente conforme evolucione el servicio.
- Contacto: Jackson Charles — Correo electrónico: charlesjj3186@gmail.com | Sitio oficial: https://omnichurch.download`,
  },
};

export const BUILTIN_TERMS_DOCS: Record<EngineLang, Required<LocalizedLegalDocument>> = {
  ht: {
    title: 'Kondisyon Itilizasyon',
    lastUpdatedDate: '17 Novanm 2026',
    content: `## 1. Akseptasyon Kondisyon yo
- Lè w aksede sit entènèt, aplikasyon mobil Android, oswa aplikasyon biwo OmniChurch Pro a, ou aksepte san rezèv tout Kondisyon Itilizasyon sa yo. Si w ap aji nan non yon legliz oswa ministè, ou deklare ou gen otorizasyon legal pou angaje òganizasyon an.

## 2. Deskripsyon Sèvis la
- OmniChurch Pro se yon platfòm jesyon plizyè legliz ki ofri anyè manm, kat idantifikasyon ak kòd QR, swivi prezans offline ak online, anons kominotè, ak yon pòtay piblik verifikasyon badj manm.

## 3. Wòl, Kont ak Responsablite
- Platfòm nan defini wòl klè : Church Admin, Reception, Deacon, ak Member.
- Chak administratè ak manm responsab pou kenbe kòd PIN yo, sesyon Google yo, ak tout idantifyan aksè yo an sekirite epi konfidansyèl.

## 4. Verifikasyon Legliz (RNC) ak Lisans Komèsyal
- Legliz yo ka soumèt dokiman RNC ofisyèl yo pou resevwa badj verifikasyon ofisyèl la sou platfòm nan.
- Aktivasyon yon lisans komèsyal valid retire tout piblisite nan aplikasyon an pou legliz konsène a epi li bay aksè ak fonksyonalite pwolonje yo.

## 5. Règ Konpòtman ak Moderasyon Kontni
- Tout kominikasyon, anons, ak kòmantè nan legliz la dwe rete respèktueu e konfòm ak lwa ak etik kretyèn.
- Li entèdi pou manipile kòd QR, fè fwod prezans, oswa abize sistèm nan. Yo aplike yon règ moderasyon 3 avètisman (3-strike) sou kòmantè ki vyole règ kominote a.

## 6. Pwopriyete Entelektyèl
- Chak legliz konsève 100% pwopriyete sou rejis manm li yo, foto, ak done asanble l yo.
- OmniChurch Pro konsève tout dwa pwopriyete entelektyèl sou lojisyèl la, kòd sous la, konsepsyon an, mak la, ak enfrastrikti platfòm nan.

## 7. Disponibilite Sèvis ak Limit Responsablite
- Nou fè tout efò nou pou kenbe sèvis nwaj la disponib san entèripsyon, men nou pa garanti disponiblite absoli kont pan entènèt, antretyen, oswa ka fòs majè. OmniChurch Pro pa responsab pou pèt done ki soti nan movèz jesyon lokal oswa pan materyèl aparèy itilizatè a.

## 8. Rezilyasyon ak Kontak Ofisyèl
- Administrasyon sistèm nan gen dwa sispann oswa rezilye nenpòt kont ki vyole kondisyon sa yo oswa ki angaje nan aktivite fwodulez.
- Kontak Ofisyèl : Jackson Charles — charlesjj3186@gmail.com | https://omnichurch.download`,
  },
  fr: {
    title: 'Conditions d’Utilisation',
    lastUpdatedDate: '17 novembre 2026',
    content: `## 1. Acceptation des Conditions
- En accédant au site web, à l'application mobile Android ou à l'application de bureau OmniChurch Pro, vous acceptez d'être lié par les présentes Conditions d'Utilisation. Si vous agissez au nom d'une église, vous confirmez disposer de l'autorité requise.

## 2. Description du Service
- OmniChurch Pro propose une solution de gestion multi-églises incluant les répertoires de membres, les cartes d'identité QR, la gestion des présences hors ligne et en ligne, les annonces et un portail public de vérification des badges.

## 3. Rôles, Comptes et Responsabilités
- L'accès repose sur des rôles définis : Church Admin, Reception, Deacon et Member.
- Chaque utilisateur et administrateur est responsable de la confidentialité de son code PIN, de ses identifiants Google/Firebase et de toute activité effectuée depuis son compte.

## 4. Vérification d’Église (RNC) et Licences
- Les églises peuvent soumettre leur documentation légale RNC afin d'obtenir le badge officiel de vérification.
- L'activation d'une licence commerciale supprime l'affichage publicitaire pour l'église concernée et débloque l'environnement sans publicité.

## 5. Règles de Conduite et Modération
- Toute communication et publication doit rester respectueuse et conforme aux lois en vigueur.
- Toute falsification de scan QR ou tentative de fraude est interdite. Un mécanisme de modération en 3 avertissements (3-strike) s'applique aux commentaires abusifs.

## 6. Propriété Intellectuelle
- Chaque église conserve l'entière propriété de ses registres de membres et contenus internes.
- OmniChurch Pro conserve l'exclusivité des droits de propriété intellectuelle sur le logiciel, la marque et la plateforme.

## 7. Disponibilité et Limitation de Responsabilité
- Bien que nous assurions la meilleure continuité possible grâce au fonctionnement hors ligne et en ligne, le service est fourni tel quel sans garantie d'absence totale d'interruption ni responsabilité pour les pertes liées au matériel local.

## 8. Résiliation et Contact
- Nous nous réservons le droit de suspendre tout compte en cas de violation grave des présentes conditions.
- Contact officiel : Jackson Charles — charlesjj3186@gmail.com | https://omnichurch.download`,
  },
  en: {
    title: 'Terms of Service',
    lastUpdatedDate: 'November 17, 2026',
    content: `## 1. Acceptance of Terms
- By accessing or using the OmniChurch Pro website, Android mobile app, or desktop application, you agree to comply with and be bound by these Terms of Service. If you accept these terms on behalf of a church, you represent that you are authorized to do so.

## 2. Description of Service
- OmniChurch Pro provides multi-church management tools including member directories, digital and printable QR ID cards, offline/online attendance tracking, announcements, and a public QR badge verification portal.

## 3. Accounts, Roles & Responsibilities
- Access is structured by designated roles: Church Admin, Reception, Deacon, and Member.
- Users and church administrators are solely responsible for maintaining the confidentiality of PINs, authentication credentials, and actions performed under their accounts.

## 4. Church Verification (RNC) & Commercial Licenses
- Churches may submit RNC verification documentation to receive an official verified church badge.
- Activating a valid commercial license removes advertisements across the licensed church workspace.

## 5. Acceptable Use & Content Moderation
- Users must maintain respectful church communication at all times.
- QR check-in fraud, unauthorized scraping, or tampering with platform systems is prohibited. Community comment moderation enforces a strict 3-strike policy.

## 6. Intellectual Property
- Each church retains full ownership of its congregation records, member profiles, and uploaded assets.
- OmniChurch Pro retains all intellectual property rights to the software, architecture, trademarks, and platform code.

## 7. Service Availability & Limitation of Liability
- Services are provided on an as-available basis. While offline-first sync enhances reliability, OmniChurch Pro is not liable for indirect damages, network outages, or local device hardware failures.

## 8. Termination & Official Contact
- Accounts violating security, anti-fraud, or conduct policies may be suspended or terminated.
- Official Contact: Jackson Charles — charlesjj3186@gmail.com | https://omnichurch.download`,
  },
  es: {
    title: 'Términos de Servicio',
    lastUpdatedDate: '17 de noviembre de 2026',
    content: `## 1. Aceptación de los Términos
- Al acceder o utilizar el sitio web, la aplicación móvil Android o la aplicación de escritorio OmniChurch Pro, usted acepta quedar sujeto a estos Términos de Servicio. Si actúa en representación de una iglesia, declara contar con la autorización necesaria.

## 2. Descripción del Servicio
- OmniChurch Pro ofrece gestión multi-iglesia con directorio de miembros, tarjetas de identificación QR, asistencia con y sin conexión, anuncios y verificación pública de credenciales QR.

## 3. Cuentas, Roles y Responsabilidades
- La plataforma utiliza roles específicos: Church Admin, Reception, Deacon y Member.
- Cada administrador y miembro es responsable de proteger la confidencialidad de su código PIN y credenciales de acceso.

## 4. Verificación de Iglesia (RNC) y Licencias Comerciales
- Las iglesias pueden presentar su documento legal RNC para obtener la insignia oficial de verificación.
- La activación de una licencia comercial elimina la publicidad para la iglesia licenciada.

## 5. Reglas de Conducta y Moderación
- Todas las comunicaciones y comentarios dentro de la iglesia deben ser respetuosos.
- Se prohíbe el fraude con códigos QR o cualquier manipulación del sistema. La moderación de comentarios aplica una política de 3 avisos (3-strike).

## 6. Propiedad Intelectual
- Cada iglesia conserva la propiedad exclusiva de sus registros de miembros.
- OmniChurch Pro conserva todos los derechos de propiedad intelectual sobre el software, la marca y la plataforma.

## 7. Disponibilidad y Limitación de Responsabilidad
- El servicio se proporciona según disponibilidad y no asumimos responsabilidad por fallos físicos de dispositivos locales ni interrupciones externas de red.

## 8. Terminación y Contacto Oficial
- Podremos suspender o cancelar cuentas que incumplan estas condiciones o comprometan la seguridad del sistema.
- Contacto oficial: Jackson Charles — charlesjj3186@gmail.com | https://omnichurch.download`,
  },
};

export const DEFAULT_LEGAL_CONFIG: DeveloperEngineLegalConfig = {
  officialPrivacyUrl: 'https://omnichurch.download/privacy-policy',
  officialTermsUrl: 'https://omnichurch.download/terms-of-service',
  useExternalLinksOnClick: false,
  customPrivacy: {},
  customTerms: {},
  lastLegalUpdatedAt: '2026-11-17T00:00:00.000Z',
};

export const DEFAULT_APP_UPDATE: DeveloperEngineAppUpdate = {
  enabled: true,
  latestVersion: '1.1.0',
  currentVersion: '1.1.0',
  minRequiredVersion: '1.0.0',
  downloadUrl: 'https://omnichurch.download',
  androidDownloadUrl: DEFAULT_LINKS.android,
  pcDownloadUrl: DEFAULT_LINKS.pc,
  pc32DownloadUrl: DEFAULT_LINKS.pc32 || DEFAULT_LINKS.pc,
  macDownloadUrl: DEFAULT_LINKS.mac || '',
  channel: 'stable',
  isMandatory: false,
  releaseDate: '2026-11-26',
  targetPlatform: 'all',
  highlights: {
    ht: [
      'Kat Manm Vityèl 3D avèk kòd QR ak eskanè prezans rapid offline',
      'Senkronizasyon an tan reyèl avèk pòtay ofisyèl omnichurch.download',
      'Amelyorasyon estabilite sou Android APK ak Windows 64-bit / 32-bit',
    ],
    fr: [
      'Cartes de Membres Numériques 3D avec QR Code et scan de présence hors ligne',
      'Synchronisation en temps réel avec le portail officiel omnichurch.download',
      'Stabilité renforcée sur Android APK et Windows 64-bit / 32-bit',
    ],
    en: [
      '3D Digital Membership Cards with QR Code and instant offline attendance scan',
      'Real-time synchronization with the official omnichurch.download portal',
      'Improved stability on Android APK and Windows 64-bit / 32-bit installers',
    ],
    es: [
      'Credenciales Digitales 3D con Código QR y escáner de asistencia sin conexión',
      'Sincronización en tiempo real con el portal oficial omnichurch.download',
      'Mayor estabilidad en Android APK e instaladores Windows 64-bit / 32-bit',
    ],
  },
  importantNotice: {
    ht: 'Vèsyon 1.1.0 sa a gratis pou tout legliz epi li konpatib ak tout baz done vèsyon anvan yo.',
    fr: 'Cette version 1.1.0 est gratuite pour toutes les églises et compatible avec vos données existantes.',
    en: 'Version 1.1.0 is free for all churches and fully compatible with existing local databases.',
    es: 'La versión 1.1.0 es gratuita para todas las iglesias y compatible con bases de datos anteriores.',
  },
};

export const DEFAULT_DONATIONS: DeveloperEngineDonations = {
  enabled: true,
  enableShakeAnimation: true,
  shakeIntervalSeconds: 8,
  developerName: 'Jackson Charles',
  developerEmail: DEV_INFO.email,
  developerPhone: DEV_INFO.whatsapp,
  localizedCopy: {
    ht: {
      screenTitle: 'Soutni Pwojè OmniChurch Pro',
      screenSubtitle: 'Ede nou kenbe OmniChurch 100% gratis pou tout legliz ak ministè atravè lemond.',
      developerRole: 'Kreyatè & Devlopè Prensipal — ZOUTIW',
      developerBio: 'Nou konstwi zouti dijital pwofesyonèl pou ede legliz yo jere manm yo ak sekirite, modènite, ak efikasite.',
      customNote: 'Chak kontribisyon sèvi pou finanse sèvè nwaj, mizajou Android/PC, ak nouvo fonksyonalite gratis pou legliz yo.',
    },
    fr: {
      screenTitle: 'Soutenir le Projet OmniChurch Pro',
      screenSubtitle: 'Aidez-nous à maintenir OmniChurch 100% gratuit pour toutes les églises et ministères.',
      developerRole: 'Créateur & Développeur Principal — ZOUTIW',
      developerBio: 'Nous concevons des solutions numériques professionnelles pour moderniser la gestion des églises en toute sécurité.',
      customNote: 'Chaque don contribue à l’hébergement cloud, aux mises à jour Android/PC et au développement continu.',
    },
    en: {
      screenTitle: 'Support the OmniChurch Pro Project',
      screenSubtitle: 'Help us keep OmniChurch 100% free for churches, ministries, and communities worldwide.',
      developerRole: 'Founder & Lead Engineer — ZOUTIW',
      developerBio: 'Building resilient, privacy-first church management software for Android, Windows, and Web.',
      customNote: 'Every contribution directly supports cloud infrastructure, mobile/desktop releases, and ongoing church features.',
    },
    es: {
      screenTitle: 'Apoyar el Proyecto OmniChurch Pro',
      screenSubtitle: 'Ayúdanos a mantener OmniChurch 100% gratuito para todas las iglesias y ministerios.',
      developerRole: 'Fundador e Ingeniero Principal — ZOUTIW',
      developerBio: 'Creamos herramientas digitales seguras y modernas para fortalecer la gestión de las iglesias.',
      customNote: 'Cada aporte financia la infraestructura en la nube y nuevas actualizaciones gratuitas para Android y PC.',
    },
  },
  paypalEnabled: true,
  paypalEmail: DEV_INFO.email,
  paypalMeUrl: 'https://paypal.me/omnichurch',
  binanceEnabled: true,
  binancePayId: '',
  binanceUsdtAddress: '',
  binanceNetwork: 'TRC20 / BEP20',
  wiseEnabled: false,
  wiseEmail: DEV_INFO.email,
  wiseTag: '',
  wiseIban: '',
  moncashEnabled: true,
  moncashNumber: '+509',
  moncashName: 'Jackson Charles',
  zelleEnabled: false,
  zelleInfo: '',
};

export const DEFAULT_DEVELOPER_ENGINE_CONFIG: DeveloperEngineConfig = {
  legalConfig: DEFAULT_LEGAL_CONFIG,
  appUpdate: DEFAULT_APP_UPDATE,
  appUpdates: DEFAULT_APP_UPDATE,
  donations: DEFAULT_DONATIONS,
  maintenanceMode: false,
  maintenanceMessage: '',
  sponsors: [],
  showSponsorsInFooter: true,
};

/**
 * Safely merges partial Cloud Firestore `app_config/developer_engine` snapshots with defaults,
 * keeping `appUpdate` and `appUpdates` synchronized.
 */
export function mergeDeveloperEngineConfig(raw: Record<string, any> | undefined | null): DeveloperEngineConfig {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_DEVELOPER_ENGINE_CONFIG;
  }

  const rawLegalPrimary = (raw.legal && typeof raw.legal === 'object' ? raw.legal : null) || {};
  const rawLegalSecondary = (raw.legalConfig && typeof raw.legalConfig === 'object' ? raw.legalConfig : null) || {};
  const mergeLocalizedMap = (
    primaryMap?: Record<string, any>,
    secondaryMap?: Record<string, any>
  ) => {
    const langs: EngineLang[] = ['ht', 'fr', 'en', 'es'];
    const result: Partial<Record<EngineLang, LocalizedLegalDocument>> = {};
    for (const l of langs) {
      const p = primaryMap?.[l] || {};
      const s = secondaryMap?.[l] || {};
      const mergedEntry: LocalizedLegalDocument = {
        ...(typeof s === 'object' ? s : {}),
        ...(typeof p === 'object' ? p : {}),
      };
      if (
        (mergedEntry.title && mergedEntry.title.trim()) ||
        (mergedEntry.lastUpdatedDate && mergedEntry.lastUpdatedDate.trim()) ||
        (mergedEntry.content && mergedEntry.content.trim())
      ) {
        result[l] = mergedEntry;
      }
    }
    return result;
  };

  const mergedLegal: DeveloperEngineLegalConfig = {
    officialPrivacyUrl:
      rawLegalPrimary.officialPrivacyUrl ||
      rawLegalSecondary.officialPrivacyUrl ||
      DEFAULT_LEGAL_CONFIG.officialPrivacyUrl,
    officialTermsUrl:
      rawLegalPrimary.officialTermsUrl ||
      rawLegalSecondary.officialTermsUrl ||
      DEFAULT_LEGAL_CONFIG.officialTermsUrl,
    useExternalLinksOnClick:
      typeof rawLegalPrimary.useExternalLinksOnClick === 'boolean'
        ? rawLegalPrimary.useExternalLinksOnClick
        : typeof rawLegalSecondary.useExternalLinksOnClick === 'boolean'
        ? rawLegalSecondary.useExternalLinksOnClick
        : DEFAULT_LEGAL_CONFIG.useExternalLinksOnClick,
    customPrivacy: mergeLocalizedMap(rawLegalPrimary.customPrivacy, rawLegalSecondary.customPrivacy),
    customTerms: mergeLocalizedMap(rawLegalPrimary.customTerms, rawLegalSecondary.customTerms),
    lastLegalUpdatedAt:
      rawLegalPrimary.lastLegalUpdatedAt ||
      rawLegalSecondary.lastLegalUpdatedAt ||
      DEFAULT_LEGAL_CONFIG.lastLegalUpdatedAt,
  };

  const rawUpdate = raw.appUpdate || raw.appUpdates || {};
  const mergedUpdate: DeveloperEngineAppUpdate = {
    ...DEFAULT_APP_UPDATE,
    ...rawUpdate,
    highlights: {
      ht: Array.isArray(rawUpdate.highlights?.ht) ? rawUpdate.highlights.ht : DEFAULT_APP_UPDATE.highlights.ht,
      fr: Array.isArray(rawUpdate.highlights?.fr) ? rawUpdate.highlights.fr : DEFAULT_APP_UPDATE.highlights.fr,
      en: Array.isArray(rawUpdate.highlights?.en) ? rawUpdate.highlights.en : DEFAULT_APP_UPDATE.highlights.en,
      es: Array.isArray(rawUpdate.highlights?.es) ? rawUpdate.highlights.es : DEFAULT_APP_UPDATE.highlights.es,
    },
    importantNotice: {
      ht: rawUpdate.importantNotice?.ht ?? DEFAULT_APP_UPDATE.importantNotice.ht,
      fr: rawUpdate.importantNotice?.fr ?? DEFAULT_APP_UPDATE.importantNotice.fr,
      en: rawUpdate.importantNotice?.en ?? DEFAULT_APP_UPDATE.importantNotice.en,
      es: rawUpdate.importantNotice?.es ?? DEFAULT_APP_UPDATE.importantNotice.es,
    },
  };

  const rawDonations = raw.donations || {};
  const mergedDonations: DeveloperEngineDonations = {
    ...DEFAULT_DONATIONS,
    ...rawDonations,
    shakeIntervalSeconds:
      typeof rawDonations.shakeIntervalSeconds === 'number'
        ? Math.min(30, Math.max(3, rawDonations.shakeIntervalSeconds))
        : DEFAULT_DONATIONS.shakeIntervalSeconds,
    localizedCopy: {
      ht: { ...DEFAULT_DONATIONS.localizedCopy.ht, ...(rawDonations.localizedCopy?.ht || {}) },
      fr: { ...DEFAULT_DONATIONS.localizedCopy.fr, ...(rawDonations.localizedCopy?.fr || {}) },
      en: { ...DEFAULT_DONATIONS.localizedCopy.en, ...(rawDonations.localizedCopy?.en || {}) },
      es: { ...DEFAULT_DONATIONS.localizedCopy.es, ...(rawDonations.localizedCopy?.es || {}) },
    },
  };

  const sponsors = Array.isArray(raw.sponsors) ? raw.sponsors : [];

  return {
    legalConfig: mergedLegal,
    appUpdate: mergedUpdate,
    appUpdates: mergedUpdate,
    donations: mergedDonations,
    maintenanceMode: Boolean(raw.maintenanceMode),
    maintenanceMessage: typeof raw.maintenanceMessage === 'string' ? raw.maintenanceMessage : '',
    sponsors,
    showSponsorsInFooter:
      typeof raw.showSponsorsInFooter === 'boolean' ? raw.showSponsorsInFooter : true,
    updatedAt: raw.updatedAt,
    updatedBy: raw.updatedBy,
  };
}
