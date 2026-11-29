import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Mail,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { DeveloperEngineLegalConfig, EngineLang } from '../types';
import { useI18n } from '../i18n/I18nContext';
import { SupportedLang } from '../i18n/translations';
import {
  LEGAL_HUB_UI,
  LegalArticleItem,
  PRIVACY_CENTER_CONTENT,
  TERMS_CENTER_CONTENT,
} from '../data/legalCenterData';
import { DEV_INFO } from '../data/defaultData';

export type LegalDocType = 'privacy' | 'terms';

const SERIF_FONT_STYLE: React.CSSProperties = {
  fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif',
};

const SANS_FONT_STYLE: React.CSSProperties = {
  fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

/**
 * Safely renders inline bold (**text**) and plain URLs without raw HTML injection.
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
        <code key={idx} className="font-mono text-[0.9em] text-black bg-[#f3f3f3] px-1 py-0.5">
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
          className="underline text-black hover:text-neutral-600 break-all"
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
        style={SERIF_FONT_STYLE}
        className="list-disc pl-6 space-y-2 text-[15.5px] leading-[1.75] text-black my-3"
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
          style={SANS_FONT_STYLE}
          className="text-base font-bold text-black pt-4 pb-1"
        >
          {line.slice(4)}
        </h3>
      );
    } else if (line.startsWith('## ') || line.startsWith('# ')) {
      blocks.push(
        <h2
          key={`h2-${keyCounter++}`}
          style={SANS_FONT_STYLE}
          className="text-lg font-bold text-black pt-6 pb-1"
        >
          {line.replace(/^#{1,2}\s+/, '')}
        </h2>
      );
    } else if (/^\d+\.\s+[A-ZÀ-Ÿ]/.test(line) && line.length < 120) {
      blocks.push(
        <h2
          key={`hn-${keyCounter++}`}
          style={SANS_FONT_STYLE}
          className="text-lg font-bold text-black pt-6 pb-1"
        >
          {line}
        </h2>
      );
    } else {
      blocks.push(
        <p
          key={`p-${keyCounter++}`}
          style={SERIF_FONT_STYLE}
          className="text-[15.5px] leading-[1.75] text-black my-2.5"
        >
          {renderInlineSegments(line)}
        </p>
      );
    }
  }

  flushBullets();

  return <div className="space-y-1">{blocks}</div>;
};

/**
 * Parses custom Cloud Firestore markdown-like content into numbered LegalArticleItem blocks
 * so custom overrides preserve the exact same Table of Contents anchors and search filtering.
 */
function parseCustomContentToArticles(rawContent: string): LegalArticleItem[] {
  const lines = rawContent.split(/\r?\n/);
  const articles: LegalArticleItem[] = [];
  let current: LegalArticleItem | null = null;
  let counter = 0;

  const ensureCurrent = () => {
    if (!current) {
      counter += 1;
      current = {
        id: `article-${counter}`,
        number: counter,
        title: `Seksyon ${counter}`,
        paragraphs: [],
        bullets: [],
      };
    }
    return current;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const isHeading =
      line.startsWith('## ') ||
      line.startsWith('# ') ||
      (/^\d+\.\s+[A-ZÀ-Ÿ]/.test(line) && line.length < 120);

    if (isHeading) {
      if (current) {
        articles.push(current);
      }
      counter += 1;
      const cleanTitle = line
        .replace(/^#{1,2}\s+/, '')
        .replace(/^\d+\.\s+/, '')
        .trim();
      current = {
        id: `article-${counter}`,
        number: counter,
        title: cleanTitle || `Seksyon ${counter}`,
        paragraphs: [],
        bullets: [],
      };
      continue;
    }

    const active = ensureCurrent();
    if (/^[-*•]\s+/.test(line)) {
      active.bullets = active.bullets || [];
      active.bullets.push(line.replace(/^[-*•]\s+/, '').trim());
    } else {
      active.paragraphs.push(line.replace(/^###\s+/, ''));
    }
  }

  if (current) {
    articles.push(current);
  }

  return articles;
}

interface LegalDocumentPageProps {
  docType: LegalDocType;
  legalConfig: DeveloperEngineLegalConfig;
  onNavigateDoc: (docType: LegalDocType) => void;
}

const LANGUAGE_OPTIONS: Array<{ code: SupportedLang; short: string; name: string }> = [
  { code: 'ht', short: 'HT', name: 'Kreyòl Ayisyen' },
  { code: 'fr', short: 'FR', name: 'Français' },
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'es', short: 'ES', name: 'Español' },
];

export const LegalDocumentPage: React.FC<LegalDocumentPageProps> = ({
  docType,
  legalConfig,
  onNavigateDoc,
}) => {
  const { lang, setLang } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeLang: EngineLang = (['ht', 'fr', 'en', 'es'].includes(lang)
    ? lang
    : 'ht') as EngineLang;

  const ui = LEGAL_HUB_UI[activeLang];
  const baseContent =
    docType === 'privacy'
      ? PRIVACY_CENTER_CONTENT[activeLang]
      : TERMS_CENTER_CONTENT[activeLang];

  // Check if Cloud Firestore has a non-empty custom legal override for this doc & language
  const customOverride =
    docType === 'privacy'
      ? legalConfig.customPrivacy?.[activeLang]
      : legalConfig.customTerms?.[activeLang];

  const hasCustomContent = Boolean(
    customOverride?.content && customOverride.content.trim().length > 0
  );

  const resolvedTitle =
    hasCustomContent && customOverride?.title && customOverride.title.trim().length > 0
      ? customOverride.title.trim()
      : baseContent.title;

  const resolvedEffectiveDate =
    hasCustomContent &&
    customOverride?.lastUpdatedDate &&
    customOverride.lastUpdatedDate.trim().length > 0
      ? customOverride.lastUpdatedDate.trim()
      : baseContent.effectiveDate;

  const resolvedArticles = useMemo<LegalArticleItem[]>(() => {
    if (hasCustomContent && customOverride?.content) {
      const parsed = parseCustomContentToArticles(customOverride.content);
      if (parsed.length > 0) return parsed;
    }
    return baseContent.articles;
  }, [hasCustomContent, customOverride?.content, baseContent.articles]);

  // Reset search when switching document type
  useEffect(() => {
    setSearchQuery('');
  }, [docType]);

  // Default open the first FAQ item when document or language changes
  useEffect(() => {
    const firstId = baseContent.faqs[0]?.id;
    if (firstId) {
      setOpenFaqIds({ [firstId]: true });
    }
  }, [docType, activeLang, baseContent.faqs]);

  // Force pure white (#ffffff) & black (#000000) document chrome
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.style.backgroundColor = '#ffffff';
    document.documentElement.style.color = '#000000';
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.color = '#000000';
    document.body.className = 'bg-white text-black antialiased';
    document.title = `${resolvedTitle} (${baseContent.referenceId}) — OmniChurch Pro`;
  }, [resolvedTitle, baseContent.referenceId]);

  // Lock browser Back navigation (popstate): attempt window.close() or keep locked on legal route
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const currentLegalPath =
      docType === 'privacy' ? '/privacy-policy' : '/terms-of-service';

    try {
      window.history.replaceState({ legalGuard: true }, '', currentLegalPath);
      window.history.pushState({ legalSentinel: true }, '', currentLegalPath);
    } catch {
      // ignore restricted history frames
    }

    const handlePopState = () => {
      try {
        window.close();
      } catch {
        // ignore if browser blocks script close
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

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredArticles = useMemo(() => {
    if (!normalizedQuery) return resolvedArticles;
    return resolvedArticles.filter((article) => {
      const hay = [
        article.title,
        ...article.paragraphs,
        ...(article.bullets || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [resolvedArticles, normalizedQuery]);

  const filteredFaqs = useMemo(() => {
    if (!normalizedQuery) return baseContent.faqs;
    return baseContent.faqs.filter((faq) => {
      const hay = `${faq.question} ${faq.answer}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });
  }, [baseContent.faqs, normalizedQuery]);

  const totalMatches = filteredArticles.length + filteredFaqs.length;
  const contactEmail = DEV_INFO.email || 'charlesjj3186@gmail.com';

  const handleToggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback copy unavailable
    }
  };

  return (
    <div
      style={SANS_FONT_STYLE}
      className="min-h-screen w-full bg-white text-black antialiased selection:bg-neutral-200 selection:text-black"
    >
      {/* 1. Top Sticky Enterprise Legal Hub Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-black/15 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
          {/* Left: Text-only Title + Reference ID */}
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 min-w-0">
            <span className="text-xs sm:text-sm font-bold tracking-tight text-black whitespace-nowrap">
              {ui.hubTitle}
            </span>
            <span aria-hidden="true" className="text-neutral-400 text-xs select-none">
              ·
            </span>
            <span className="text-xs font-mono text-neutral-700 tabular-nums whitespace-nowrap">
              {baseContent.referenceId}
            </span>
          </div>

          {/* Center: Document Switcher Tabs */}
          <nav
            aria-label="Legal Documents"
            className="inline-flex items-center border border-[#d4d4d4] bg-[#fafafa] p-0.5 self-start xl:self-auto"
          >
            <button
              type="button"
              onClick={() => onNavigateDoc('privacy')}
              className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                docType === 'privacy'
                  ? 'bg-black text-white'
                  : 'text-black/75 hover:text-black bg-transparent'
              }`}
            >
              {ui.privacyTab}
            </button>
            <button
              type="button"
              onClick={() => onNavigateDoc('terms')}
              className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                docType === 'terms'
                  ? 'bg-black text-white'
                  : 'text-black/75 hover:text-black bg-transparent'
              }`}
            >
              {ui.termsTab}
            </button>
          </nav>

          {/* Right: Search, Language Switcher (HT/FR/EN/ES), Print PDF */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Real-time Search */}
            <div className="relative flex-1 sm:flex-initial min-w-[210px] sm:w-56">
              <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                aria-label={ui.searchPlaceholder}
                className="w-full pl-8 pr-7 py-1.5 text-xs text-black bg-white border border-[#d4d4d4] focus:outline-none focus:border-black placeholder:text-neutral-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={ui.clearSearch}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-black cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* 4-Language Switcher: HT / FR / EN / ES */}
            <div
              role="group"
              aria-label="Language Switcher"
              className="inline-flex items-center border border-[#d4d4d4] bg-white"
            >
              {LANGUAGE_OPTIONS.map((item) => {
                const isActive = activeLang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    title={item.name}
                    onClick={() => setLang(item.code)}
                    className={`px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-black text-white'
                        : 'text-black/70 hover:text-black hover:bg-neutral-100'
                    }`}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>

            {/* Print / Save PDF Button */}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-black bg-white border border-[#d4d4d4] hover:border-black hover:bg-neutral-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{ui.printBtn}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Two-Column Enterprise Editorial Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">
        {/* Left Sticky Table of Contents Sidebar */}
        <aside className="hidden lg:block w-72 shrink-0 sticky top-24 space-y-6 print:hidden">
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-600">
              {ui.tocTitle}
            </h2>
            <nav aria-label={ui.tocTitle} className="border-t border-[#e5e5e5] pt-2 space-y-1 text-xs">
              <a
                href="#summary"
                className="block py-1.5 text-black/80 hover:text-black hover:underline truncate"
              >
                {ui.tocSummary}
              </a>
              {resolvedArticles.map((article) => (
                <a
                  key={article.id}
                  href={`#${article.id}`}
                  className="block py-1.5 text-black/80 hover:text-black hover:underline truncate"
                  title={`${article.number}. ${article.title}`}
                >
                  {article.number}. {article.title}
                </a>
              ))}
              <a
                href="#faq"
                className="block py-1.5 text-black/80 hover:text-black hover:underline truncate"
              >
                {ui.tocFaq}
              </a>
              <a
                href="#support"
                className="block py-1.5 text-black/80 hover:text-black hover:underline truncate"
              >
                {ui.tocSupport}
              </a>
            </nav>
          </div>

          {/* Quick Metadata Card */}
          <div className="border border-[#d4d4d4] bg-[#fafafa] p-4 space-y-3 text-xs">
            <div>
              <div className="text-[11px] text-neutral-600">{ui.metaReference}</div>
              <div className="font-mono font-semibold text-black mt-0.5">
                {baseContent.referenceId}
              </div>
            </div>
            <div className="border-t border-[#e5e5e5] pt-2.5">
              <div className="text-[11px] text-neutral-600">{ui.metaJurisdiction}</div>
              <div className="font-medium text-black mt-0.5">
                {baseContent.jurisdiction}
              </div>
            </div>
            <div className="border-t border-[#e5e5e5] pt-2.5">
              <div className="text-[11px] text-neutral-600">{ui.metaEffective}</div>
              <div className="font-medium text-black mt-0.5">
                {resolvedEffectiveDate}
              </div>
            </div>
            <div className="border-t border-[#e5e5e5] pt-2.5">
              <div className="text-[11px] text-neutral-600">{ui.metaContact}</div>
              <a
                href={`mailto:${contactEmail}`}
                className="font-mono text-black underline hover:text-neutral-600 break-all mt-0.5 inline-block"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </aside>

        {/* Main Legal Document Column */}
        <main className="flex-1 min-w-0 max-w-3xl print:max-w-none w-full">
          {/* 1. Document Header */}
          <header className="pb-8 border-b border-[#e5e5e5] space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-block px-2.5 py-1 border border-[#d4d4d4] bg-[#fafafa] font-medium text-black">
                {baseContent.jurisdiction}
              </span>
              <span className="text-neutral-700 font-mono">
                {baseContent.referenceId}
              </span>
              <span aria-hidden="true" className="text-neutral-400">
                ·
              </span>
              <span className="text-neutral-700">
                {ui.effectiveDateLabel}: <strong className="text-black font-semibold">{resolvedEffectiveDate}</strong>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-black leading-tight">
              {resolvedTitle}
            </h1>

            <p
              style={SERIF_FONT_STYLE}
              className="text-[16.5px] leading-[1.75] text-black"
            >
              {baseContent.preamble}
            </p>

            {hasCustomContent && (
              <p className="text-xs text-neutral-700 border border-[#d4d4d4] bg-[#fafafa] px-3 py-2">
                {ui.customSyncNotice}
              </p>
            )}
          </header>

          {/* Search Status Banner */}
          {normalizedQuery && (
            <div className="mt-6 flex items-center justify-between gap-3 border border-[#d4d4d4] bg-[#fafafa] px-4 py-2.5 text-xs print:hidden">
              <span className="text-black">
                <strong>{totalMatches}</strong> {ui.searchResultsLabel}{' '}
                <span className="font-mono">“{searchQuery.trim()}”</span>
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="underline font-semibold text-black hover:text-neutral-600 cursor-pointer"
              >
                {ui.clearSearch}
              </button>
            </div>
          )}

          {/* 2. Executive Summary Box ("Rezime Egzekitif nan 60 Segonn") */}
          {!normalizedQuery && (
            <section
              id="summary"
              className="mt-8 p-6 border border-[#d4d4d4] bg-[#fafafa] space-y-3 scroll-mt-24"
            >
              <h2 className="text-xs font-bold uppercase tracking-wider text-black">
                {baseContent.summaryTitle}
              </h2>
              <ul
                style={SERIF_FONT_STYLE}
                className="list-disc pl-5 space-y-2 text-[15.5px] leading-[1.7] text-black"
              >
                {baseContent.summaryPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </section>
          )}

          {/* 3. Numbered Legal Articles (1 to 8) */}
          <div className="mt-8 space-y-8">
            {filteredArticles.length === 0 && filteredFaqs.length === 0 ? (
              <div className="p-8 border border-[#e5e5e5] text-center space-y-3">
                <p className="text-sm text-neutral-700">{ui.noSearchResults}</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 border border-black text-xs font-semibold text-black hover:bg-neutral-100 cursor-pointer"
                >
                  {ui.clearSearch}
                </button>
              </div>
            ) : (
              filteredArticles.map((article) => (
                <section
                  key={article.id}
                  id={article.id}
                  className="pt-7 border-t border-[#e5e5e5] space-y-3.5 scroll-mt-24"
                >
                  <h2 className="text-xl font-bold text-black tracking-tight">
                    {article.number}. {article.title}
                  </h2>

                  {article.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      style={SERIF_FONT_STYLE}
                      className="text-[16px] leading-[1.78] text-black"
                    >
                      {renderInlineSegments(p)}
                    </p>
                  ))}

                  {article.bullets && article.bullets.length > 0 && (
                    <ul
                      style={SERIF_FONT_STYLE}
                      className="list-disc pl-6 space-y-2.5 text-[15.5px] leading-[1.75] text-black pt-1"
                    >
                      {article.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="pl-1">
                          {renderInlineSegments(bullet)}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))
            )}
          </div>

          {/* 4. Interactive FAQ Accordion */}
          {filteredFaqs.length > 0 && (
            <section
              id="faq"
              className="mt-12 pt-8 border-t border-black/20 space-y-5 scroll-mt-24"
            >
              <h2 className="text-2xl font-bold text-black tracking-tight">
                {baseContent.faqTitle}
              </h2>

              <div className="border-t border-[#e5e5e5]">
                {filteredFaqs.map((faq) => {
                  const isOpen = Boolean(openFaqIds[faq.id]) || Boolean(normalizedQuery);
                  return (
                    <div key={faq.id} className="border-b border-[#e5e5e5]">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => handleToggleFaq(faq.id)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <span className="text-sm sm:text-[15px] font-semibold text-black group-hover:underline">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-black shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="pb-5 pr-4">
                          <p
                            style={SERIF_FONT_STYLE}
                            className="text-[15.5px] leading-[1.75] text-neutral-800"
                          >
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 5. Support & Compliance Contact Center */}
          <section
            id="support"
            className="mt-12 pt-8 border-t border-black/20 space-y-6 scroll-mt-24"
          >
            <div className="space-y-1.5">
              <h2 className="text-2xl font-bold text-black tracking-tight">
                {baseContent.supportTitle}
              </h2>
              <p
                style={SERIF_FONT_STYLE}
                className="text-[15.5px] leading-[1.7] text-neutral-800"
              >
                {baseContent.supportSubtitle}
              </p>
            </div>

            {/* 3 Compliance / Support Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {baseContent.supportCards.map((card, idx) => (
                <div
                  key={idx}
                  className="border border-[#d4d4d4] bg-white p-5 space-y-2"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                    {card.tag}
                  </div>
                  <h3 className="text-sm font-bold text-black">{card.title}</h3>
                  <p
                    style={SERIF_FONT_STYLE}
                    className="text-[14px] leading-[1.65] text-neutral-800"
                  >
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Email, Copy & SLA Commitment Panel */}
            <div className="border border-[#d4d4d4] bg-[#fafafa] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5 text-xs">
                <div className="text-black">
                  <span className="text-neutral-600">{baseContent.responsibleLabel}:</span>{' '}
                  <strong>{baseContent.responsibleName}</strong>
                </div>
                <div className="text-black">
                  <span className="text-neutral-600">{baseContent.slaLabel}:</span>{' '}
                  <strong>{baseContent.slaValue}</strong>
                </div>
                <div className="text-black">
                  <span className="text-neutral-600">{ui.officialSiteLabel}:</span>{' '}
                  <a
                    href="https://omnichurch.download"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-mono text-black hover:text-neutral-600"
                  >
                    https://omnichurch.download
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-black text-white text-xs font-semibold hover:bg-neutral-800 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{ui.sendEmailBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-black border border-black text-xs font-semibold hover:bg-neutral-100 transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{ui.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{contactEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};
