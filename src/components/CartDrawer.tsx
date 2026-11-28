import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import { ProductItem } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
}) => {
  const { t } = useLanguage();
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'card'>('bkash');
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState<{
    orderId: string;
    purchasedItems: CartEntry[];
    total: number;
  } | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'EXPOSE10') {
      setDiscountApplied(true);
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim() || items.length === 0) return;

    const orderId = `EXP-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCompleted({
      orderId,
      purchasedItems: [...items],
      total,
    });
    onClearCart();
  };

  const triggerSamplePdfDownload = (product: ProductItem) => {
    const content = [
      `EXPOSE EDUCATIONAL PLATFORM — DIGITAL HANDNOTE & PDF`,
      `Title: ${product.title}`,
      `Class/Level: ${product.classLabel}`,
      `Author: ${product.author}`,
      `Format: PDF (${product.pages} pages, ${product.fileSize})`,
      ``,
      `Summary:`,
      product.description,
      ``,
      `Included Chapters:`,
      ...product.chapters.map((ch, i) => `  ${i + 1}. ${ch}`),
      ``,
      `Thank you for studying with Expose!`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.id}-handnote-preview.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const paymentLabels: Record<'bkash' | 'nagad' | 'card', { bn: string; en: string }> = {
    bkash: { bn: 'বিকাশ', en: 'bKash' },
    nagad: { bn: 'নগদ', en: 'Nagad' },
    card: { bn: 'কার্ড', en: 'Card' },
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1F243D]">
              {orderCompleted
                ? t('অর্ডার নিশ্চিত হয়েছে', 'Order Confirmed')
                : t('আপনার স্টাডি কার্ট', 'Your Study Cart')}
            </h2>
            <p className="text-xs text-[#5A5F76]">
              {orderCompleted
                ? t(
                    'তাৎক্ষণিক পিডিএফ হ্যান্ডনোট ডাউনলোড আনলক হয়েছে',
                    'Instant PDF handnote downloads unlocked',
                  )
                : t(
                    'অর্ডার সম্পন্ন হলেই ডিজিটাল পিডিএফ ও হ্যান্ডনোট পেয়ে যাবেন',
                    'Digital PDFs & class handnotes delivered immediately',
                  )}
            </p>
          </div>
          <button
            type="button"
            aria-label={t('কার্ট বন্ধ করুন', 'Close cart')}
            onClick={() => {
              setOrderCompleted(null);
              onClose();
            }}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {orderCompleted ? (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-emerald-900">
                    {t(
                      `অর্ডার #${orderCompleted.orderId} নিশ্চিত হয়েছে`,
                      `Order #${orderCompleted.orderId} Confirmed`,
                    )}
                  </p>
                  <p className="text-xs text-emerald-700 mt-1">
                    {t(
                      `${customerEmail} ঠিকানায় রসিদ পাঠানো হয়েছে। মোট পরিশোধ: ৳${orderCompleted.total}`,
                      `Receipt sent to ${customerEmail}. Total paid: ৳${orderCompleted.total}`,
                    )}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#1F243D]">
                  {t('আপনার ডিজিটাল হ্যান্ডনোট ও পিডিএফ', 'Your Digital Handnotes & PDFs')}
                </h3>
                {orderCompleted.purchasedItems.map(({ product }) => (
                  <div
                    key={product.id}
                    className="p-3.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1F243D] truncate">
                        {product.title}
                      </p>
                      <p className="text-xs text-[#5A5F76]">
                        {product.pages} {t('পৃষ্ঠা', 'pages')} · {product.fileSize}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => triggerSamplePdfDownload(product)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t('ডাউনলোড', 'Download')}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm font-medium text-slate-700">
                {t('আপনার কার্ট বর্তমানে খালি।', 'Your cart is currently empty.')}
              </p>
              <p className="text-xs text-[#5A5F76]">
                {t(
                  'শুরু করতে শ্রেণিভিত্তিক হ্যান্ডনোট, এইচএসসি গাইড বা বিসিএস পিডিএফ যোগ করুন।',
                  'Add class-wise handnotes, HSC guides, or BCS PDFs to get started.',
                )}
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="p-3 rounded-xl border border-[#E2E8F0] flex items-center gap-3.5"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      className="w-14 h-18 object-cover rounded-lg bg-slate-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#1F243D] truncate">
                        {product.title}
                      </p>
                      <p className="text-xs text-[#5A5F76]">
                        {product.type} · {product.classLabel}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-bold text-[#2540C8] tabular-nums">
                          ৳{product.price * quantity}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={t('পরিমাণ কমান', 'Decrease quantity')}
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="w-7 h-7 rounded-md border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-semibold w-5 text-center tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={t('পরিমাণ বাড়ান', 'Increase quantity')}
                            onClick={() => onUpdateQty(product.id, 1)}
                            className="w-7 h-7 rounded-md border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={t('আইটেম সরান', 'Remove item')}
                            onClick={() => onRemove(product.id)}
                            className="w-7 h-7 rounded-md text-rose-500 hover:bg-rose-50 flex items-center justify-center ml-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder={t('প্রোমো কোড (EXPOSE10 দিন)', 'Promo code (try EXPOSE10)')}
                  className="flex-1 px-3 py-2 text-sm rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold cursor-pointer"
                >
                  {t('প্রয়োগ করুন', 'Apply')}
                </button>
              </div>

              {/* Checkout Form */}
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-2 border-t border-slate-200">
                <h3 className="text-sm font-bold text-[#1F243D]">
                  {t('শিক্ষার্থীর চেকআউট তথ্য', 'Student Checkout Details')}
                </h3>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t('পূর্ণ নাম *', 'Full Name *')}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                />
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder={t('পিডিএফ পাওয়ার জন্য ইমেইল *', 'Email for PDF Delivery *')}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder={t('মোবাইল নম্বর (01XXXXXXXXX) *', 'Mobile Number (01XXXXXXXXX) *')}
                  className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                />

                <div className="grid grid-cols-3 gap-2 pt-1">
                  {(['bkash', 'nagad', 'card'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'border-[#2540C8] bg-[#EEF5FF] text-[#2540C8]'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {t(paymentLabels[method].bn, paymentLabels[method].en)}
                    </button>
                  ))}
                </div>
              </form>
            </>
          )}
        </div>

        {!orderCompleted && items.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>{t('সাবটোটাল', 'Subtotal')}</span>
                <span className="tabular-nums">৳{subtotal}</span>
              </div>
              {discountApplied && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>{t('প্রোমো (EXPOSE10)', 'Promo (EXPOSE10)')}</span>
                  <span className="tabular-nums">-৳{discount}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#1F243D] pt-1">
                <span>{t('মোট পরিশোধযোগ্য', 'Total Payable')}</span>
                <span className="tabular-nums">৳{total}</span>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3 rounded-lg bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t('অর্ডার সম্পন্ন করুন ও পিডিএফ ডাউনলোড করুন', 'Complete Order & Download PDF')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
