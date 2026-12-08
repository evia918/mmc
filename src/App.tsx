import { useEffect, useState } from 'react';
import { DishModal } from './components/DishModal';
import { Footer } from './components/Footer';
import { ActiveView, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MenuFilter, MenuView } from './components/MenuView';
import { OrderMemoDrawer } from './components/OrderMemoDrawer';
import { SeatCounterModal } from './components/SeatCounterModal';
import {
  INITIAL_COUNTER_SEATS,
  MenuItem,
  OrderMemoItem,
} from './data/menuData';

const STORAGE_KEY = 'twelve-seats-ramen-memo';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [menuFilter, setMenuFilter] = useState<MenuFilter>('all');
  const [showNotice, setShowNotice] = useState<boolean>(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isSeatModalOpen, setIsSeatModalOpen] = useState<boolean>(false);
  const [isMemoOpen, setIsMemoOpen] = useState<boolean>(false);

  const [memoItems, setMemoItems] = useState<OrderMemoItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memoItems));
    } catch {
      // Ignore storage write errors
    }
  }, [memoItems]);

  const availableSeats = INITIAL_COUNTER_SEATS.filter(
    (s) => s.status === 'available'
  ).length;

  const memoCount = memoItems.reduce((sum, item) => sum + item.quantity, 0);
  const memoTotal = memoItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleNavigate = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToMemo = ({
    item,
    quantity,
    firmness,
    richness,
    note,
  }: {
    item: MenuItem;
    quantity: number;
    firmness?: string;
    richness?: string;
    note?: string;
  }) => {
    const key = [item.id, firmness || '', richness || '', note || ''].join('|');
    setMemoItems((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [
        ...prev,
        {
          key,
          itemId: item.id,
          name: item.name,
          price: item.price,
          quantity,
          firmness,
          richness,
          note,
        },
      ];
    });
  };

  const handleUpdateMemoQuantity = (key: string, delta: number) => {
    setMemoItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface">
      <div className="min-h-screen w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto px-page-margin md:px-8 py-gutter-lg flex flex-col gap-gutter-xl">
        <Header
          activeView={activeView}
          onNavigate={handleNavigate}
          showNotice={showNotice}
          onToggleNotice={() => setShowNotice((prev) => !prev)}
          onCloseNotice={() => setShowNotice(false)}
          memoCount={memoCount}
          onOpenMemo={() => setIsMemoOpen(true)}
        />

        {activeView === 'home' ? (
          <HomeView
            availableSeats={availableSeats}
            onOpenSeatModal={() => setIsSeatModalOpen(true)}
            onNavigateToMenu={() => handleNavigate('menu')}
            onSelectDish={setSelectedDish}
          />
        ) : (
          <MenuView
            activeFilter={menuFilter}
            onFilterChange={setMenuFilter}
            onBackHome={() => handleNavigate('home')}
            onSelectDish={setSelectedDish}
          />
        )}

        <Footer />

        {memoCount > 0 && (
          <div className="h-14 md:hidden" aria-hidden="true" />
        )}
      </div>

      {/* Compact thumb-zone Order Memo Bar (shown only when user has added items) */}
      {memoCount > 0 && (
        <div className="fixed bottom-4 left-0 right-0 z-40 px-page-margin pointer-events-none">
          <div className="max-w-md mx-auto pointer-events-auto">
            <button
              type="button"
              onClick={() => setIsMemoOpen(true)}
              className="w-full min-h-[48px] bg-surface-container-high/95 backdrop-blur-md border border-primary rounded-md px-gutter-md py-2.5 flex items-center justify-between shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="flex items-center gap-2 font-body text-body-sm text-on-surface">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  receipt_long
                </span>
                <span className="tabular-nums">點餐筆記 · 已選 {memoCount} 項</span>
              </span>
              <span className="font-label text-label-md text-primary tabular-nums">
                NT$ {memoTotal}
              </span>
            </button>
          </div>
        </div>
      )}

      <DishModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToMemo={handleAddToMemo}
      />

      <SeatCounterModal
        isOpen={isSeatModalOpen}
        seats={INITIAL_COUNTER_SEATS}
        onClose={() => setIsSeatModalOpen(false)}
      />

      <OrderMemoDrawer
        isOpen={isMemoOpen}
        items={memoItems}
        onClose={() => setIsMemoOpen(false)}
        onUpdateQuantity={handleUpdateMemoQuantity}
        onClear={() => setMemoItems([])}
      />
    </div>
  );
}
