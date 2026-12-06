import React, { useState } from 'react';
import { X, Send, ShieldCheck, CheckCircle2, Sparkles, Loader2 } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import { submitLeadToGoogleSheets } from '../services/leadService';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  initialPackage?: string;
  mode?: 'finance' | 'hajj';
  lang: Language;
  t: TranslationContent;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  title,
  initialPackage,
  mode = 'hajj',
  lang,
  t,
}) => {
  const isEn = lang === 'en';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setIsSubmitting(false);
    setName('');
    setPhone('');
    setEmail('');
    setCompany('');
    setNotes('');
    onClose();
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const companyNote = company
      ? `[${isEn ? 'Company' : 'الشركة'}: ${company}] `
      : '';

    await submitLeadToGoogleSheets({
      name,
      phone,
      email,
      serviceOrPackage:
        initialPackage ||
        (mode === 'finance'
          ? isEn
            ? 'Accounting & Financial Advisory'
            : 'استشارات محاسبية ومالية للشركات'
          : title),
      messageOrNotes: `${companyNote}${notes}`,
      source: initialPackage && mode === 'hajj' ? 'Package Customizer' : 'Booking Modal',
      lang,
    });
    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      handleClose();
    }, 3200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#01172E]/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#0A2148] p-6 sm:p-8 border-2 border-[#D4B25A]/50 shadow-2xl">
        <button
          onClick={handleClose}
          className={`absolute top-5 ${isEn ? 'right-5' : 'left-5'} p-2 rounded-full bg-[#041630] border border-[#2A4475] text-[#B7BFD2] hover:text-[#D4B25A] transition-colors cursor-pointer`}
          aria-label={t.modal.close}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-gold-gradient mx-auto flex items-center justify-center text-[#041630]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold font-arabic-heading text-gold-gradient">
              {t.modal.successTitle}
            </h3>
            <p className="text-sm text-[#D3CBB9] leading-relaxed">
              {t.modal.successDesc}
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#D4B25A]" />
              <span className="text-xs font-bold text-[#D4B25A] uppercase tracking-widest">
                {mode === 'finance'
                  ? isEn
                    ? 'MAYSORA Corporate Finance & Accounting'
                    : 'قطاع الاستشارات المحاسبية والمالية • MAYSORA'
                  : t.modal.clientBadge}
              </span>
            </div>

            <h3 className="text-2xl font-extrabold font-arabic-heading text-[#F4EFE4] mb-2">
              {title}
            </h3>

            {initialPackage && (
              <div className="inline-block px-3 py-1 rounded-full bg-[#041630] border border-[#D4B25A]/40 text-xs font-semibold text-[#FFF0B3] mb-5">
                {mode === 'finance'
                  ? isEn
                    ? `Selected Service: ${initialPackage}`
                    : `الخدمة المحددة: ${initialPackage}`
                  : `${t.modal.selectedPackageLabel} ${initialPackage}`}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 mt-3">
              <div>
                <label htmlFor="modalFullName" className="block text-xs font-bold text-[#D3CBB9] mb-1.5">
                  {t.modal.fullName}
                </label>
                <input
                  id="modalFullName"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEn ? 'Full Name' : 'الاسم الكريم'}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                />
              </div>

              {mode === 'finance' && (
                <div>
                  <label htmlFor="modalCompany" className="block text-xs font-bold text-[#D3CBB9] mb-1.5">
                    {isEn ? 'Company / Organization' : 'اسم الشركة أو النشاط'}
                  </label>
                  <input
                    id="modalCompany"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={isEn ? 'Your Company Name' : 'اسم الشركة / المؤسسة'}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="modalPhone" className="block text-xs font-bold text-[#D3CBB9] mb-1.5">
                  {t.modal.phone}
                </label>
                <input
                  id="modalPhone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+966 50 000 0000"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                />
              </div>

              <div>
                <label htmlFor="modalEmail" className="block text-xs font-bold text-[#D3CBB9] mb-1.5">
                  {t.modal.email}
                </label>
                <input
                  id="modalEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                />
              </div>

              <div>
                <label htmlFor="modalNotes" className="block text-xs font-bold text-[#D3CBB9] mb-1.5">
                  {t.modal.notes}
                </label>
                <textarea
                  id="modalNotes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    mode === 'finance'
                      ? isEn
                        ? 'Briefly describe your ERP/POS tools, reporting needs, or accounting challenge...'
                        : 'اكتب باختصار نظام الحسابات الحالي (مثل QuickBooks / Foodics / Excel) والمطلوب...'
                      : t.modal.notesPlaceholder
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full text-sm font-extrabold text-[#041630] bg-gold-gradient hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all mt-4 disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isEn ? 'Submitting...' : 'جاري تأكيد وتسجيل الطلب...'}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>
                      {mode === 'finance'
                        ? isEn
                          ? 'Request Financial Consultation'
                          : 'إرسال طلب الاستشارة المحاسبية والمالية'
                        : t.modal.submitBtn}
                    </span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#B7BFD2] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4B25A]" />
                <span>{t.modal.privacyBadge}</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
