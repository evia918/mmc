import React, { useState } from 'react';
import { MENU_ITEMS, MenuItem, STORE_INFO } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  availableSeats: number;
  onOpenSeatModal: () => void;
  onNavigateToMenu: () => void;
  onSelectDish: (item: MenuItem) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  availableSeats,
  onOpenSeatModal,
  onNavigateToMenu,
  onSelectDish,
}) => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const signatureItems = MENU_ITEMS.filter((item) => item.isSignatureHome);

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(STORE_INFO.address).catch(() => {});
    }
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <main className="flex flex-col gap-section">
      {/* Hero Card */}
      <section
        aria-label="店鋪概覽"
        className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-xl md:p-8 flex flex-col items-center text-center gap-gutter-lg"
      >
        <button
          type="button"
          onClick={onOpenSeatModal}
          className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant hover:border-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          title="查看 12 席吧台即時座位"
        >
          <span
            role="status"
            aria-label="營業中"
            className="w-2 h-2 rounded-full bg-primary inline-block shrink-0"
          />
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {availableSeats > 0
              ? `今日營業中 · 即時剩餘 ${availableSeats} 席`
              : '今日營業中 · 目前客滿候位中'}
          </span>
          <span
            className="material-symbols-outlined text-body-sm text-primary"
            aria-hidden="true"
          >
            chevron_right
          </span>
        </button>

        <header className="flex flex-col items-center gap-gutter-sm">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
            {STORE_INFO.brandFull}
          </h1>
          <div className="flex items-center justify-center gap-gutter-sm">
            <span
              className="w-0.5 h-4 bg-primary rounded-full inline-block shrink-0"
              aria-hidden="true"
            />
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant italic text-pretty">
              {STORE_INFO.tagline}
            </p>
          </div>
        </header>

        <footer className="w-full max-w-md flex flex-col gap-gutter-sm">
          <a
            href={STORE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary font-body text-label-md px-gutter-xl py-gutter-md rounded-md transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              map
            </span>
            <span>開啟地圖導航</span>
          </a>

          <button
            type="button"
            onClick={onNavigateToMenu}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-sm bg-surface-container border border-outline-variant text-on-surface font-body text-label-md px-gutter-xl py-gutter-sm rounded-md transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              restaurant_menu
            </span>
            <span>瀏覽深夜完整菜單</span>
          </button>
        </footer>
      </section>

      {/* Signature Menu Section */}
      <section aria-labelledby="menu-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex items-baseline justify-between gap-gutter-md">
          <div className="flex items-baseline gap-gutter-md">
            <h2 id="menu-heading" className="font-headline text-title-md text-on-surface">
              招牌菜單
            </h2>
            <span className="font-label text-label-sm uppercase text-on-surface-variant hidden sm:inline">
              SIGNATURE SELECTIONS
            </span>
          </div>
          <button
            type="button"
            onClick={onNavigateToMenu}
            className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-primary hover:text-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1"
          >
            <span>完整菜單</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {signatureItems.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectDish(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDish(item);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`查看 ${item.name}，售價 NT$ ${item.price}`}
              className="relative bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md cursor-pointer transition-colors duration-150 hover:border-primary/70 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-left"
            >
              <span
                role="status"
                className="absolute -top-3 right-4 z-10 inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-md tabular-nums"
              >
                NT$ {item.price}
              </span>

              <div className="overflow-hidden rounded-md bg-surface-container aspect-video">
                {item.imageUrl && (
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-on-surface">{item.name}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </header>
            </article>
          ))}
        </div>
      </section>

      {/* Chef's Note + Store Info grid on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        {/* Chef's Note Section */}
        <section aria-labelledby="chef-note-heading" className="lg:col-span-7 flex">
          <div className="relative overflow-hidden bg-surface-container-low border border-primary rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-md w-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  edit_note
                </span>
                <h2 id="chef-note-heading" className="font-title text-title-md text-primary">
                  店主的話
                </h2>
              </div>

              <div className="flex items-stretch gap-gutter-md relative z-10">
                <span
                  className="w-0.5 bg-outline-variant rounded-full shrink-0"
                  aria-hidden="true"
                />
                <blockquote className="font-body text-body-md text-on-surface text-pretty">
                  {STORE_INFO.chefQuote}
                </blockquote>
              </div>
            </div>

            <p className="text-right font-body text-body-sm text-primary relative z-10">
              {STORE_INFO.chefAttribution}
            </p>

            {/* Subtle decorative ramen bowl watermark */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="absolute -bottom-3 -right-2 w-28 h-28 text-primary opacity-10 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M40 35c0-8 6-14 6-22M56 35c0-8 6-14 6-22M72 35c0-8 6-14 6-22" />
              <path d="M26 52c0 22 14 38 34 38s34-16 34-38H26z" />
              <path d="M94 52c8 0 14-8 14-20" />
            </svg>
          </div>
        </section>

        {/* Store Info Section */}
        <section aria-label="營業與交通資訊" className="lg:col-span-5 flex">
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-center gap-gutter-lg w-full">
            <div className="flex items-start gap-gutter-md">
              <div className="w-10 h-10 rounded-sm bg-surface-container border border-outline-variant flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  schedule
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-on-surface">營業時間</h2>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  {STORE_INFO.hours}
                </p>
              </div>
            </div>

            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <div className="w-10 h-10 rounded-sm bg-surface-container border border-outline-variant flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-md text-on-surface">店鋪地址</h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {STORE_INFO.address}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyAddress}
                aria-label="複製店鋪地址"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                title="複製地址"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copiedAddress ? 'check' : 'content_copy'}
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
