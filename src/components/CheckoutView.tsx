import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Link2,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { ProductItem } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';
import { EbookCover } from './EbookCover';

interface CheckoutViewProps {
  product: ProductItem;
  onBack: () => void;
  onViewDetails: (product: ProductItem) => void;
  onBrowseEbooks: () => void;
  onOpenLegal: (topic: string) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  product,
  onBack,
  onViewDetails,
  onBrowseEbooks,
  onOpenLegal,
}) => {
  const { t } = useLanguage();

  const [orderId] = useState(
    () => `EXP${Math.floor(10000000 + Math.random() * 89999999)}`,
  );
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'other'>('bkash');
  const [otherSubMethod, setOtherSubMethod] = useState<'nagad' | 'rocket' | 'card'>('nagad');
  const [saveBkashNumber, setSaveBkashNumber] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [copiedOrderId, setCopiedOrderId] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const subtotal = product.price;
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleCopyOrderId = () => {
    try {
      navigator.clipboard?.writeText(orderId);
    } catch {
      // ignore clipboard errors in restricted frames
    }
    setCopiedOrderId(true);
    window.setTimeout(() => setCopiedOrderId(false), 2000);
  };

  const handleCopyPaymentLink = () => {
    const shareUrl = `${window.location.origin}/?checkout=${encodeURIComponent(product.id)}&order=${orderId}`;
    try {
      navigator.clipboard?.writeText(shareUrl);
    } catch {
      // ignore clipboard errors in restricted frames
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2200);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'EXPOSE10') {
      setDiscountApplied(true);
    }
  };

  const handleDownloadPdf = () => {
    const content = [
      `EXPOSE EDUCATIONAL PLATFORM — VERIFIED DIGITAL EBOOK`,
      `Order ID: ${orderId}`,
      `Title: ${product.title}`,
      `Class/Level: ${product.classLabel}`,
      `Author: ${product.author}`,
      `Format: PDF (${product.pages} pages, ${product.fileSize})`,
      `Paid Amount: ৳${total}`,
      ``,
      `Summary:`,
      product.description,
      ``,
      `Included Chapters:`,
      ...product.chapters.map((ch, i) => `  ${i + 1}. ${ch}`),
      ``,
      `Thank you for learning with Expose!`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.id}-${orderId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeMethodLabel =
    paymentMethod === 'bkash'
      ? t('বিকাশ (bKash)', 'bKash')
      : otherSubMethod === 'nagad'
        ? t('নগদ (Nagad)', 'Nagad')
        : otherSubMethod === 'rocket'
          ? t('রকেট (Rocket)', 'Rocket')
          : t('কার্ড (Visa / Mastercard)', 'Card (Visa / Mastercard)');

  return (
    <div className="bg-white min-h-[calc(100vh-4rem)] py-6 sm:py-9 px-4 sm:px-6">
      <div className="max-w-[960px] mx-auto space-y-6 sm:space-y-8">
        {/* Top Back Link */}
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#475569] hover:text-[#10A352] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('বইয়ের পেজে ফিরে যান', 'Back to Book Details')}</span>
          </button>
        </div>

        {/* Centered 2-Step Checkout Progress Stepper */}
        <div
          aria-label={t('অর্ডার ধাপসমূহ', 'Checkout Steps')}
          className="flex items-start justify-center gap-2 sm:gap-4"
        >
          {/* Step 1: Order Confirmation */}
          <div className="flex flex-col items-center text-center min-w-[96px]">
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#10A352] text-white flex items-center justify-center shadow-xs">
              <Check className="w-4 h-4 stroke-[2.8]" />
            </span>
            <span className="text-[11px] sm:text-xs font-semibold text-[#334155] mt-1.5 whitespace-nowrap">
              {t('অর্ডার কনফার্মেশন', 'Order Confirmation')}
            </span>
          </div>

          <div
            aria-hidden="true"
            className={`mt-3.5 sm:mt-4 w-16 sm:w-28 border-t-2 border-dashed ${
              isPaid ? 'border-[#10A352]' : 'border-[#CBD5E1]'
            }`}
          />

          {/* Step 2: Payment */}
          <div className="flex flex-col items-center text-center min-w-[96px]">
            {isPaid ? (
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#10A352] text-white flex items-center justify-center shadow-xs">
                <Check className="w-4 h-4 stroke-[2.8]" />
              </span>
            ) : (
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-[#10A352] bg-white text-[#10A352] flex items-center justify-center">
                <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
            )}
            <span className="text-[11px] sm:text-xs font-bold text-[#1E293B] mt-1.5 whitespace-nowrap">
              {t('পেমেন্ট', 'Payment')}
            </span>
          </div>
        </div>

        {isPaid ? (
          /* Payment Success & Instant PDF Download View */
          <div className="max-w-xl mx-auto rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4]/60 p-6 sm:p-8 text-center space-y-5 shadow-xs">
            <div className="w-14 h-14 rounded-full bg-[#10A352] text-white flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1.5">
              <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#14532D]">
                {t('পেমেন্ট সফলভাবে সম্পন্ন হয়েছে!', 'Payment Completed Successfully!')}
              </h1>
              <p className="text-xs sm:text-sm text-[#334155]">
                {t(
                  `অর্ডার আইডি ${orderId} · মাধ্যম: ${activeMethodLabel} · পরিশোধিত: ৳${total}`,
                  `Order ID ${orderId} · Method: ${activeMethodLabel} · Paid: ৳${total}`,
                )}
              </p>
            </div>

            <div className="rounded-xl bg-white border border-[#E2E8F0] p-4 flex items-center gap-3.5 text-left">
              <div className="w-14 aspect-[3/4] rounded-lg overflow-hidden shadow-xs shrink-0">
                <EbookCover product={product} />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="text-sm font-bold text-[#1E2557] truncate">
                  {product.title}
                </p>
                <p className="text-xs text-[#64748B]">
                  {t('পিডিএফ', 'PDF')} · {product.pages} {t('পৃষ্ঠা', 'pages')} · {product.fileSize}
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="px-4 py-2.5 rounded-xl bg-[#10A352] hover:bg-[#0D8B45] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>{t('ডাউনলোড করুন', 'Download PDF')}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onBrowseEbooks}
                className="px-5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#1E2557] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                {t('আরও ই-বুক দেখুন', 'Browse More Ebooks')}
              </button>
            </div>
          </div>
        ) : (
          /* 2-Column Bill Summary & Payment Method Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
            {/* Left Column: Bill Details */}
            <section
              aria-label={t('বিলের বিবরণ', 'Bill Details')}
              className="lg:col-span-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="font-display text-base sm:text-lg font-extrabold text-[#1E293B]">
                  {t('বিলের বিবরণ', 'Bill Details')}
                </h1>

                <div className="inline-flex items-center gap-1.5 text-xs text-[#64748B] tabular-nums">
                  <span>{t('অর্ডার আইডি:', 'Order ID:')}</span>
                  <span className="font-semibold text-[#1E293B]">{orderId}</span>
                  <button
                    type="button"
                    onClick={handleCopyOrderId}
                    aria-label={t('অর্ডার আইডি কপি করুন', 'Copy order ID')}
                    className="p-1 rounded-md text-[#64748B] hover:text-[#10A352] hover:bg-[#F0FDF4] transition-colors cursor-pointer"
                  >
                    {copiedOrderId ? (
                      <Check className="w-3.5 h-3.5 text-[#10A352]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Selected Ebook Green-Outlined Box */}
              <div className="rounded-xl border border-[#10A352]/75 bg-white p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 aspect-[3/4] rounded-lg overflow-hidden shadow-xs shrink-0">
                    <EbookCover product={product} />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="font-display text-sm font-bold text-[#1E293B] leading-snug line-clamp-2">
                      {product.title}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      {t('পিডিএফ', 'PDF')} · {product.pages} {t('পৃষ্ঠা', 'p')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onViewDetails(product)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#10A352] hover:underline cursor-pointer pt-0.5"
                    >
                      <span>{t('বিস্তারিত দেখো', 'View Details')}</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <span className="text-sm sm:text-base font-bold text-[#1E293B] tabular-nums shrink-0">
                  ৳{product.price}
                </span>
              </div>

              {/* Optional Collapsible Promo Code */}
              <div className="text-xs">
                {!showPromoInput && !discountApplied ? (
                  <button
                    type="button"
                    onClick={() => setShowPromoInput(true)}
                    className="font-semibold text-[#10A352] hover:underline cursor-pointer"
                  >
                    {t('প্রোমো কোড যোগ করুন', 'Have a promo code?')}
                  </button>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder={t('কোড লিখুন (EXPOSE10)', 'Enter code (EXPOSE10)')}
                      className="flex-1 px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs focus:outline-none focus:ring-2 focus:ring-[#10A352]/40"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-[#F1F5F9] hover:bg-[#10A352] text-[#1E293B] hover:text-white font-semibold transition-colors cursor-pointer"
                    >
                      {t('প্রয়োগ', 'Apply')}
                    </button>
                  </form>
                )}
              </div>

              {/* Subtotal & Final Payable */}
              <div className="pt-4 border-t border-[#E2E8F0] space-y-3">
                {discountApplied && (
                  <div className="flex items-center justify-between text-xs font-semibold text-[#10A352]">
                    <span>{t('প্রোমো ছাড় (EXPOSE10)', 'Promo Discount (EXPOSE10)')}</span>
                    <span className="tabular-nums">-৳{discount}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-sm sm:text-base">
                  <span className="font-bold text-[#1E293B]">
                    {t('সর্বমোট', 'Total')}{' '}
                    <span className="text-xs font-normal text-[#64748B]">
                      {t('(ভ্যাট সহ)', '(Incl. VAT)')}
                    </span>
                  </span>
                  <span className="font-extrabold text-[#1E293B] tabular-nums">
                    ৳{total}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between text-sm">
                  <span className="font-medium text-[#475569]">
                    {t('এখন পরিশোধ', 'Payable Now')}
                  </span>
                  <span className="font-extrabold text-[#1E293B] text-base tabular-nums">
                    ৳{total}
                  </span>
                </div>
              </div>
            </section>

            {/* Right Column: Payment Method Selector */}
            <section
              aria-label={t('পেমেন্ট মেথড সিলেক্ট করুন', 'Select Payment Method')}
              className="lg:col-span-6 space-y-3.5"
            >
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#1E293B]">
                {t('পেমেন্ট মেথড সিলেক্ট করুন', 'Select Payment Method')}
              </h2>

              {/* Payment Method 1: bKash */}
              <button
                type="button"
                onClick={() => setPaymentMethod('bkash')}
                className={`w-full rounded-xl border bg-white px-4 py-3.5 flex items-center justify-between gap-3 transition-all cursor-pointer ${
                  paymentMethod === 'bkash'
                    ? 'border-[#10A352] ring-1 ring-[#10A352]/20 shadow-xs'
                    : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                }`}
              >
                <span className="inline-flex items-center gap-3">
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'bkash'
                        ? 'border-[#10A352]'
                        : 'border-[#94A3B8]'
                    }`}
                  >
                    {paymentMethod === 'bkash' && (
                      <span className="w-2 h-2 rounded-full bg-[#10A352]" />
                    )}
                  </span>
                  <span className="text-sm font-bold text-[#1E293B]">
                    {t('বিকাশ', 'bKash')}
                  </span>
                </span>

                {/* bKash Payment Logo Badge */}
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#F3D1E2] bg-white">
                  <span className="text-[11px] font-bold text-[#E2136E] tracking-tight">
                    bKash
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  >
                    <polygon points="3,5 12,12 7,19" fill="#E2136E" />
                    <polygon points="12,12 20,7 16,17" fill="#D12053" />
                    <polygon points="7,19 16,17 12,12" fill="#F472B6" />
                  </svg>
                  <span className="text-[10px] font-semibold text-[#64748B]">
                    Payment
                  </span>
                </span>
              </button>

              {/* Save bKash Phone Number Checkbox */}
              {paymentMethod === 'bkash' && (
                <label className="inline-flex items-center gap-2 text-xs text-[#334155] cursor-pointer select-none pl-0.5">
                  <input
                    type="checkbox"
                    checked={saveBkashNumber}
                    onChange={(e) => setSaveBkashNumber(e.target.checked)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                      saveBkashNumber
                        ? 'bg-[#10A352] border-[#10A352] text-white'
                        : 'bg-white border-[#CBD5E1]'
                    }`}
                  >
                    {saveBkashNumber && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span>
                    {t('বিকাশ ফোন নাম্বারটি সেভ করুন', 'Save this bKash phone number')}
                  </span>
                </label>
              )}

              {/* Payment Method 2: Other Payment Methods */}
              <div
                className={`rounded-xl border bg-white transition-all ${
                  paymentMethod === 'other'
                    ? 'border-[#10A352] ring-1 ring-[#10A352]/20 shadow-xs'
                    : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setPaymentMethod('other')}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer text-left"
                >
                  <span className="inline-flex items-center gap-3">
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        paymentMethod === 'other'
                          ? 'border-[#10A352]'
                          : 'border-[#94A3B8]'
                      }`}
                    >
                      {paymentMethod === 'other' && (
                        <span className="w-2 h-2 rounded-full bg-[#10A352]" />
                      )}
                    </span>
                    <span className="text-sm font-semibold text-[#334155]">
                      {t('অন্যান্য পেমেন্ট মাধ্যম', 'Other Payment Methods')}
                    </span>
                  </span>

                  {/* Mini 2x2 Gateway Icons (Nagad, Rocket, VISA, Mastercard) */}
                  <div className="grid grid-cols-2 gap-1 text-[8px] font-extrabold leading-none">
                    <span className="px-1.5 py-0.5 rounded bg-[#FFF7ED] text-[#EA580C] text-center">
                      নগদ
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#FAF5FF] text-[#7E22CE] text-center">
                      রকেট
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8] text-center">
                      VISA
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#FEF2F2] text-[#DC2626] text-center">
                      MC
                    </span>
                  </div>
                </button>

                {paymentMethod === 'other' && (
                  <div className="px-4 pb-3.5 pt-1 flex flex-wrap items-center gap-2 border-t border-[#F1F5F9]">
                    {(
                      [
                        { id: 'nagad', bn: 'নগদ (Nagad)', en: 'Nagad' },
                        { id: 'rocket', bn: 'রকেট (Rocket)', en: 'Rocket' },
                        { id: 'card', bn: 'ভিসা / মাস্টারকার্ড', en: 'Visa / Mastercard' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOtherSubMethod(opt.id)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                          otherSubMethod === opt.id
                            ? 'bg-[#F0FDF4] border-[#10A352] text-[#15803D]'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-[#CBD5E1]'
                        }`}
                      >
                        {t(opt.bn, opt.en)}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Agent Helpline Box (Warm Peach) */}
              <a
                href="tel:+8801700000866"
                className="rounded-xl bg-[#FFF6EA] border border-[#FCE1BE] px-4 py-3 flex items-center gap-3 hover:bg-[#FEF0DC] transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/80 text-[#D97706] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-[#9A5B13]">
                    {t('এজেন্টের সহায়তা নিতে', 'Need help from an agent?')}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#78350F] tabular-nums">
                    {t('ফোন করুন 01700-000866 নম্বরে', 'Call 01700-000866')}
                  </p>
                </div>
              </a>

              {/* Share Payment Link Box (Soft Lime) */}
              <div className="rounded-xl bg-[#F4FCE8] border border-[#D9F4AC] px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-white/85 text-[#65A30D] flex items-center justify-center shrink-0">
                    <Link2 className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#4D7C0F] truncate">
                      {t('অন্য নম্বর/ফোন থেকে কিনতে', 'Buying from another phone?')}
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#365314] truncate">
                      {t('পেমেন্ট লিংক শেয়ার করুন', 'Share Payment Link')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPaymentLink}
                  className="px-3.5 py-1.5 rounded-full border border-[#65A30D] bg-white hover:bg-[#ECFCCB] text-[#3F6212] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedLink
                    ? t('কপি হয়েছে ✓', 'Copied ✓')
                    : t('কপি লিংক', 'Copy Link')}
                </button>
              </div>

              {/* Terms & Privacy Policy Consent */}
              <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="sr-only"
                />
                <span
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                    termsAccepted
                      ? 'bg-[#10A352] border-[#10A352] text-white'
                      : 'bg-white border-[#CBD5E1]'
                  }`}
                >
                  {termsAccepted && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span className="leading-relaxed">
                  {t('আমি এই প্ল্যাটফর্ম ব্যবহারের ', 'I agree to the ')}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenLegal('Terms & Conditions');
                    }}
                    className="underline font-semibold text-[#1E293B] hover:text-[#10A352] cursor-pointer"
                  >
                    {t('শর্তাবলি', 'Terms of Service')}
                  </button>
                  {t(' ও ', ' and ')}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenLegal('Privacy Policy');
                    }}
                    className="underline font-semibold text-[#1E293B] hover:text-[#10A352] cursor-pointer"
                  >
                    {t('গোপনীয়তা নীতির', 'Privacy Policy')}
                  </button>
                  {t(' ব্যাপারে সম্মতি দিচ্ছি', ' of using this platform.')}
                </span>
              </label>

              {/* Green Pay Now Button */}
              <button
                type="button"
                disabled={!termsAccepted}
                onClick={() => setIsPaid(true)}
                className="w-full py-3.5 px-6 rounded-xl bg-[#10A352] hover:bg-[#0D8B45] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm sm:text-base font-bold transition-colors shadow-xs cursor-pointer"
              >
                {t('পেমেন্ট করুন', `Pay ৳${total}`)}
              </button>

              {/* Secure Payment Caption */}
              <div className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#475569] pt-0.5">
                <ShieldCheck className="w-4 h-4 text-[#10A352]" />
                <span>{t('সম্পূর্ণ নিরাপদ পেমেন্ট', '100% Secure Payment')}</span>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
