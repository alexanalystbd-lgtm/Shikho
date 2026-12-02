import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  Download,
  ShieldCheck,
  BookOpen,
  Layers,
  PackageCheck,
} from 'lucide-react';
import { CheckoutBundle, ProductItem } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface CheckoutDrawerProps {
  open: boolean;
  product: ProductItem | null;
  bundle?: CheckoutBundle | null;
  onClose: () => void;
}

export const CartDrawer: React.FC<CheckoutDrawerProps> = ({
  open,
  product,
  bundle = null,
  onClose,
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
    purchasedProduct: ProductItem | null;
    purchasedBundle: CheckoutBundle | null;
    total: number;
  } | null>(null);

  useEffect(() => {
    if (open) {
      setOrderCompleted(null);
    }
  }, [open, product?.id, bundle?.id]);

  if (!open || (!product && !bundle)) return null;

  const isBundleMode = Boolean(bundle);
  const subtotal = bundle ? bundle.bundlePrice : product!.price;
  const originalCompare = bundle
    ? bundle.originalTotalPrice
    : product!.originalPrice;
  const bundleSavings = Math.max(0, originalCompare - subtotal);
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'EXPOSE10') {
      setDiscountApplied(true);
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim()) return;

    const orderId = `EXP-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCompleted({
      orderId,
      purchasedProduct: bundle ? null : product,
      purchasedBundle: bundle ?? null,
      total,
    });
  };

  const triggerSamplePdfDownload = (item: ProductItem) => {
    const content = [
      `EXPOSE EDUCATIONAL PLATFORM — DIGITAL HANDNOTE & PDF`,
      `Title: ${item.title}`,
      `Class/Level: ${item.classLabel}`,
      `Author: ${item.author}`,
      `Format: PDF (${item.pages} pages, ${item.fileSize})`,
      ``,
      `Summary:`,
      item.description,
      ``,
      `Included Chapters:`,
      ...item.chapters.map((ch, i) => `  ${i + 1}. ${ch}`),
      ``,
      `Thank you for studying with Expose!`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.id}-full-edition.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const triggerBundlePackDownload = (boughtBundle: CheckoutBundle) => {
    const content = [
      `EXPOSE EDUCATIONAL PLATFORM — COMPLETE NOTES BUNDLE`,
      `Bundle: ${boughtBundle.title}`,
      `Included Items: ${boughtBundle.products.length}`,
      `Total Pages: ${boughtBundle.products.reduce((s, p) => s + p.pages, 0)}`,
      ``,
      ...boughtBundle.products.flatMap((item, idx) => [
        `--------------------------------------------------`,
        `[${idx + 1}] ${item.title} (${item.pages} pages, ${item.fileSize})`,
        `Author: ${item.author}`,
        `Chapters:`,
        ...item.chapters.map((ch, ci) => `   ${ci + 1}. ${ch}`),
        ``,
      ]),
      ...(boughtBundle.bonusItems && boughtBundle.bonusItems.length > 0
        ? [
            `Bonus Materials Included:`,
            ...boughtBundle.bonusItems.map((b) => `  * ${b}`),
            ``,
          ]
        : []),
      `Thank you for studying with Expose!`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${boughtBundle.id}-complete-bundle.txt`;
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
                : isBundleMode
                  ? t('নোটস বান্ডিল চেকআউট', 'Notes Bundle Checkout')
                  : t('তাৎক্ষণিক চেকআউট', 'Instant Buy Now Checkout')}
            </h2>
            <p className="text-xs text-[#5A5F76]">
              {orderCompleted
                ? t(
                    'তাৎক্ষণিক পিডিএফ হ্যান্ডনোট ডাউনলোড আনলক হয়েছে',
                    'Instant PDF handnote download unlocked',
                  )
                : isBundleMode
                  ? t(
                      'অর্ডার সম্পন্ন হলেই বান্ডিলের সবগুলো নোট ডাউনলোড করতে পারবেন',
                      'All bundled notes unlock immediately after checkout',
                    )
                  : t(
                      'অর্ডার সম্পন্ন হলেই সম্পূর্ণ ডিজিটাল পিডিএফ পেয়ে যাবেন',
                      'Full digital PDF unlocked immediately after payment',
                    )}
            </p>
          </div>
          <button
            type="button"
            aria-label={t('চেকআউট বন্ধ করুন', 'Close checkout')}
            onClick={() => {
              setOrderCompleted(null);
              onClose();
            }}
            className="p-2 rounded-lg text-slate-500 hover:bg-[#FDF2F8] hover:text-[#C02080] transition-colors cursor-pointer"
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

              {orderCompleted.purchasedBundle ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#1F243D]">
                      {t(
                        `বান্ডিলের অন্তর্ভুক্ত নোটসমূহ (${orderCompleted.purchasedBundle.products.length}টি)`,
                        `Included Bundle Notes (${orderCompleted.purchasedBundle.products.length})`,
                      )}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        triggerBundlePackDownload(orderCompleted.purchasedBundle!)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C02080] hover:bg-[#9E1667] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{t('সব একসাথে', 'Download All')}</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {orderCompleted.purchasedBundle.products.map((item) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-xl border border-[#E2E8F0] flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[#1F243D] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#5A5F76] tabular-nums">
                            {item.pages} {t('পৃষ্ঠা', 'pages')} · {item.fileSize}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => triggerSamplePdfDownload(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{t('ডাউনলোড', 'Download')}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                orderCompleted.purchasedProduct && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-[#1F243D]">
                      {t('আপনার ডিজিটাল হ্যান্ডনোট ও পিডিএফ', 'Your Digital Handnote & PDF')}
                    </h3>
                    <div className="p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1F243D] truncate">
                          {orderCompleted.purchasedProduct.title}
                        </p>
                        <p className="text-xs text-[#5A5F76]">
                          {orderCompleted.purchasedProduct.pages} {t('পৃষ্ঠা', 'pages')} ·{' '}
                          {orderCompleted.purchasedProduct.fileSize}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          triggerSamplePdfDownload(orderCompleted.purchasedProduct!)
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors shrink-0 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t('ডাউনলোড', 'Download')}</span>
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            <>
              {/* Selected Bundle or Single Product Card */}
              {bundle ? (
                <div className="p-4 rounded-xl border border-[#DCEBFA] bg-[#F8FAFC] space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-[11px] font-bold text-[#C02080] inline-flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" />
                        <span>
                          {bundle.isCustom
                            ? t('কাস্টম নোটস বান্ডিল', 'Custom Notes Bundle')
                            : t('নোটস বান্ডিল', 'Notes Bundle')}
                          {' · '}
                          {bundle.products.length} {t('টি ই-বুক', 'Items')}
                        </span>
                      </p>
                      <p className="text-sm font-bold text-[#1E2557] leading-snug">
                        {bundle.title}
                      </p>
                    </div>
                    <span className="text-base font-extrabold text-[#2540C8] tabular-nums shrink-0">
                      ৳{bundle.bundlePrice}
                    </span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
                    {bundle.products.map((item) => (
                      <div key={item.id} className="flex items-center gap-2.5">
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-9 h-11 object-cover rounded-md border border-[#E2E8F0] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#1E2557] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#5A5F76] tabular-nums">
                            {item.pages} {t('পৃষ্ঠা', 'pages')} · {item.fileSize}
                          </p>
                        </div>
                        <span className="text-[11px] text-[#5A5F76] line-through tabular-nums">
                          ৳{item.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  {bundle.bonusItems && bundle.bonusItems.length > 0 && (
                    <div className="pt-2 border-t border-[#E2E8F0] text-[11px] text-[#16A34A] font-semibold flex items-center gap-1.5">
                      <PackageCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {t(
                          `+ ${bundle.bonusItems.length}টি ফ্রি বোনাস নোট অন্তর্ভুক্ত`,
                          `+ ${bundle.bonusItems.length} free bonus study sheets included`,
                        )}
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                product && (
                  <div className="p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] flex items-center gap-3.5">
                    <img
                      src={product.image}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-20 object-cover rounded-lg bg-slate-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-[11px] font-bold text-[#C02080] truncate">
                        {product.type} · {product.classLabel}
                      </p>
                      <p className="text-sm font-bold text-[#1E2557] leading-snug line-clamp-2">
                        {product.title}
                      </p>
                      <div className="flex items-center justify-between pt-0.5 text-xs">
                        <span className="inline-flex items-center gap-1 text-[#5A5F76] tabular-nums">
                          <BookOpen className="w-3.5 h-3.5 text-[#2540C8]" />
                          {product.pages} {t('পৃষ্ঠা', 'pages')} · {product.fileSize}
                        </span>
                        <span className="text-sm font-extrabold text-[#2540C8] tabular-nums">
                          ৳{product.price}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              )}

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
                  className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-[#C02080] text-slate-800 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t('প্রয়োগ করুন', 'Apply')}
                </button>
              </div>

              {/* Checkout Form */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="space-y-3 pt-2 border-t border-slate-200"
              >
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
                          : 'border-slate-200 text-slate-600 hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40'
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

        {!orderCompleted && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1 text-sm">
              {isBundleMode && bundleSavings > 0 && (
                <div className="flex justify-between text-[#16A34A] text-xs font-semibold">
                  <span>{t('বান্ডিল সাশ্রয়', 'Bundle Savings')}</span>
                  <span className="tabular-nums">-৳{bundleSavings}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>
                  {isBundleMode
                    ? t('বান্ডিল মূল্য', 'Bundle Price')
                    : t('বইয়ের মূল্য', 'Ebook Price')}
                </span>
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
              className="w-full py-3 rounded-lg bg-[#C02080] hover:bg-[#9E1667] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>
                {isBundleMode
                  ? t(
                      'অর্ডার সম্পন্ন করুন ও বান্ডিল ডাউনলোড করুন',
                      'Complete Order & Download Bundle',
                    )
                  : t(
                      'অর্ডার সম্পন্ন করুন ও পিডিএফ ডাউনলোড করুন',
                      'Complete Order & Download PDF',
                    )}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
