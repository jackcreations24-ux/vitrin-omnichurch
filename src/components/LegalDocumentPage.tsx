import React, { useEffect } from 'react';
import { DeveloperEngineLegalConfig, EngineLang } from '../types';
import {
  BUILTIN_PRIVACY_DOCS,
  BUILTIN_TERMS_DOCS,
} from '../data/developerEngineDefaults';
import { useI18n } from '../i18n/I18nContext';
import { SupportedLang } from '../i18n/translations';

export type LegalDocType = 'privacy' | 'terms';

/**
 * Safely renders inline bold (**text**) and plain URLs on white paper without raw HTML injection.
 */
function renderInlineSegments(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-bold text-black">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code key={idx} className="font-mono text-[0.92em] text-black">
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
          className="underline text-black hover:text-gray-700 break-all"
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
 * Parses structured plain/markdown-like legal text into plain black-on-white headings, paragraphs, and bullet lists.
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
        className="list-disc pl-6 space-y-2 text-sm sm:text-[15px] leading-relaxed text-black my-3"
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

    if (/^[-*•]\s+/.test(line)) {
      currentBullets.push(line.replace(/^[-*•]\s+/, ''));
      continue;
    }

    flushBullets();

    if (line.startsWith('### ')) {
      blocks.push(
        <h3
          key={`h3-${keyCounter++}`}
          className="text-base font-bold text-black pt-4 pb-1"
        >
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith('## ') || line.startsWith('# ')) {
      const headingText = line.replace(/^#{1,2}\s+/, '');
      blocks.push(
        <h2
          key={`h2-${keyCounter++}`}
          className="text-lg font-bold text-black pt-6 pb-1"
        >
          {headingText}
        </h2>
      );
    } else if (/^\d+\.\s+[A-ZÀ-Ÿ]/.test(line) && line.length < 120) {
      blocks.push(
        <h2
          key={`hn-${keyCounter++}`}
          className="text-lg font-bold text-black pt-6 pb-1"
        >
          {line}
        </h2>
      );
    } else {
      blocks.push(
        <p
          key={`p-${keyCounter++}`}
          className="text-sm sm:text-[15px] leading-relaxed text-black my-2.5"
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

const LANGUAGE_CODES: SupportedLang[] = ['ht', 'fr', 'en', 'es'];

export const LegalDocumentPage: React.FC<LegalDocumentPageProps> = ({
  docType,
  legalConfig,
  onNavigateDoc,
}) => {
  const { lang, setLang } = useI18n();

  const activeLang: EngineLang = (['ht', 'fr', 'en', 'es'].includes(lang)
    ? lang
    : 'ht') as EngineLang;

  // Enforce plain white (#ffffff) & black (#000000) document surface immediately
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.style.backgroundColor = '#ffffff';
    document.documentElement.style.color = '#000000';
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.color = '#000000';
    document.body.className = 'bg-white text-black font-sans antialiased';
  }, []);

  // Lock browser Back navigation (popstate): attempt window.close() or remain locked on legal route
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const currentLegalPath =
      docType === 'privacy' ? '/privacy-policy' : '/terms-of-service';

    try {
      window.history.replaceState({ legalGuard: true }, '', currentLegalPath);
      window.history.pushState({ legalSentinel: true }, '', currentLegalPath);
    } catch {
      // ignore restricted history environments
    }

    const handlePopState = () => {
      try {
        window.close();
      } catch {
        // ignore if blocked by browser
      }
      try {
        window.history.pushState({ legalSentinel: true }, '', currentLegalPath);
      } catch {
        // ignore
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [docType]);

  const builtIn =
    docType === 'privacy'
      ? BUILTIN_PRIVACY_DOCS[activeLang]
      : BUILTIN_TERMS_DOCS[activeLang];

  const custom =
    docType === 'privacy'
      ? legalConfig.customPrivacy?.[activeLang]
      : legalConfig.customTerms?.[activeLang];

  const hasCustomContent = Boolean(custom?.content && custom.content.trim().length > 0);
  const resolvedTitle =
    hasCustomContent && custom?.title && custom.title.trim().length > 0
      ? custom.title.trim()
      : builtIn.title;
  const resolvedDate =
    hasCustomContent && custom?.lastUpdatedDate && custom.lastUpdatedDate.trim().length > 0
      ? custom.lastUpdatedDate.trim()
      : builtIn.lastUpdatedDate;
  const resolvedContent = hasCustomContent
    ? custom!.content!.trim()
    : builtIn.content;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = `${resolvedTitle} — OmniChurch Pro`;
    }
  }, [resolvedTitle]);

  const uiText = {
    ht: {
      lastUpdatedPrefix: 'Dènye mizajou :',
      scopeNote:
        'Aplikab pou sit entènèt, aplikasyon mobil Android ak aplikasyon biwo OmniChurch Pro.',
      switchToOther:
        docType === 'privacy'
          ? 'Li Kondisyon Itilizasyon yo'
          : 'Li Politik Konfidansyalite a',
      print: 'Enprime',
    },
    fr: {
      lastUpdatedPrefix: 'Dernière mise à jour :',
      scopeNote:
        "Applicable au site web, à l'application mobile Android et à l'application de bureau OmniChurch Pro.",
      switchToOther:
        docType === 'privacy'
          ? "Lire les Conditions d'Utilisation"
          : 'Lire la Politique de Confidentialité',
      print: 'Imprimer',
    },
    en: {
      lastUpdatedPrefix: 'Last updated:',
      scopeNote:
        'Applicable to the OmniChurch Pro website, Android mobile app, and desktop application.',
      switchToOther:
        docType === 'privacy' ? 'Read Terms of Service' : 'Read Privacy Policy',
      print: 'Print',
    },
    es: {
      lastUpdatedPrefix: 'Última actualización:',
      scopeNote:
        'Aplicable al sitio web, la aplicación móvil Android y la aplicación de escritorio OmniChurch Pro.',
      switchToOther:
        docType === 'privacy'
          ? 'Leer Términos de Servicio'
          : 'Leer Política de Privacidad',
      print: 'Imprimir',
    },
  }[activeLang];

  const otherDocType: LegalDocType = docType === 'privacy' ? 'terms' : 'privacy';

  return (
    <div className="min-h-screen w-full bg-white text-black font-sans antialiased selection:bg-gray-200 selection:text-black">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        {/* Top Utility Bar */}
        <div className="flex flex-wrap items-center justify-end gap-3 pb-5 border-b border-gray-300 text-xs print:hidden">
          {/* 4-Language Inline Switcher: HT / FR / EN / ES */}
          <div className="flex items-center gap-1.5" role="group" aria-label="Language">
            {LANGUAGE_CODES.map((code, index) => {
              const isActive = activeLang === code;
              return (
                <React.Fragment key={code}>
                  {index > 0 && <span className="text-gray-400 select-none">/</span>}
                  <button
                    type="button"
                    onClick={() => setLang(code)}
                    className={`cursor-pointer transition-colors ${
                      isActive
                        ? 'font-bold underline text-black'
                        : 'font-normal text-gray-600 hover:text-black'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <span className="text-gray-300 select-none">|</span>

          {/* Cross-link to the other legal document via replaceState */}
          <button
            type="button"
            onClick={() => onNavigateDoc(otherDocType)}
            className="text-black underline hover:text-gray-700 font-medium cursor-pointer"
          >
            {uiText.switchToOther}
          </button>

          <span className="text-gray-300 select-none">|</span>

          {/* Print Button */}
          <button
            type="button"
            onClick={() => window.print()}
            className="text-black underline hover:text-gray-700 font-medium cursor-pointer"
          >
            {uiText.print}
          </button>
        </div>

        {/* Document Header */}
        <header className="pt-8 pb-6 border-b border-gray-300 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-700">
            OmniChurch Pro
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-black">
            {resolvedTitle}
          </h1>
          <p className="text-xs sm:text-sm text-gray-700">
            {uiText.lastUpdatedPrefix} {resolvedDate}
          </p>
          <p className="text-xs sm:text-sm text-gray-700">
            {uiText.scopeNote}
          </p>
        </header>

        {/* Plain Black-on-White Legal Document Body */}
        <main className="pt-4 pb-10">
          <StructuredLegalContent content={resolvedContent} />
        </main>
      </div>
    </div>
  );
};
