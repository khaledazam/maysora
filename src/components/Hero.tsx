import React from 'react';
import { ShieldCheck, Award, Users, TrendingUp, ArrowRight, ArrowLeft } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';

interface HeroProps {
  lang: Language;
  t: TranslationContent;
  onOpenBookingModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  t,
  onOpenBookingModal
}) => {
  const isRtl = lang !== 'en';

  return (
    <section id="home" className="relative min-h-[88vh] flex items-center justify-center pt-14 pb-16 overflow-hidden bg-[#041630]">
      
      {/* High-Resolution Kaaba & Masjid al-Haram Background (1376x768) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <picture>
          <source srcSet="/images/hero_bg.webp" type="image/webp" />
          <img
            src="/images/hero_bg.jpg"
            alt={isRtl ? "الكعبة المشرفة والمسجد الحرام - مجموعة ميسورا لخدمات الحج والعمرة" : "Masjid al-Haram Kaaba - MAYSORA Group Hajj and Umrah"}
            width={1376}
            height={768}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </picture>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#041630] to-transparent" />
      </div>

      {/* Decorative Golden Ambient Curves */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-[#D4B25A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">

        {/* Clean Group Division Eyebrow matching Group Hero */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#01172E]/85 border border-[#D4B25A]/45 backdrop-blur-md mb-6">
          <span className="w-2 h-2 rounded-full bg-[#D4B25A]" />
          <span className="text-xs sm:text-sm font-bold text-[#D4B25A] tracking-wide">
            {isRtl ? 'مجموعة ميسورا · قطاع السياحة والحج والعمرة' : 'MAYSORA GROUP · Travel, Hajj & Umrah'}
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6 leading-tight drop-shadow-[0_4px_18px_rgba(1,16,38,0.95)]">
          <span className="sr-only">مجموعة ميسورا لخدمات الحج والعمرة الفاخرة والاقتصادية • MAYSORA Group</span>
          <span className="block text-[#F4EFE4] font-arabic-heading font-serif-en">
            {t.hero.title}
          </span>
          <span className="block text-gold-gradient font-arabic-heading font-serif-en mt-1">
            {t.hero.titleHighlight}
          </span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-3xl mx-auto text-base sm:text-xl text-[#F4EFE4] font-medium leading-relaxed mb-10 drop-shadow-[0_2px_12px_rgba(1,16,38,0.95)]">
          {t.hero.subtitle}
        </p>

        {/* Action Button */}
        <div className="flex items-center justify-center mb-14">
          <button
            onClick={onOpenBookingModal}
            className="w-full sm:w-auto px-10 py-4 rounded-full text-base font-extrabold text-[#041630] bg-gold-gradient hover:brightness-110 transition-all shadow-xl shadow-[#D4B25A]/25 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>{t.hero.ctaPackage}</span>
            {isRtl ? (
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            ) : (
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            )}
          </button>
        </div>

        {/* Trust Metric Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-[#D4B25A]/20 glass-gold-card rounded-2xl p-6 sm:p-8">
          
          {/* Item 1 */}
          <div className="flex flex-col items-center text-center p-2">
            <div className="w-10 h-10 rounded-full bg-[#D4B25A]/10 flex items-center justify-center mb-3 text-[#D4B25A]">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-2xl sm:text-3xl font-extrabold text-gold-gradient mb-1">
              {t.hero.trustYears}
            </span>
            <span className="text-xs sm:text-sm text-[#D3CBB9] font-medium">
              {t.hero.trustYearsLabel}
            </span>
          </div>

          {/* Item 2 */}
          <div className="flex flex-col items-center text-center p-2">
            <div className="w-10 h-10 rounded-full bg-[#D4B25A]/10 flex items-center justify-center mb-3 text-[#D4B25A]">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-2xl sm:text-3xl font-extrabold text-gold-gradient mb-1">
              {t.hero.trustPilgrims}
            </span>
            <span className="text-xs sm:text-sm text-[#D3CBB9] font-medium">
              {t.hero.trustPilgrimsLabel}
            </span>
          </div>

          {/* Item 3 */}
          <div className="flex flex-col items-center text-center p-2">
            <div className="w-10 h-10 rounded-full bg-[#D4B25A]/10 flex items-center justify-center mb-3 text-[#D4B25A]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-2xl sm:text-3xl font-extrabold text-gold-gradient mb-1">
              {t.hero.trustShariah}
            </span>
            <span className="text-xs sm:text-sm text-[#D3CBB9] font-medium">
              {t.hero.trustShariahLabel}
            </span>
          </div>

          {/* Item 4 */}
          <div className="flex flex-col items-center text-center p-2">
            <div className="w-10 h-10 rounded-full bg-[#D4B25A]/10 flex items-center justify-center mb-3 text-[#D4B25A]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-2xl sm:text-3xl font-extrabold text-gold-gradient mb-1">
              {t.hero.trustAssets}
            </span>
            <span className="text-xs sm:text-sm text-[#D3CBB9] font-medium">
              {t.hero.trustAssetsLabel}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
