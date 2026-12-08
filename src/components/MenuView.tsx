import React from 'react';
import { MENU_ITEMS, MenuCategory, MenuItem, STORE_INFO } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

export type MenuFilter = 'all' | MenuCategory;

interface MenuViewProps {
  activeFilter: MenuFilter;
  onFilterChange: (filter: MenuFilter) => void;
  onBackHome: () => void;
  onSelectDish: (item: MenuItem) => void;
}

const FILTER_TABS: { id: MenuFilter; label: string }[] = [
  { id: 'all', label: '全部餐點' },
  { id: 'ramen', label: '招牌拉麵' },
  { id: 'sides', label: '深夜小食' },
  { id: 'toppings', label: '配料飲品' },
];

export const MenuView: React.FC<MenuViewProps> = ({
  activeFilter,
  onFilterChange,
  onBackHome,
  onSelectDish,
}) => {
  const ramenItems = MENU_ITEMS.filter((item) => item.category === 'ramen');
  const sideItems = MENU_ITEMS.filter((item) => item.category === 'sides');
  const toppingItems = MENU_ITEMS.filter((item) => item.category === 'toppings');

  const showRamen = activeFilter === 'all' || activeFilter === 'ramen';
  const showSides = activeFilter === 'all' || activeFilter === 'sides';
  const showToppings = activeFilter === 'all' || activeFilter === 'toppings';

  return (
    <main className="flex flex-col gap-gutter-xl">
      {/* Page Intro & Back Link */}
      <section aria-label="菜單總覽" className="flex flex-col gap-gutter-md">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-gutter-xs text-on-surface-variant hover:text-primary transition-colors duration-150 self-start py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span className="font-body text-body-sm">返回首頁</span>
        </button>

        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-baseline justify-between gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary">
              深夜菜單
            </h1>
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              FULL MENU
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            {STORE_INFO.menuSubtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="菜單分類"
          className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={`px-gutter-md py-gutter-sm min-h-[40px] rounded-full font-body text-label-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-primary text-on-primary font-bold'
                    : 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Ramen Category Section */}
      {showRamen && (
        <section
          data-section="ramen"
          aria-labelledby="ramen-section-title"
          className="flex flex-col gap-gutter-lg"
        >
          <div className="flex items-baseline justify-between gap-gutter-md">
            <h2 id="ramen-section-title" className="font-headline text-title-md text-on-surface">
              招牌拉麵
            </h2>
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              SIGNATURE RAMEN
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {ramenItems.map((item) => (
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
                aria-label={`選擇 ${item.name}，售價 NT$ ${item.price}`}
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
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-md text-on-surface">{item.name}</h3>
                    {item.noodleType && (
                      <span className="font-label text-label-sm text-primary shrink-0">
                        {item.noodleType}
                      </span>
                    )}
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.description}
                  </p>
                </header>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Sides & Toppings Sections */}
      {(showSides || showToppings) && (
        <div
          className={`grid grid-cols-1 gap-gutter-xl ${
            showSides && showToppings ? 'lg:grid-cols-2 lg:items-start' : ''
          }`}
        >
          {showSides && (
            <section
              data-section="sides"
              aria-labelledby="sides-section-title"
              className="flex flex-col gap-gutter-lg"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <h2
                  id="sides-section-title"
                  className="font-headline text-title-md text-on-surface"
                >
                  深夜小食
                </h2>
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  SIDE DISHES
                </span>
              </div>

              {sideItems.map((item) => (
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
                  aria-label={`選擇 ${item.name}，售價 NT$ ${item.price}`}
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
                    <p className="font-body text-body-sm text-on-surface-variant text-balance">
                      {item.description}
                    </p>
                  </header>
                </article>
              ))}
            </section>
          )}

          {showToppings && (
            <section
              data-section="toppings"
              aria-labelledby="toppings-section-title"
              className="flex flex-col gap-gutter-lg"
            >
              <div className="flex items-baseline justify-between gap-gutter-md">
                <h2
                  id="toppings-section-title"
                  className="font-headline text-title-md text-on-surface"
                >
                  加點配料與飲品
                </h2>
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  TOPPINGS &amp; DRINKS
                </span>
              </div>

              <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col">
                {toppingItems.map((item, idx) => {
                  const isLast = idx === toppingItems.length - 1;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectDish(item)}
                      className={`flex items-center justify-between gap-gutter-md text-left w-full py-gutter-md first:pt-0 last:pb-0 transition-colors duration-150 hover:opacity-90 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
                        !isLast ? 'border-b border-outline-variant' : ''
                      }`}
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                          {item.name}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {item.description}
                        </span>
                      </div>
                      <span className="font-label text-label-md text-primary tabular-nums shrink-0">
                        NT$ {item.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
};
