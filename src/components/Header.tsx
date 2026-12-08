import React from 'react';
import { BRAND_EMBLEM_URL, STORE_INFO } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

export type ActiveView = 'home' | 'menu';

interface HeaderProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  showNotice: boolean;
  onToggleNotice: () => void;
  onCloseNotice: () => void;
  memoCount: number;
  onOpenMemo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigate,
  showNotice,
  onToggleNotice,
  onCloseNotice,
  memoCount,
  onOpenMemo,
}) => {
  return (
    <>
      <header className="flex items-center justify-between gap-4 py-gutter-xs">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-gutter-sm group text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1 pr-2"
        >
          <span
            className="w-0.5 h-5 bg-primary rounded-full inline-block shrink-0"
            aria-hidden="true"
          />
          <span className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
            {STORE_INFO.brandShort}
          </span>
        </button>

        <nav
          aria-label="主導覽"
          className="hidden md:flex items-center gap-6 text-body-sm font-medium"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              activeView === 'home'
                ? 'border-primary text-primary font-bold'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            首頁概覽
          </button>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              activeView === 'menu'
                ? 'border-primary text-primary font-bold'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            深夜菜單
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {memoCount > 0 && (
            <button
              type="button"
              onClick={onOpenMemo}
              aria-label={`檢視點餐筆記，共 ${memoCount} 項`}
              className="inline-flex items-center gap-1.5 h-10 px-3 bg-surface-container-low border border-outline-variant text-primary rounded-sm transition-colors duration-150 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                receipt_long
              </span>
              <span className="font-label text-label-sm tabular-nums">{memoCount}</span>
            </button>
          )}

          <button
            id="notify-btn"
            type="button"
            onClick={onToggleNotice}
            aria-label="營業通知"
            aria-expanded={showNotice}
            className={`inline-flex items-center justify-center w-10 h-10 border rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              showNotice
                ? 'bg-surface-container border-primary text-primary'
                : 'bg-surface-container-low border-outline-variant text-on-surface hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              notifications
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="十二席拉麵徽章"
            className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant bg-surface-container-low shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ResilientImage
              src={BRAND_EMBLEM_URL}
              alt="十二席拉麵徽章"
              className="w-full h-full object-cover"
              fallbackLabel="十二席"
            />
          </button>
        </div>
      </header>

      {showNotice && (
        <div
          id="notify-toast"
          role="status"
          className="bg-surface-container border border-primary rounded-md px-gutter-md py-gutter-sm text-body-sm text-on-surface flex items-center justify-between gap-gutter-sm"
        >
          <span>{STORE_INFO.liveNotice}</span>
          <button
            type="button"
            onClick={onCloseNotice}
            aria-label="關閉通知"
            className="text-on-surface-variant hover:text-on-surface p-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}
    </>
  );
};
