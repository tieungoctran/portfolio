import React, { useEffect, useRef, useState } from 'react';

interface TurnstileOptions {
  sitekey: string;
  theme: 'light' | 'dark';
  size: 'flexible';
  appearance: 'interaction-only';
  language: string;
  action: string;
  callback: (token: string) => void;
  'expired-callback': () => void;
  'error-callback': () => void;
  'before-interactive-callback': () => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileOptions) => string;
      remove: (widgetId: string) => void;
    };
  }
}

export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '';

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptPromise: Promise<void> | null = null;

// One shared script tag for every mount; a failed load is retried on the next mount
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      scriptPromise = null;
      reject(new Error('turnstile script failed to load'));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

interface TurnstileFieldProps {
  /** Receives a fresh token, or an empty string once it expires */
  onToken: (token: string) => void;
  /** Called when the script or the challenge cannot load */
  onError: () => void;
}

/**
 * Cloudflare Turnstile check that stays invisible unless Cloudflare wants the visitor to click.
 * Tokens are single use: remount the component (change its key) to get a new one after a submit.
 */
export const TurnstileField: React.FC<TurnstileFieldProps> = ({ onToken, onError }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  // Keep the latest callbacks without re-rendering the widget on every parent render
  const handlers = useRef({ onToken, onError });
  handlers.current = { onToken, onError };

  useEffect(() => {
    let widgetId: string | null = null;
    let cancelled = false;

    loadTurnstile()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
          size: 'flexible',
          appearance: 'interaction-only',
          language: 'vi',
          action: 'contact',
          callback: (token) => handlers.current.onToken(token),
          'expired-callback': () => handlers.current.onToken(''),
          'error-callback': () => handlers.current.onError(),
          'before-interactive-callback': () => setInteractive(true),
        });
      })
      .catch(() => {
        if (!cancelled) handlers.current.onError();
      });

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, []);

  // While Cloudflare checks silently the slot has no height, so it sits out of the layout flow and
  // adds no gap to the form. Once a challenge shows, it takes its own row.
  return <div ref={containerRef} className={interactive ? '' : 'absolute'} />;
};
