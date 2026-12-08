import React, { useEffect, useState } from 'react';
import {
  BROTH_RICHNESS_OPTIONS,
  MenuItem,
  NOODLE_FIRMNESS_OPTIONS,
} from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface DishModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToMemo: (payload: {
    item: MenuItem;
    quantity: number;
    firmness?: string;
    richness?: string;
    note?: string;
  }) => void;
}

export const DishModal: React.FC<DishModalProps> = ({
  item,
  onClose,
  onAddToMemo,
}) => {
  const [firmness, setFirmness] = useState<string>('偏硬');
  const [richness, setRichness] = useState<string>('標準');
  const [note, setNote] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (item) {
      setFirmness('偏硬');
      setRichness('標準');
      setNote('');
      setQuantity(1);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToMemo({
      item,
      quantity,
      firmness: item.customizable ? firmness : undefined,
      richness: item.customizable ? richness : undefined,
      note: note.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="w-full max-w-md bg-surface-container-low border border-outline-variant rounded-t-xl sm:rounded-xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {item.imageUrl && (
          <div className="relative aspect-video bg-surface-container shrink-0">
            <ResilientImage
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉視窗"
              className="absolute top-3 right-3 w-10 h-10 rounded-full bg-surface/85 border border-outline-variant text-on-surface flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-gutter-xl flex flex-col gap-gutter-lg overflow-y-auto">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm">
                <h2 id="dish-modal-title" className="font-headline text-headline-md text-on-surface">
                  {item.name}
                </h2>
                {item.noodleType && (
                  <span className="font-label text-label-sm text-primary shrink-0">
                    {item.noodleType}
                  </span>
                )}
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                {item.description}
              </p>
            </div>
            {!item.imageUrl && (
              <button
                type="button"
                onClick={onClose}
                aria-label="關閉視窗"
                className="w-10 h-10 rounded-sm bg-surface-container border border-outline-variant text-on-surface flex items-center justify-center hover:border-primary shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-between py-2 border-y border-outline-variant">
            <span className="font-body text-body-sm text-on-surface-variant">單品售價</span>
            <span className="font-label text-title-md text-primary tabular-nums">
              NT$ {item.price}
            </span>
          </div>

          {item.customizable && (
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-body text-body-sm text-on-surface font-medium">
                  麵條硬度
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {NOODLE_FIRMNESS_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFirmness(option)}
                      className={`min-h-[40px] px-2 py-1.5 rounded-sm font-body text-body-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        firmness === option
                          ? 'bg-primary text-on-primary font-bold'
                          : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-body text-body-sm text-on-surface font-medium">
                  湯頭濃淡
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {BROTH_RICHNESS_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setRichness(option)}
                      className={`min-h-[40px] px-2 py-1.5 rounded-sm font-body text-body-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        richness === option
                          ? 'bg-primary text-on-primary font-bold'
                          : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="dish-note-input"
              className="font-body text-body-sm text-on-surface font-medium"
            >
              客製備註（選填）
            </label>
            <input
              id="dish-note-input"
              type="text"
              maxLength={40}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="例如：不加蔥、蒜泥少許"
              className="w-full h-11 px-3 rounded-sm bg-surface-container border border-outline-variant text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-center gap-gutter-md pt-1">
            <div className="flex items-center border border-outline-variant rounded-md bg-surface-container shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="減少數量"
                className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  remove
                </span>
              </button>
              <span className="w-8 text-center font-label text-label-md text-on-surface tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="增加數量"
                className="w-11 h-11 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 min-h-[44px] bg-primary text-on-primary font-body text-label-md px-4 py-2.5 rounded-md hover:bg-primary-container transition-colors duration-150 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              加入點餐筆記 · NT$ {item.price * quantity}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
