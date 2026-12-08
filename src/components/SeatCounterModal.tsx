import React, { useEffect, useState } from 'react';
import { CounterSeat } from '../data/menuData';

interface SeatCounterModalProps {
  isOpen: boolean;
  seats: CounterSeat[];
  onClose: () => void;
}

export const SeatCounterModal: React.FC<SeatCounterModalProps> = ({
  isOpen,
  seats,
  onClose,
}) => {
  const [guestName, setGuestName] = useState('');
  const [partySize, setPartySize] = useState<1 | 2>(1);
  const [registeredTicket, setRegisteredTicket] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const availableCount = seats.filter((s) => s.status === 'available').length;
  const mainBarSeats = seats.filter((s) => s.zone === 'main');
  const cornerSeats = seats.filter((s) => s.zone === 'corner');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const label = guestName.trim() || '深夜旅人';
    setRegisteredTicket(`${label}（${partySize} 位）· 候位序號 #A13`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="seat-modal-title"
    >
      <div
        className="w-full max-w-md bg-surface-container-low border border-outline-variant rounded-t-xl sm:rounded-xl p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-primary">
              COUNTER STATUS
            </span>
            <h2 id="seat-modal-title" className="font-headline text-headline-md text-on-surface">
              十二席吧台即時席位
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉視窗"
            className="w-10 h-10 rounded-sm bg-surface-container border border-outline-variant text-on-surface flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Visual L-shaped 12-seat counter layout */}
        <div className="bg-surface-container border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between text-body-sm text-on-surface-variant">
            <span>煮麵台與湯鍋區</span>
            <span className="font-label text-label-sm text-primary tabular-nums">
              {seats.length - availableCount} 席用餐中 · {availableCount} 席空位
            </span>
          </div>

          <div className="h-2 rounded-full bg-outline-variant/60 w-full" aria-hidden="true" />

          <div className="grid grid-cols-4 gap-2">
            {mainBarSeats.map((seat) => {
              const isOpenSeat = seat.status === 'available';
              return (
                <div
                  key={seat.seatNumber}
                  className={`h-11 rounded-sm border flex items-center justify-center gap-1 font-label text-label-sm tabular-nums ${
                    isOpenSeat
                      ? 'bg-primary text-on-primary border-primary font-bold'
                      : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                  }`}
                >
                  <span>#{seat.seatNumber}</span>
                  <span>{isOpenSeat ? '空位' : '滿'}</span>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-4 gap-2 pt-1 border-t border-outline-variant/50">
            {cornerSeats.map((seat) => {
              const isOpenSeat = seat.status === 'available';
              return (
                <div
                  key={seat.seatNumber}
                  className={`h-11 rounded-sm border flex items-center justify-center gap-1 font-label text-label-sm tabular-nums ${
                    isOpenSeat
                      ? 'bg-primary text-on-primary border-primary font-bold'
                      : 'bg-surface-container-low border-outline-variant text-on-surface-variant'
                  }`}
                >
                  <span>#{seat.seatNumber}</span>
                  <span>{isOpenSeat ? '空位' : '滿'}</span>
                </div>
              );
            })}
          </div>

          <p className="font-body text-body-sm text-on-surface-variant">
            僅提供現場候位登記，不開放電話訂位；全員到齊後方可入座。
          </p>
        </div>

        {/* Walk-in Waitlist Reminder / Quick Memo */}
        {registeredTicket ? (
          <div className="bg-surface-container border border-primary rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-primary">候位備忘已建立</span>
              <button
                type="button"
                onClick={() => setRegisteredTicket(null)}
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface underline"
              >
                重新填寫
              </button>
            </div>
            <p className="font-body text-body-sm text-on-surface tabular-nums">
              {registeredTicket}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              抵達巷口時請向店員出示或直接於登記簿填寫姓名。
            </p>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="waitlist-name"
                className="font-body text-body-sm text-on-surface font-medium"
              >
                現場候位登記備忘（稱呼）
              </label>
              <input
                id="waitlist-name"
                type="text"
                maxLength={20}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="例如：陳先生 / 小林"
                className="w-full h-11 px-3 rounded-sm bg-surface-container border border-outline-variant text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex items-center justify-between gap-gutter-md">
              <span className="font-body text-body-sm text-on-surface font-medium">
                用餐人數
              </span>
              <div className="flex items-center gap-2">
                {([1, 2] as const).map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setPartySize(count)}
                    className={`min-h-[40px] px-4 rounded-sm font-body text-body-sm transition-colors ${
                      partySize === count
                        ? 'bg-primary text-on-primary font-bold'
                        : 'bg-surface-container border border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    {count} 位
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] bg-primary text-on-primary font-body text-label-md rounded-md hover:bg-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              建立候位備忘
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
