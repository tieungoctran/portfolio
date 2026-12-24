// Lucian UX/UI Prompt #417 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#417
import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './CollapsibleSidebar.css';

export interface CollapsibleSidebarProps {
  isNight: boolean;
  projectCount: number;
  cvRequestUrl: string;
  onClose: () => void;
  onOpenStreet?: () => void;
  className?: string;
}

type SectionId = 'work' | 'about' | 'experience' | 'notes' | 'contact';

interface SectionItem {
  id: SectionId;
  href: string;
  label: string;
  badge?: number;
  icon: React.ReactNode;
}

export const CollapsibleSidebar: React.FC<CollapsibleSidebarProps> = ({
  isNight,
  projectCount,
  cvRequestUrl,
  onClose,
  onOpenStreet,
  className = '',
}) => {
  const sidebarId = useId();
  const [rail, setRail] = useState(false);
  const [activeId, setActiveId] = useState<SectionId>('work');

  const pillRef = useRef<HTMLLIElement | null>(null);
  const liRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const mountedRef = useRef(false);
  const closeTimerRef = useRef<number>(0);

  const sectionItems: SectionItem[] = [
    {
      id: 'work',
      href: '#work',
      label: 'Dự án',
      badge: projectCount,
      icon: (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <rect x="2.8" y="3.3" width="12.4" height="11.4" rx="2.2" />
          <path d="M7 3.3v11.4M11 3.3v7" />
        </svg>
      ),
    },
    {
      id: 'about',
      href: '#about',
      label: 'Về Tiểu Ngọc',
      icon: (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <circle cx="9" cy="6.2" r="2.7" />
          <path d="M3.8 14.8a5.2 5.2 0 0 1 10.4 0" />
        </svg>
      ),
    },
    {
      id: 'experience',
      href: '#experience',
      label: 'Kinh nghiệm Vani',
      icon: (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <rect x="2.6" y="5.5" width="12.8" height="9.2" rx="2" />
          <path d="M6.4 5.5V4.2A1.4 1.4 0 0 1 7.8 2.8h2.4a1.4 1.4 0 0 1 1.4 1.4v1.3M2.6 9.5h12.8" />
        </svg>
      ),
    },
    {
      id: 'notes',
      href: '#notes',
      label: 'Góc viết',
      icon: (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <path d="M3.4 14.6h11.2M4.4 11.8l7.3-7.3a1.6 1.6 0 1 1 2.3 2.3l-7.3 7.3-3 .7z" />
        </svg>
      ),
    },
    {
      id: 'contact',
      href: '#contact',
      label: 'Liên hệ',
      icon: (
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <rect x="2.4" y="4" width="13.2" height="10" rx="2" />
          <path d="M2.9 5.1 9 9.7l6.1-4.6" />
        </svg>
      ),
    },
  ];

  // Sync sliding highlight pill to active <li> offsetTop
  useLayoutEffect(() => {
    const pl = pillRef.current;
    const li = liRefs.current[activeId];
    if (!pl || !li) return;

    if (!mountedRef.current) {
      pl.style.transition = 'none';
      pl.style.setProperty('--py', `${li.offsetTop}px`);
      void pl.offsetWidth;
      pl.style.transition = '';
      mountedRef.current = true;
      return;
    }

    pl.style.setProperty('--py', `${li.offsetTop}px`);
  }, [activeId, rail]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [onClose]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLAnchorElement>, index: number) => {
    const total = itemRefs.current.length;
    const nextIdx =
      e.key === 'ArrowDown'
        ? index + 1
        : e.key === 'ArrowUp'
        ? index - 1
        : null;
    if (nextIdx === null || nextIdx < 0 || nextIdx >= total) return;
    e.preventDefault();
    itemRefs.current[nextIdx]?.focus();
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLAnchorElement>, item: SectionItem) => {
    e.preventDefault();
    setActiveId(item.id);
    const target = document.querySelector(item.href);
    if (target) {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    // Allow spring highlight pill to slide visibly before closing drawer
    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, 280);
  };

  const totalActionIndexBase = sectionItems.length;

  return (
    <div
      className={`u417${rail ? ' is-rail' : ''}${isNight ? ' is-night' : ''} ${className}`}
    >
      <aside id={sidebarId} className="u417-sb" aria-label="Menu điều hướng">
        <div className="u417-hd">
          <span className="u417-mk" aria-hidden="true">
            <svg viewBox="0 0 17 17">
              <path d="M3.7 10.8a4.8 4.8 0 0 1 9.6 0" />
              <path d="M2.2 13.8h12.6" />
            </svg>
          </span>
          <b className="u417-lb">tieungoc.site</b>
        </div>

        <ul className="u417-nav">
          <li ref={pillRef} className="u417-pl" aria-hidden="true" />

          {sectionItems.map((item, idx) => (
            <li
              key={item.id}
              ref={(el) => {
                liRefs.current[item.id] = el;
              }}
            >
              <a
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="u417-it"
                href={item.href}
                title={item.label}
                aria-current={activeId === item.id ? 'page' : undefined}
                onClick={(e) => handleSectionClick(e, item)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                {item.icon}
                <span className="u417-lb">{item.label}</span>
                {typeof item.badge === 'number' && (
                  <span className="u417-bd" aria-hidden="true">
                    {item.badge}
                  </span>
                )}
              </a>
            </li>
          ))}

          <li className="u417-div" aria-hidden="true" />

          <li>
            <a
              ref={(el) => {
                itemRefs.current[totalActionIndexBase] = el;
              }}
              className="u417-it"
              href={cvRequestUrl}
              title="Nhận CV qua Email"
              onClick={() => onClose()}
              onKeyDown={(e) => handleKeyDown(e, totalActionIndexBase)}
            >
              <svg viewBox="0 0 18 18" aria-hidden="true">
                <path d="M4 13.8 13.8 4M7.2 4h6.6v6.6" />
              </svg>
              <span className="u417-lb">Nhận CV qua Email</span>
            </a>
          </li>

          <li>
            <Link
              ref={(el) => {
                itemRefs.current[totalActionIndexBase + 1] = el;
              }}
              className="u417-it u417-it-accent"
              to="/street"
              title="Dạo Phố Xưởng In"
              onClick={(e) => {
                if (onOpenStreet) {
                  e.preventDefault();
                  onOpenStreet();
                } else {
                  onClose();
                }
              }}
              onKeyDown={(e) => handleKeyDown(e, totalActionIndexBase + 1)}
            >
              <svg viewBox="0 0 18 18" aria-hidden="true">
                <circle cx="9" cy="9" r="6.2" />
                <path d="M11.6 6.4 10 10l-3.6 1.6L8 8z" />
              </svg>
              <span className="u417-lb">Dạo Phố Xưởng In</span>
            </Link>
          </li>
        </ul>

        <button
          className="u417-tg"
          type="button"
          aria-controls={sidebarId}
          aria-expanded={!rail}
          aria-label={rail ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
          onClick={() => setRail((v) => !v)}
        >
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M7.5 2.5 4 6l3.5 3.5" />
          </svg>
        </button>
      </aside>
    </div>
  );
};
