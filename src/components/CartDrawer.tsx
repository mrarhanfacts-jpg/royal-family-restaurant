import { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from 'lucide-react';
import type { MenuItem } from '../data/restaurantData';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  entries,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [orderType, setOrderType] = useState<'Dine-In Pre-Order' | 'Takeaway Pickup'>(
    'Dine-In Pre-Order'
  );
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
  const totalCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleSubmitDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!guestName.trim() || guestName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const cleanDigits = guestPhone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    const refId = `RFR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Order Tray"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#C99E46]/25 bg-[#140F0B] text-[#F6F0E6] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#C99E46]/20 px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-[#C99E46]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold">
              Your Order Tray ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tray"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99E46]/30 text-[#CBBBA6] hover:text-[#F6F0E6] hover:border-[#C99E46] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submittedRef ? (
            <div className="rounded-xl border border-[#C99E46]/35 bg-[#1C140E] p-6 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#C99E46]" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold text-[#F6F0E6]">
                Demo Order Summary Saved
              </h3>
              <p className="text-sm text-[#CBBBA6] leading-relaxed">
                Reference <span className="font-semibold text-[#F6F0E6]">{submittedRef}</span> for{' '}
                <span className="text-[#F6F0E6]">{guestName}</span> ({orderType}).
              </p>
              <p className="text-xs text-[#9E8B74] leading-relaxed border-t border-[#C99E46]/15 pt-4">
                Demo preview mode: Online ordering is not connected to a live kitchen POS yet.
                Please call or visit the restaurant to place an active order.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setGuestName('');
                  setGuestPhone('');
                  onClose();
                }}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#C99E46] px-5 py-2.5 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
              >
                Back to Menu
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-3">
              <ShoppingBag className="h-10 w-10 text-[#C99E46]/50" aria-hidden="true" />
              <p className="font-display text-2xl text-[#F6F0E6]">Your tray is empty</p>
              <p className="max-w-xs text-sm text-[#CBBBA6]">
                Add starters, curries, breads, or beverages from the menu to estimate your meal
                total or test a demo order.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b border-[#C99E46]/15 pb-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-medium text-[#F6F0E6]">{item.name}</h3>
                    <p className="text-xs text-[#9E8B74]">
                      {item.category} · {item.dietary}
                    </p>
                    <p className="text-sm font-semibold text-[#C99E46] tabular-nums">
                      ₹{item.price * quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-full border border-[#C99E46]/30 bg-[#1C140E]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="flex h-9 w-9 items-center justify-center text-[#CBBBA6] hover:text-[#F6F0E6] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[24px] text-center text-sm font-semibold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="flex h-9 w-9 items-center justify-center text-[#CBBBA6] hover:text-[#F6F0E6] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[#9E8B74] hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {entries.length > 0 && !submittedRef && (
          <form
            onSubmit={handleSubmitDemoOrder}
            className="border-t border-[#C99E46]/20 bg-[#1A130E] px-6 py-5 space-y-4"
          >
            <div className="flex items-center justify-between text-base">
              <span className="text-[#CBBBA6]">Estimated Sample Total</span>
              <span className="font-display text-2xl font-semibold text-[#C99E46] tabular-nums">
                ₹{subtotal}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['Dine-In Pre-Order', 'Takeaway Pickup'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setOrderType(type)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    orderType === type
                      ? 'border-[#C99E46] bg-[#C99E46]/15 text-[#F6F0E6]'
                      : 'border-[#C99E46]/20 text-[#CBBBA6] hover:border-[#C99E46]/40'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your Name"
                aria-label="Your Name"
                className="w-full rounded-lg border border-[#C99E46]/25 bg-[#0F0B08] px-3 py-2 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
              />
              <input
                type="tel"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="Mobile Number"
                aria-label="Mobile Number"
                className="w-full rounded-lg border border-[#C99E46]/25 bg-[#0F0B08] px-3 py-2 text-sm text-[#F6F0E6] placeholder-[#8E7C66] focus:border-[#C99E46] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#C99E46] px-5 py-3 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
            >
              Submit Demo Order Request
            </button>
            <p className="text-[11px] text-center text-[#9E8B74]">
              Demo cart preview — prices &amp; ordering require live backend activation.
            </p>
          </form>
        )}
      </aside>
    </div>
  );
}
