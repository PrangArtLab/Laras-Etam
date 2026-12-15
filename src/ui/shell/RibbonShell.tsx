import type { ReactNode, KeyboardEvent } from 'react';
import { RIBBON_TABS, nextRibbonTab, type RibbonTabId } from './ribbonTabs';

interface RibbonShellProps {
  activeTab: RibbonTabId;
  onChangeTab: (tab: RibbonTabId) => void;
  children: ReactNode;
}

// Bilah tab bergaya ribbon. Mengikuti pola tablist WAI-ARIA (panah kiri/kanan, Home, End).
export function RibbonShell({ activeTab, onChangeTab, children }: RibbonShellProps) {
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const next = nextRibbonTab(activeTab, e.key);
    if (next !== activeTab) {
      e.preventDefault();
      onChangeTab(next);
    }
  };

  return (
    <div className="flex flex-col">
      <div role="tablist" aria-label="Menu utama" className="flex gap-0.5 overflow-x-auto bg-[#1a0f09] px-2 pt-1">
        {RIBBON_TABS.map((t) => {
          const selected = t.id === activeTab;
          return (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChangeTab(t.id)}
              onKeyDown={onKeyDown}
              className={`whitespace-nowrap rounded-t-md px-3 py-1.5 text-xs ${
                selected ? 'bg-[#2f1d13] font-semibold text-[#f3d06b]' : 'text-[#c9b59c] hover:text-white'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="min-h-[68px] overflow-x-auto bg-[#2f1d13] px-3 py-1.5">
        {children}
      </div>
    </div>
  );
}
