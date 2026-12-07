import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  CheckCircle2,
  Send,
  ShieldCheck,
  Loader2,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';
import type { ActiveSectorView } from '../data/groupContent';
import { submitLeadToGoogleSheets } from '../services/leadService';
import { trackEvent } from '../services/analytics';

interface ContactSectionProps {
  lang: Language;
  t: TranslationContent;
  activeView: ActiveSectorView;
  selectedPreService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  t,
  activeView,
  selectedPreService,
}) => {
  const isEn = lang === 'en';
  const defaultService =
    selectedPreService ||
    (activeView === 'hajj' ? 'hajj-umrah' : 'accounting-advisory');

  const [manualService, setManualService] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    message: '',
  });

  const currentService = manualService ?? defaultService;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const groupedServiceOptions = isEn
    ? [
        { value: 'accounting-advisory', label: 'Accounting Advisory & Financial Control' },
        { value: 'power-bi', label: 'Financial Reporting & Power BI Dashboards' },
        { value: 'finance-automation', label: 'Finance Systems Automation (Excel / Power Query / VBA)' },
        { value: 'feasibility-study', label: 'Feasibility Studies & Financial Planning' },
        { value: 'hajj-umrah', label: 'Hajj & Umrah VIP Packages' },
        { value: 'corporate-delegation', label: 'Corporate Umrah Delegations' },
        { value: 'custom-package', label: 'Custom Travel / Group Inquiry' },
      ]
    : [
        { value: 'accounting-advisory', label: 'الاستشارات المحاسبية والضبط المالي' },
        { value: 'power-bi', label: 'التقارير الإدارية ولوحات Power BI' },
        { value: 'finance-automation', label: 'أتمتة الأنظمة المالية (Excel / Power Query / ERP)' },
        { value: 'feasibility-study', label: 'دراسات الجدوى والتخطيط المالي' },
        { value: 'hajj-umrah', label: 'السياحة وحجز باقات الحج والعمرة VIP' },
        { value: 'corporate-delegation', label: 'تنظيم عمرة الوفود والشركات' },
        { value: 'custom-package', label: 'طلب مخصص أو استفسار آخر' },
      ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const selectedServiceObj = groupedServiceOptions.find(
      (opt) => opt.value === currentService
    );
    const serviceLabel = selectedServiceObj ? selectedServiceObj.label : currentService;
    const companyPrefix = formData.company
      ? `[${isEn ? 'Company' : 'الشركة'}: ${formData.company}${
          formData.country ? ` - ${formData.country}` : ''
        }] `
      : formData.country
      ? `[${isEn ? 'Country' : 'الدولة'}: ${formData.country}] `
      : '';

    await submitLeadToGoogleSheets({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      serviceOrPackage: serviceLabel,
      messageOrNotes: `${companyPrefix}${formData.message}`,
      source: 'Contact Section',
      lang,
    });

    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setManualService(null);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        country: '',
        message: '',
      });
    }, 5000);
  };

  const handleWhatsAppRedirect = () => {
    trackEvent('whatsapp_click', { location: 'contact_section', activeView });
    const isFinanceTopic =
      activeView !== 'hajj' &&
      !['hajj-umrah', 'corporate-delegation', 'custom-package'].includes(currentService);

    const text = isEn
      ? isFinanceTopic
        ? 'Hello MAYSORA Group, I would like to request an accounting & financial consulting session.'
        : 'Hello MAYSORA Group, I would like to inquire about your Hajj & Umrah VIP packages.'
      : isFinanceTopic
      ? 'السلام عليكم ورحمة الله، أود التواصل مع مجموعة ميسورا بخصوص الاستشارات المحاسبية والمالية وحلول الأعمال.'
      : 'السلام عليكم ورحمة الله، أود التواصل مع فريق مجموعة ميسورا بخصوص برامج الحج والعمرة VIP.';

    window.open(`https://wa.me/201011860173?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 bg-[#041630] border-t border-[#1E3561] overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D4B25A]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-[#D4B25A] uppercase mb-3 block">
            {isEn ? 'Contact MAYSORA Group' : 'تواصل مع مجموعة ميسورا'}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-arabic-heading text-[#F4EFE4] mb-4">
            {isEn ? 'Tell Us Your Need — We Route You to the Right Specialist' : 'أخبرنا باحتياجك لنساعدك بالحل المناسب'}
          </h2>
          <p className="text-sm sm:text-lg text-[#D3CBB9] font-light leading-relaxed">
            {isEn
              ? 'Whether you need corporate accounting & Power BI reporting or bespoke Hajj & Umrah arrangements, our dedicated team responds promptly with full confidentiality.'
              : 'سواء كنت تبحث عن استشارات محاسبية وتقارير مالية لشركتك أو تنسيق برامج الحج والعمرة، سيتواصل معك المختص مباشرة بسرية تامة.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            {/* Executive Direct Contact Card */}
            <div className="rounded-3xl p-6 border-2 border-[#D4B25A]/55 bg-gradient-to-br from-[#0A2148] via-[#041630] to-[#01172E] relative overflow-hidden shadow-2xl">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4B25A] bg-[#D4B25A]/10 px-2.5 py-1 rounded-full border border-[#D4B25A]/30 block w-fit mb-2">
                    {isEn ? 'Executive Direct Line' : 'التواصل التنفيذي المباشر'}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#F4EFE4] font-arabic-heading">
                    {isEn ? 'Eng. Ahmed Ramadan' : 'م. أحمد رمضان'}
                  </h3>
                  <p className="text-xs text-[#D3CBB9]">
                    {isEn
                      ? 'Executive Operations, Corporate Partnerships & VIP Care'
                      : 'المسؤول التنفيذي للشراكات وخدمة العملاء وكبار الشخصيات'}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gold-gradient flex items-center justify-center text-[#041630] font-extrabold text-lg shadow-md shrink-0">
                  AR
                </div>
              </div>

              <div className="bg-[#01172E]/90 rounded-2xl p-4 border border-[#1E3561] mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0A2148] border border-[#2A4475] flex items-center justify-center text-[#D4B25A]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#B7BFD2] block">
                      {isEn ? 'Direct Phone & Business WhatsApp' : 'الاتصال المباشر وواتساب الأعمال'}
                    </span>
                    <a
                      href="tel:01011860173"
                      className="text-sm sm:text-base font-bold text-[#FFF0B3] hover:text-[#D4B25A] transition-colors inline-flex items-center gap-1.5 underline decoration-[#D4B25A]/50 underline-offset-4 mt-0.5"
                    >
                      {isEn ? 'Tap to Call Direct Executive Line' : 'اضغط للاتصال بالخط التنفيذي المباشر'}
                    </a>
                  </div>
                </div>
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-[#25D366]/15 text-[#25D366] font-bold border border-[#25D366]/30">
                  24/7
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="py-3 px-4 rounded-xl text-xs font-bold text-white bg-[#25D366] hover:bg-[#20ba5a] transition-all shadow-lg shadow-[#25D366]/20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>{isEn ? 'WhatsApp' : 'واتساب الأعمال'}</span>
                </button>
                <a
                  href="tel:01011860173"
                  className="py-3 px-4 rounded-xl text-xs font-extrabold text-[#041630] bg-gold-gradient hover:brightness-110 transition-all shadow-lg shadow-[#D4B25A]/20 flex items-center justify-center gap-2 text-center"
                >
                  <Phone className="w-4 h-4" />
                  <span>{isEn ? 'Call Now' : 'اتصال هاتفي'}</span>
                </a>
              </div>
            </div>

            {/* Office Info Details */}
            <div className="rounded-3xl bg-[#0A2148] p-7 space-y-5 border border-[#1E3561]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#041630] border border-[#2A4475] flex items-center justify-center text-[#D4B25A] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F4EFE4] mb-1">
                    {isEn ? 'Headquarters' : 'المقر الرئيسي للمجموعة'}
                  </h4>
                  <p className="text-xs text-[#D3CBB9] leading-relaxed">
                    {t.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#041630] border border-[#2A4475] flex items-center justify-center text-[#D4B25A] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F4EFE4] mb-1">{t.contact.callUs}</h4>
                  <div className="text-xs text-[#D3CBB9] leading-relaxed space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#F4EFE4]">
                        {isEn ? 'Eng. Ahmed Ramadan' : 'م. أحمد رمضان'}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href="https://wa.me/201011860173"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-[#25D366]/15 border border-[#25D366]/35 text-[#25D366] hover:bg-[#25D366] hover:text-white font-bold transition-colors"
                        >
                          {isEn ? 'WhatsApp' : 'واتساب'}
                        </a>
                        <a
                          href="tel:01011860173"
                          className="px-2.5 py-1 rounded-lg bg-[#041630] border border-[#2A4475] hover:border-[#D4B25A] text-[#FFF0B3] font-bold transition-colors"
                        >
                          {isEn ? 'Call' : 'اتصال مباشر'}
                        </a>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#F4EFE4]">
                        {isEn ? 'Ms. Soma Shaaban' : 'أ. سومة شعبان'}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href="https://wa.me/201017776863"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-[#25D366]/15 border border-[#25D366]/35 text-[#25D366] hover:bg-[#25D366] hover:text-white font-bold transition-colors"
                        >
                          {isEn ? 'WhatsApp' : 'واتساب'}
                        </a>
                        <a
                          href="tel:01017776863"
                          className="px-2.5 py-1 rounded-lg bg-[#041630] border border-[#2A4475] hover:border-[#D4B25A] text-[#FFF0B3] font-bold transition-colors"
                        >
                          {isEn ? 'Call' : 'اتصال مباشر'}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#041630] border border-[#2A4475] flex items-center justify-center text-[#D4B25A] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#F4EFE4] mb-1">
                    {isEn ? 'Coverage & Support' : 'نطاق الخدمة وساعات العمل'}
                  </h4>
                  <p className="text-xs text-[#D3CBB9]">
                    {isEn
                      ? 'Remote Corporate Advisory (KSA, Egypt & Worldwide) • 24/7 VIP Travel Support'
                      : 'استشارات مالية ومحاسبية عن بُعد (السعودية ومصر والعالم) • دعم VIP 24/7'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Smart Group Contact Form */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0A2148] p-7 sm:p-10 border border-[#1E3561] shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-gold-gradient mx-auto flex items-center justify-center text-[#041630]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold font-arabic-heading text-gold-gradient">
                  {isEn ? 'Request Received Successfully' : 'تم إرسال طلبك بنجاح'}
                </h3>
                <p className="text-sm text-[#D3CBB9] max-w-md mx-auto leading-relaxed">
                  {t.contact.successMessage}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contactFormName"
                      className="block text-xs font-bold text-[#D3CBB9] mb-2"
                    >
                      {t.contact.formName} *
                    </label>
                    <input
                      id="contactFormName"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={isEn ? 'Full Name' : 'الاسم الكامل'}
                      className="w-full px-4 py-3 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactFormPhone"
                      className="block text-xs font-bold text-[#D3CBB9] mb-2"
                    >
                      {t.contact.formPhone} *
                    </label>
                    <input
                      id="contactFormPhone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+966 50 123 4567"
                      className="w-full px-4 py-3 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contactFormEmail"
                      className="block text-xs font-bold text-[#D3CBB9] mb-2"
                    >
                      {t.contact.formEmail} *
                    </label>
                    <input
                      id="contactFormEmail"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactFormCompany"
                      className="block text-xs font-bold text-[#D3CBB9] mb-2"
                    >
                      {isEn ? 'Company / Organization' : 'الشركة / الجهة (اختياري)'}
                    </label>
                    <input
                      id="contactFormCompany"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder={isEn ? 'Company Name' : 'اسم الشركة أو المؤسسة'}
                      className="w-full px-4 py-3 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contactFormCountry"
                      className="block text-xs font-bold text-[#D3CBB9] mb-2"
                    >
                      {isEn ? 'Country' : 'الدولة'}
                    </label>
                    <input
                      id="contactFormCountry"
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder={isEn ? 'Saudi Arabia / Egypt / ...' : 'السعودية / مصر / ...'}
                      className="w-full px-4 py-3 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactFormService"
                      className="block text-xs font-bold text-[#D3CBB9] mb-2"
                    >
                      {t.contact.formService}
                    </label>
                    <select
                      id="contactFormService"
                      aria-label={t.contact.formService}
                      value={currentService}
                      onChange={(e) => setManualService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                    >
                      {groupedServiceOptions.map((opt) => (
                        <option key={opt.value} value={opt.value} className="bg-[#0A2148] text-[#F4EFE4]">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contactFormMessage"
                    className="block text-xs font-bold text-[#D3CBB9] mb-2"
                  >
                    {isEn ? 'Request Details' : 'تفاصيل الطلب'}
                  </label>
                  <textarea
                    id="contactFormMessage"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      isEn
                        ? 'Describe your accounting/Power BI scope or Hajj & Umrah travel requirements...'
                        : 'اكتب باختصار احتياجك المحاسبي والمالي أو تفاصيل رحلة الحج والعمرة المطلوبة...'
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#041630] border border-[#2A4475] text-sm text-[#F4EFE4] focus:outline-none focus:border-[#D4B25A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full text-sm font-extrabold text-[#041630] bg-gold-gradient hover:brightness-110 shadow-xl shadow-[#D4B25A]/20 flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{isEn ? 'Sending request...' : 'جاري إرسال الطلب وحفظ البيانات...'}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{isEn ? 'Submit Request' : 'إرسال الطلب'}</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-[#B7BFD2] pt-1">
                  <ShieldCheck className="w-4 h-4 text-[#D4B25A]" />
                  <span>
                    {isEn
                      ? 'We treat your personal and corporate financial data with strict confidentiality.'
                      : 'نتعامل مع بياناتك وبيانات شركتك بسرية تامة وفق أعلى المعايير المهنية.'}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Interactive Google Map Section */}
        <div className="mt-16 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#D4B25A] uppercase block mb-1">
                {isEn ? 'Headquarters Location' : 'الموقع الجغرافي • خريطة الوصول'}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold font-arabic-heading text-[#F4EFE4]">
                {isEn ? 'MAYSORA Group Headquarters' : 'مقر مجموعة ميسورا الرئيسي'}
              </h3>
              <p className="text-xs text-[#D3CBB9] mt-0.5">
                {isEn
                  ? 'Aswaq Al-Madina Mall, New Borg El Arab City, Alexandria'
                  : 'مول أسواق المدينة، مدينة برج العرب الجديدة، الإسكندرية'}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=%D9%85%D9%88%D9%84%20%D8%A3%D8%B3%D9%88%D8%A7%D9%82%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%D8%8C%20%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A8%D8%B1%D8%AC%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9%D8%8C%20%D8%A7%D9%84%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold text-[#041630] bg-gold-gradient hover:brightness-110 shadow-md transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{isEn ? 'Directions' : 'الاتجاهات عبر الخريطة'}</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=%D9%85%D9%88%D9%84%20%D8%A3%D8%B3%D9%88%D8%A7%D9%82%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%D8%8C%20%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A8%D8%B1%D8%AC%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9%D8%8C%20%D8%A7%D9%84%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#FFF0B3] bg-[#0A2148] hover:bg-[#10295A] border border-[#2A4475] transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#1E3561] shadow-2xl h-80 sm:h-[400px] relative">
            <iframe
              title="موقع مقر مجموعة ميسورا الرئيسي على خريطة Google"
              src="https://maps.google.com/maps?q=%D9%85%D9%88%D9%84%20%D8%A3%D8%B3%D9%88%D8%A7%D9%82%20%D8%A7%D9%84%D9%85%D8%AF%D9%8A%D9%86%D8%A9%D8%8C%20%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A8%D8%B1%D8%AC%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9%D8%8C%20%D8%A7%D9%84%D8%A5%D8%B3%D9%83%D9%86%D8%AF%D8%B1%D9%8A%D8%A9&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 filter contrast-105"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 max-w-sm p-4 sm:p-5 rounded-2xl bg-[#01172E]/92 backdrop-blur-xl border border-[#D4B25A]/45 shadow-2xl pointer-events-none hidden sm:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-gold-gradient flex items-center justify-center text-[#041630] shadow-md shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#D4B25A] uppercase tracking-wider block">
                    {isEn ? 'Headquarters • Alexandria' : 'المقر الرئيسي المعتمد • الإسكندرية'}
                  </span>
                  <h4 className="text-sm font-bold text-[#F4EFE4]">
                    {isEn ? 'MAYSORA Group' : 'مجموعة ميسورا — MAYSORA GROUP'}
                  </h4>
                </div>
              </div>
              <p className="text-xs text-[#D3CBB9] leading-relaxed">
                {isEn
                  ? 'Aswaq Al-Madina Mall, New Borg El Arab City, Alexandria'
                  : 'مول أسواق المدينة، مدينة برج العرب الجديدة، الإسكندرية'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
