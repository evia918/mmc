import React, { useEffect } from 'react';
import { OrderMemoItem } from '../data/menuData';

interface OrderMemoDrawerProps {
  isOpen: boolean;
  items: OrderMemoItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onClear: () => void;
}

export const OrderMemoDrawer: React.FC<OrderMemoDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onClear,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="memo-modal-title"
    >
      <div
        className="w-full max-w-md bg-surface-container-low border border-outline-variant rounded-t-xl sm:rounded-xl p-gutter-xl flex flex-col gap-gutter-lg max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-primary">
              TABLE ORDER MEMO
            </span>
            <h2 id="memo-modal-title" className="font-headline text-headline-md text-on-surface">
              深夜點餐筆記
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉點餐筆記"
            className="w-10 h-10 rounded-sm bg-surface-container border border-outline-variant text-on-surface flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="py-8 text-center flex flex-col items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-display-lg-mobile text-outline"
              aria-hidden="true"
            >
              ramen_dining
            </span>
            <p className="font-body text-body-md text-on-surface-variant">
              尚未選擇餐點，點擊菜單項目即可記錄客製口味。
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col divide-y divide-outline-variant overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="py-gutter-md first:pt-0 last:pb-0 flex items-start justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-title-md text-on-surface">{item.name}</span>
                    {(item.firmness || item.richness || item.note) && (
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {[
                          item.firmness && `麵條${item.firmness}`,
                          item.richness && `湯頭${item.richness}`,
                          item.note,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </span>
                    )}
                    <span className="font-label text-label-sm text-primary tabular-nums">
                      NT$ {item.price * item.quantity}
                    </span>
                  </div>

                  <div className="flex items-center border border-outline-variant rounded-sm bg-surface-container shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.key, -1)}
                      aria-label={`減少 ${item.name} 數量`}
                      className="w-9 h-9 flex items-center justify-center text-on-surface hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        remove
                      </span>
                    </button>
                    <span className="w-7 text-center font-label text-label-sm text-on-surface tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.key, 1)}
                      aria-label={`增加 ${item.name} 數量`}
                      className="w-9 h-9 flex items-center justify-center text-on-surface hover:text-primary"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  共 {totalCount} 項 · 入座後出示給店員即可
                </span>
                <span className="font-label text-headline-md text-primary tabular-nums">
                  NT$ {totalAmount}
                </span>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={onClear}
                  className="min-h-[44px] px-4 rounded-md bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface font-body text-body-sm transition-colors"
                >
                  清空筆記
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 min-h-[44px] rounded-md bg-primary text-on-primary font-body text-label-md hover:bg-primary-container transition-colors"
                >
                  完成確認
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
