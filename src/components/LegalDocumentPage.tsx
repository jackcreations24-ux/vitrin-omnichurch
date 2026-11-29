import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Cookie,
  FileText,
  Globe,
  Lock,
  Mail,
  Scale,
  Shield,
  ShieldCheck,
  X,
} from 'lucide-react';
import { DeveloperEngineLegalConfig, EngineLang } from '../types';
import {
  BUILTIN_PRIVACY_DOCS,
  BUILTIN_TERMS_DOCS,
} from '../data/developerEngineDefaults';
import { useI18n } from '../i18n/I18nContext';
import { SupportedLang } from '../i18n/translations';
import { DEV_INFO } from '../data/defaultData';

export type LegalDocType = 'privacy' | 'terms' | 'cookies' | 'security';

const BUILTIN_COOKIES_DOCS: Record<
  EngineLang,
  { title: string; lastUpdatedDate: string; content: string }
> = {
  ht: {
    title: 'Politik sou Bonbon (Cookies) & Piblisite Google AdSense',
    lastUpdatedDate: '2026-09-01',
    content: `## 1. Ki sa ki Bonbon (Cookies)?
Bonbon se ti fichye tèks ke sit wèb mete sou aparèy ou pou kenbe preferans ou (tankou lang ou chwazi: Kreyòl, Franse, Angle oswa Panyòl) ak pou asire bon fonksyònman sekirite sit la.

## 2. Deklarasyon Ofisyèl Google AdSense
- Founisè tyèspati, tankou Google, itilize bonbon pou difize anons ki baze sou vizit anvan yon itilizatè sou sit wèb nou an oswa sou lòt sit sou Entènèt.
- Itilizasyon bonbon piblisite pa Google pèmèt li menm ak patnè li yo difize anons bay vizitè nou yo selon vizit yo sou sit nou an ak lòt sit sou Entènèt.
- Itilizatè yo ka dezaktive piblisite pèsonalize a nenpòt kilè lè yo vizite Paramèt Anons Google: https://www.google.com/settings/ads

## 3. Kontwòl Itilizatè (Opt-Out)
Ou gen kontwòl total sou preferans bonbon ou yo. Ou ka jere oswa efase bonbon dirèkteman nan paramèt navigatè ou oswa vizite https://www.aboutads.info/choices/ pou dezaktive piblisite ki baze sou enterè.

## 4. Konfidansyalite Done Legliz yo
OmniChurch Pro pa janm pataje lis manm, kat QR, kontribisyon oswa dosye prive legliz ou ak okenn sèvis piblisite oswa bonbon tyèspati.`,
  },
  fr: {
    title: 'Politique de Cookies & Transparence Google AdSense',
    lastUpdatedDate: '2026-09-01',
    content: `## 1. Qu'est-ce qu'un Cookie ?
Les cookies sont de petits fichiers texte enregistrés dans votre navigateur afin de mémoriser vos préférences (comme la langue sélectionnée : Créole, Français, Anglais ou Espagnol) et d'assurer le bon fonctionnement du site.

## 2. Déclaration Officielle Google AdSense
- Les fournisseurs tiers, y compris Google, utilisent des cookies pour diffuser des annonces en fonction des visites antérieures des utilisateurs sur ce site Web ou sur d'autres sites.
- L'utilisation des cookies publicitaires par Google permet à Google et à ses partenaires de diffuser des annonces adaptées aux utilisateurs.
- Les utilisateurs peuvent désactiver la publicité personnalisée à tout moment via les Paramètres des annonces Google : https://www.google.com/settings/ads

## 3. Gestion & Désactivation (Opt-Out)
Vous pouvez désactiver ou supprimer les cookies à tout moment depuis les paramètres de votre navigateur ou via https://www.aboutads.info/choices/.

## 4. Protection des Données d'Église
OmniChurch Pro ne partage aucune donnée de membres, cartes QR, dons ou registres internes avec les régies publicitaires.`,
  },
  en: {
    title: 'Cookies Policy & Google AdSense Transparency',
    lastUpdatedDate: '2026-09-01',
    content: `## 1. What Are Cookies?
Cookies are small text files stored by your browser to remember your preferences (such as your chosen language: Haitian Creole, French, English, or Spanish) and maintain reliable portal operation.

## 2. Mandatory Google AdSense Disclosures
- Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites.
- Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.
- Users may opt out of personalized advertising by visiting Google Ads Settings: https://www.google.com/settings/ads

## 3. User Control & Opt-Out
You maintain full control over cookie settings. You may clear or block cookies in your browser preferences or visit https://www.aboutads.info/choices/ to opt out of interest-based ads.

## 4. Strict Isolation of Church Records
OmniChurch Pro never exposes member rosters, QR credentials, financial logs, or church records to third-party advertising networks.`,
  },
  es: {
    title: 'Política de Cookies y Transparencia de Google AdSense',
    lastUpdatedDate: '2026-09-01',
    content: `## 1. ¿Qué son las Cookies?
Las cookies son pequeños archivos de texto guardados por su navegador para recordar sus preferencias (como el idioma seleccionado) y garantizar el correcto funcionamiento del sitio.

## 2. Declaración Oficial de Google AdSense
- Proveedores terceros, incluido Google, utilizan cookies para mostrar anuncios según visitas anteriores del usuario a este sitio web u otros sitios.
- El uso de cookies publicitarias permite a Google y sus socios mostrar anuncios basados en visitas anteriores.
- Los usuarios pueden desactivar la publicidad personalizada en Configuración de Anuncios de Google: https://www.google.com/settings/ads

## 3. Control del Usuario
Puede gestionar o bloquear las cookies en la configuración de su navegador o visitar https://www.aboutads.info/choices/.

## 4. Privacidad de los Datos de la Iglesia
OmniChurch Pro nunca comparte listas de miembros, credenciales QR ni registros eclesiásticos con redes publicitarias.`,
  },
};

const BUILTIN_SECURITY_DOCS: Record<
  EngineLang,
  { title: string; lastUpdatedDate: string; content: string }
> = {
  ht: {
    title: 'Transparans & Achitekti Sekirite Done OmniChurch Pro',
    lastUpdatedDate: '2026-09-01',
    content: `## 1. Achitekti Offline-First & Baz Done Lokal
OmniChurch Pro fèt pou pwoteje vi prive manm legliz ou yo an premye. Tout done sansib (non manm, foto, prezans, kat QR dijital) rete estoke lokalman sou aparèy la (PC oswa telefòn Android).

## 2. Kat Dijital QR Chifre
Kòd QR sou kat manm yo verifye prezans an mwens ke 1 segonn san bezwen koneksyon entènèt, sa ki anpeche ekspozisyon done manm yo sou rezo piblik.

## 3. Senkronizasyon Nwaj Chifre (Si Admin Aktive l)
Sèl done sistèm ki konekte ak sèvè Cloud Firestore se paramèt piblik aplikasyon an (mizajou vèsyon, dokiman legal ofisyèl, mesaj antretyen) ak aksè administratè verifye atravè Google Identity.

## 4. Konfòmite Entènasyonal (GDPR & CCPA)
Nou respekte pi wo estanda pwoteksyon done pèsonèl yo (RGPD/GDPR ak CCPA). Chak legliz kenbe kontwòl total ak pwopriyete 100% sou baz done pa li.`,
  },
  fr: {
    title: 'Transparence & Architecture de Sécurité OmniChurch Pro',
    lastUpdatedDate: '2026-09-01',
    content: `## 1. Architecture Offline-First & Base de Données Locale
OmniChurch Pro est conçu pour protéger en priorité la confidentialité des membres de votre église. Les registres sensibles (membres, photos, présences, cartes QR) restent stockés localement sur votre appareil.

## 2. Cartes Numériques QR Chiffrées
Les codes QR des cartes de membres permettent de vérifier la présence en moins d'une seconde hors ligne, sans exposer les informations personnelles sur Internet.

## 3. Synchronisation Cloud Sécurisée
Les échanges avec Cloud Firestore concernent uniquement la configuration système autorisée (versions, textes légaux, maintenance) et l'authentification sécurisée via Google Identity.

## 4. Conformité Internationale (RGPD & CCPA)
OmniChurch Pro respecte les principes fondamentaux de protection des données (RGPD et CCPA), garantissant à chaque église la propriété exclusive de ses archives.`,
  },
  en: {
    title: 'Transparency & Data Safety Architecture — OmniChurch Pro',
    lastUpdatedDate: '2026-09-01',
    content: `## 1. Offline-First & Local-First Storage
OmniChurch Pro prioritizes church member confidentiality. Sensitive roster records, photos, attendance logs, and QR credentials are stored locally on your device.

## 2. Encrypted QR Membership Badges
Member QR badges verify attendance in under 1 second completely offline, eliminating unnecessary exposure of member information across external networks.

## 3. Verified Cloud Configuration Sync
Cloud Firestore connectivity is scoped strictly to authorized application configuration (release notes, official legal policies, maintenance notices) protected by Google Identity verification.

## 4. International Privacy Standards (GDPR & CCPA)
OmniChurch Pro adheres to GDPR and CCPA transparency principles, ensuring every church maintains full ownership and control over its records.`,
  },
  es: {
    title: 'Transparencia y Arquitectura de Seguridad de Datos — OmniChurch Pro',
    lastUpdatedDate: '2026-09-01',
    content: `## 1. Arquitectura Offline-First y Base de Datos Local
OmniChurch Pro prioriza la privacidad de los miembros de su iglesia. Los registros sensibles, fotografías, asistencias y credenciales QR permanecen almacenados localmente en su dispositivo.

## 2. Tarjetas Digitales QR Cifradas
Los códigos QR verifican la asistencia en menos de 1 segundo sin conexión a Internet, protegiendo la información de los miembros.

## 3. Sincronización Segura en la Nube
La conexión con Cloud Firestore se limita a la configuración oficial del sistema (versiones, documentos legales, estado de mantenimiento) protegida mediante Google Identity.

## 4. Estándares Internacionales (GDPR y CCPA)
OmniChurch Pro respeta los principios de protección de datos GDPR y CCPA, garantizando control total a cada iglesia.`,
  },
};

/**
 * Safely renders inline bold (**text**) and URLs without raw HTML injection.
 */
function renderInlineSegments(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-bold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-white/10 text-[#35c9ff] font-mono text-[0.9em]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    if (/^https?:\/\//.test(token)) {
      return (
        <a
          key={idx}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#35c9ff] hover:underline break-all"
        >
          {token}
        </a>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

interface StructuredLegalContentProps {
  content: string;
}

/**
 * Parses structured plain/markdown-like legal text into headings, paragraphs, and bullet lists.
 */
export const StructuredLegalContent: React.FC<StructuredLegalContentProps> = ({
  content,
}) => {
  const lines = content.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let currentBullets: string[] = [];
  let keyCounter = 0;

  const flushBullets = () => {
    if (currentBullets.length === 0) return;
    blocks.push(
      <ul
        key={`ul-${keyCounter++}`}
        className="list-disc pl-6 space-y-2 text-blue-100/85 leading-relaxed my-3"
      >
        {currentBullets.map((item, idx) => (
          <li key={idx} className="pl-1">
            {renderInlineSegments(item)}
          </li>
        ))}
      </ul>
    );
    currentBullets = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushBullets();
      continue;
    }

    // Bullet item (- , * , • )
    if (/^[-*•]\s+/.test(line)) {
      currentBullets.push(line.replace(/^[-*•]\s+/, ''));
      continue;
    }

    flushBullets();

    // Markdown headings (#, ##, ###) or numbered section titles (1. Heading)
    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={`h3-${keyCounter++}`}
          className="text-base font-bold text-[#35c9ff] pt-4 pb-1"
        >
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith('## ') || line.startsWith('# ')) {
      const headingText = line.replace(/^#{1,2}\s+/, '');
      blocks.push(
        <h2
          key={`h2-${keyCounter++}`}
          className="text-lg sm:text-xl font-extrabold text-white pt-6 pb-2 border-b border-white/10 flex items-center gap-2.5"
        >
          <span className="w-2 h-2 rounded-full bg-[#35c9ff] shrink-0" />
          <span>{headingText}</span>
        </h2>
      );
    } else if (/^\d+\.\s+[A-ZÀ-Ÿ]/.test(line) && line.length < 110) {
      blocks.push(
        <h2
          key={`hn-${keyCounter++}`}
          className="text-lg sm:text-xl font-extrabold text-white pt-6 pb-2 border-b border-white/10 flex items-center gap-2.5"
        >
          <span className="w-2 h-2 rounded-full bg-[#35c9ff] shrink-0" />
          <span>{line}</span>
        </h2>
      );
    } else {
      blocks.push(
        <p
          key={`p-${keyCounter++}`}
          className="text-sm sm:text-[15px] text-blue-100/85 leading-relaxed my-2.5"
        >
          {renderInlineSegments(line)}
        </p>
      );
    }
  }

  flushBullets();

  return <div className="space-y-1">{blocks}</div>;
};

interface LegalDocumentPageProps {
  docType: LegalDocType;
  legalConfig: DeveloperEngineLegalConfig;
  onNavigateDoc: (docType: LegalDocType) => void;
}

const LANGUAGE_OPTIONS: Array<{
  code: SupportedLang;
  name: string;
  flag: string;
}> = [
  { code: 'ht', name: 'Kreyòl Ayisyen', flag: '🇭🇹' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
];

export const LegalDocumentPage: React.FC<LegalDocumentPageProps> = ({
  docType,
  legalConfig,
  onNavigateDoc,
}) => {
  const { lang, setLang } = useI18n();
  const [isClosed, setIsClosed] = useState(false);

  const activeLang: EngineLang = (['ht', 'fr', 'en', 'es'].includes(lang)
    ? lang
    : 'ht') as EngineLang;

  const handleCloseOnly = () => {
    setIsClosed(true);
    try {
      window.close();
    } catch {
      // Browser may block script-triggered close on top-level tabs; closed view stays active.
    }
  };

  // Security trap: never return to the main app when user presses Back — close instead.
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      window.history.replaceState({ legalGuard: true }, '', window.location.href);
      window.history.pushState({ legalSentinel: true }, '', window.location.href);
    } catch {
      // ignore history API errors in restricted frames
    }

    const onBackAttempt = () => {
      setIsClosed(true);
      try {
        window.close();
      } catch {
        // ignore
      }
    };

    window.addEventListener('popstate', onBackAttempt);
    return () => {
      window.removeEventListener('popstate', onBackAttempt);
    };
  }, []);

  const builtIn =
    docType === 'privacy'
      ? BUILTIN_PRIVACY_DOCS[activeLang]
      : docType === 'terms'
      ? BUILTIN_TERMS_DOCS[activeLang]
      : docType === 'cookies'
      ? BUILTIN_COOKIES_DOCS[activeLang]
      : BUILTIN_SECURITY_DOCS[activeLang];

  const custom =
    docType === 'privacy'
      ? legalConfig.customPrivacy?.[activeLang]
      : docType === 'terms'
      ? legalConfig.customTerms?.[activeLang]
      : undefined;

  const resolvedTitle =
    custom?.title && custom.title.trim().length > 0
      ? custom.title.trim()
      : builtIn.title;
  const resolvedDate =
    custom?.lastUpdatedDate && custom.lastUpdatedDate.trim().length > 0
      ? custom.lastUpdatedDate.trim()
      : legalConfig.lastLegalUpdatedAt && (docType === 'privacy' || docType === 'terms')
      ? legalConfig.lastLegalUpdatedAt.split('T')[0]
      : builtIn.lastUpdatedDate;
  const resolvedContent =
    custom?.content && custom.content.trim().length > 0
      ? custom.content.trim()
      : builtIn.content;

  const canonicalUrl =
    docType === 'privacy'
      ? legalConfig.officialPrivacyUrl || 'https://omnichurch.download/privacy-policy'
      : docType === 'terms'
      ? legalConfig.officialTermsUrl || 'https://omnichurch.download/terms-of-service'
      : docType === 'cookies'
      ? 'https://omnichurch.download/cookies-policy'
      : 'https://omnichurch.download/transparency';

  const uiText = {
    ht: {
      close: 'Fèmen',
      privacyTab: 'Politik Konfidansyalite',
      termsTab: 'Kondisyon Itilizasyon',
      cookiesTab: 'Bonbon & AdSense',
      securityTab: 'Transparans & Sekirite',
      lastUpdated: 'Dènye Mizajou',
      cloudSynced: 'Senkronize an Dirèk ak Cloud Firestore',
      officialDoc: 'Dokiman Legal Ofisyèl',
      contactTitle: 'Kesyon oswa Demann Legal?',
      contactDesc: 'Kontakte responsab konfidansyalite ak administrasyon OmniChurch Pro.',
      closedTitle: 'Paj Legal la Fèmen',
      closedDesc:
        'Pou sekirite ou, paj sa a izole epi li pa retounen nan aplikasyon an. Ou ka fèmen onglè oswa fenèt sa a.',
      closedBtn: 'Fèmen Fenèt la',
    },
    fr: {
      close: 'Fermer',
      privacyTab: 'Politique de Confidentialité',
      termsTab: "Conditions d'Utilisation",
      cookiesTab: 'Cookies & AdSense',
      securityTab: 'Transparence & Sécurité',
      lastUpdated: 'Dernière Mise à Jour',
      cloudSynced: 'Synchronisé en Direct via Cloud Firestore',
      officialDoc: 'Document Légal Officiel',
      contactTitle: 'Questions ou Demandes Légales ?',
      contactDesc: "Contactez le responsable de la conformité et de la confidentialité d'OmniChurch Pro.",
      closedTitle: 'Page Légale Fermée',
      closedDesc:
        "Pour votre sécurité, cette page est isolée et ne redirige pas vers l'application. Vous pouvez fermer cet onglet.",
      closedBtn: 'Fermer la Fenêtre',
    },
    en: {
      close: 'Close',
      privacyTab: 'Privacy Policy',
      termsTab: 'Terms of Service',
      cookiesTab: 'Cookies & AdSense',
      securityTab: 'Transparency & Safety',
      lastUpdated: 'Last Updated',
      cloudSynced: 'Live Synced with Cloud Firestore',
      officialDoc: 'Official Legal Document',
      contactTitle: 'Legal Questions or Inquiries?',
      contactDesc: 'Reach out to the OmniChurch Pro privacy and compliance officer.',
      closedTitle: 'Legal Document Closed',
      closedDesc:
        'For your security, this legal view is isolated and does not navigate back into the application. You may close this tab.',
      closedBtn: 'Close Window',
    },
    es: {
      close: 'Cerrar',
      privacyTab: 'Política de Privacidad',
      termsTab: 'Términos de Servicio',
      cookiesTab: 'Cookies y AdSense',
      securityTab: 'Transparencia y Seguridad',
      lastUpdated: 'Última Actualización',
      cloudSynced: 'Sincronizado en Vivo con Cloud Firestore',
      officialDoc: 'Documento Legal Oficial',
      contactTitle: '¿Preguntas o Consultas Legales?',
      contactDesc: 'Comuníquese con el responsable de privacidad y cumplimiento de OmniChurch Pro.',
      closedTitle: 'Documento Legal Cerrado',
      closedDesc:
        'Por su seguridad, esta vista legal está aislada y no regresa a la aplicación. Puede cerrar esta pestaña.',
      closedBtn: 'Cerrar Ventana',
    },
  }[activeLang];

  if (isClosed) {
    return (
      <div className="min-h-screen bg-[#020711] text-[#f6fbff] flex items-center justify-center p-6">
        <div className="max-w-md w-full glass rounded-[24px] border border-cyan-500/25 p-8 text-center space-y-5 shadow-[0_20px_70px_rgba(3,10,25,0.85)]">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#087cff]/15 border border-[#35c9ff]/35 flex items-center justify-center text-[#35c9ff]">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-black text-white">{uiText.closedTitle}</h1>
            <p className="text-sm text-blue-200/75 leading-relaxed">{uiText.closedDesc}</p>
          </div>
          <button
            type="button"
            onClick={handleCloseOnly}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition cursor-pointer"
          >
            <X className="w-4 h-4 text-[#35c9ff]" />
            <span>{uiText.closedBtn}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020711] text-[#f6fbff] flex flex-col">
      {/* Isolated Legal Header — No Back-to-App Button */}
      <header className="sticky top-0 z-40 glass border-b border-white/10 backdrop-blur-2xl">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleCloseOnly}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-red-500/15 border border-white/10 hover:border-red-400/40 text-xs font-bold text-blue-100 hover:text-white transition cursor-pointer"
              title={uiText.close}
            >
              <X className="w-4 h-4 text-[#35c9ff]" />
              <span className="hidden sm:inline">{uiText.close}</span>
            </button>

            <div className="flex items-center gap-2 select-none">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 via-blue-600 to-blue-700 flex items-center justify-center font-black text-white text-xs border border-white/20">
                OC
              </div>
              <span className="font-bold text-sm sm:text-base tracking-tight text-white">
                Omni<span className="text-[#35c9ff]">Church</span>
              </span>
            </div>
          </div>

          {/* Official 4-Language Switcher in Header */}
          <div className="flex items-center gap-1 bg-black/60 px-2 py-1 rounded-xl border border-white/15 text-[11px] font-bold">
            <Globe className="w-3.5 h-3.5 text-[#35c9ff] mr-1 hidden sm:block" />
            {LANGUAGE_OPTIONS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`px-2 py-1 rounded-lg transition cursor-pointer flex items-center gap-1 ${
                  activeLang === item.code
                    ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_0_12px_rgba(8,124,255,0.6)] font-extrabold'
                    : 'text-blue-200/70 hover:text-white hover:bg-white/10'
                }`}
                title={item.name}
              >
                <span>{item.flag}</span>
                <span className="hidden md:inline">{item.name}</span>
                <span className="md:hidden">{item.code.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Legal Document Body */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        {/* Legal Document Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap p-1 rounded-2xl bg-black/50 border border-white/10 gap-1">
            <button
              type="button"
              onClick={() => onNavigateDoc('privacy')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                docType === 'privacy'
                  ? 'bg-gradient-to-r from-[#087cff] to-[#35c9ff] text-white shadow-md'
                  : 'text-blue-200/70 hover:text-white'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>{uiText.privacyTab}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateDoc('terms')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                docType === 'terms'
                  ? 'bg-gradient-to-r from-[#087cff] to-[#35c9ff] text-white shadow-md'
                  : 'text-blue-200/70 hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>{uiText.termsTab}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateDoc('cookies')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                docType === 'cookies'
                  ? 'bg-gradient-to-r from-[#087cff] to-[#35c9ff] text-white shadow-md'
                  : 'text-blue-200/70 hover:text-white'
              }`}
            >
              <Cookie className="w-4 h-4" />
              <span>{uiText.cookiesTab}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateDoc('security')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                docType === 'security'
                  ? 'bg-gradient-to-r from-[#087cff] to-[#35c9ff] text-white shadow-md'
                  : 'text-blue-200/70 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{uiText.securityTab}</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>{uiText.cloudSynced}</span>
          </div>
        </div>

        {/* Legal Card */}
        <article className="glass rounded-[24px] border border-cyan-500/25 p-6 sm:p-10 shadow-[0_20px_70px_rgba(3,10,25,0.8)] space-y-6">
          <div className="border-b border-white/10 pb-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#087cff]/15 border border-[#35c9ff]/30 text-[#35c9ff] text-[11px] font-extrabold uppercase tracking-wider">
                <Scale className="w-3.5 h-3.5" />
                <span>{uiText.officialDoc}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-200/80 text-[11px] font-semibold">
                <Calendar className="w-3.5 h-3.5 text-[#35c9ff]" />
                <span>
                  {uiText.lastUpdated}: <strong className="text-white">{resolvedDate}</strong>
                </span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              {resolvedTitle}
            </h1>

            <div className="text-xs font-mono text-blue-200/50 break-all">
              {canonicalUrl}
            </div>
          </div>

          {/* Structured Content */}
          <StructuredLegalContent content={resolvedContent} />

          {/* Contact & Verification Footer */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-black/30 p-5 rounded-2xl">
            <div className="space-y-1">
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{uiText.contactTitle}</span>
              </div>
              <p className="text-xs text-blue-200/70">{uiText.contactDesc}</p>
            </div>
            <a
              href={`mailto:${DEV_INFO.email}`}
              className="px-4 py-2.5 rounded-xl bg-[#087cff]/20 hover:bg-[#087cff]/30 border border-[#35c9ff]/40 text-xs font-bold text-[#35c9ff] flex items-center gap-2 transition shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>{DEV_INFO.email}</span>
            </a>
          </div>
        </article>
      </main>
    </div>
  );
};
