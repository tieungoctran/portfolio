import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export const CmykStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`inline-flex items-center gap-1 ${className}`} aria-hidden="true">
    <span className="w-2.5 h-2.5 rounded-full bg-process-cyan border border-[#4a3728]/25" />
    <span className="w-2.5 h-2.5 rounded-full bg-process-magenta border border-[#4a3728]/25" />
    <span className="w-2.5 h-2.5 rounded-full bg-process-yellow border border-[#4a3728]/25" />
    <span className="w-2.5 h-2.5 rounded-full bg-[#3c2a1e] border border-[#4a3728]/25 dark:border-paper/40" />
  </div>
);

export const CropMarks: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
    <span className="absolute top-3 left-3 w-4 h-4 rounded-tl-sm border-t-2 border-l-2 border-[#4a3728]/30 dark:border-night-lamp/45" />
    <span className="absolute top-3 right-3 w-4 h-4 rounded-tr-sm border-t-2 border-r-2 border-[#4a3728]/30 dark:border-night-lamp/45" />
    <span className="absolute bottom-3 left-3 w-4 h-4 rounded-bl-sm border-b-2 border-l-2 border-[#4a3728]/30 dark:border-night-lamp/45" />
    <span className="absolute bottom-3 right-3 w-4 h-4 rounded-br-sm border-b-2 border-r-2 border-[#4a3728]/30 dark:border-night-lamp/45" />
  </div>
);

export const ThemeToggle: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isNight, toggleNight } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleNight}
      aria-label={isNight ? 'Chuyển sang chế độ Ban Ngày' : 'Chuyển sang chế độ Ban Đêm (Deadline)'}
      className="proof-btn inline-flex items-center justify-center gap-1.5 min-h-[38px] min-w-[38px] px-3 py-2 bg-paper dark:bg-night-card text-ink dark:text-night-text text-xs font-semibold cursor-pointer whitespace-nowrap"
    >
      {isNight ? (
        <>
          <Sun className="w-3.5 h-3.5 text-night-lamp" />
          {!compact && <span>Ban ngày</span>}
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-brand-500" />
          {!compact && <span>Đêm Deadline</span>}
        </>
      )}
    </button>
  );
};
