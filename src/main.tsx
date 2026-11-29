import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ErrorBoundary} from './components/ErrorBoundary.tsx';
import {I18nProvider} from './i18n/I18nContext.tsx';
import './index.css';

const isDevEnv = Boolean((import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV);

if (isDevEnv && typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    const message =
      reason instanceof Error
        ? reason.message
        : typeof reason === 'string'
        ? reason
        : '';
    const stack = reason instanceof Error && reason.stack ? reason.stack : '';

    if (
      message.includes('WebSocket closed without opened') &&
      (stack.includes('@vite/client') || message === 'WebSocket closed without opened.')
    ) {
      event.preventDefault();
    }
  });
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  try {
    const cleanPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    const params = new URLSearchParams(window.location.search);
    const page = (params.get('legal') || params.get('page') || params.get('sec') || '').toLowerCase();
    const hash = window.location.hash.toLowerCase();
    const isLegalRoute =
      cleanPath === '/privacy-policy' ||
      cleanPath === '/policy-privacy' ||
      cleanPath === '/privacy' ||
      cleanPath === '/terms-of-service' ||
      cleanPath === '/terms' ||
      cleanPath === '/tos' ||
      page === 'privacy' ||
      page === 'privacy-policy' ||
      page === 'terms' ||
      page === 'terms-of-service' ||
      hash === '#privacy-policy' ||
      hash === '#privacy' ||
      hash === '#terms-of-service' ||
      hash === '#terms';

    if (isLegalRoute) {
      document.documentElement.style.backgroundColor = '#ffffff';
      document.documentElement.style.color = '#000000';
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000000';
    }
  } catch {
    // ignore
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <I18nProvider>
        <App />
      </I18nProvider>
    </ErrorBoundary>
  </StrictMode>,
);
