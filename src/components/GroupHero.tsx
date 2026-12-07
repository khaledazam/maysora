import React from 'react';
import {
  CalendarCheck,
  PlayCircle,
  BarChart3,
  Landmark,
  Plane,
  Building2,
  GraduationCap,
  Settings,
  Award,
  Globe,
  ShieldCheck,
  Laptop,
  Headphones,
  ArrowLeft,
  ArrowRight,
  Crown,
} from 'lucide-react';
import type { Language } from '../data/translations';
import type { ActiveSectorView, GroupCopy } from '../data/groupContent';

interface GroupHeroProps {
  lang: Language;
  copy: GroupCopy['hero'];
  onNavigateView: (view: ActiveSectorView, anchorId?: string) => void;
  onRequestFinanceConsultation: () => void;
}

export const GroupHero: React.FC<GroupHeroProps> = ({
  lang,
  copy,
  onNavigateView,
  onRequestFinanceConsultation,
}) => {
  const isRtl = lang !== 'en';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const trustIcon = (type: GroupCopy['hero']['trustBar'][number]['icon']) => {
    switch (type) {
      case 'experience':
        return <Award className="w-6 h-6 text-[#D4B25A] shrink-0" />;
      case 'global':
        return <Globe className="w-6 h-6 text-[#D4B25A] shrink-0" />;
      case 'privacy':
        return <ShieldCheck className="w-6 h-6 text-[#D4B25A] shrink-0" />;
      case 'digital':
        return <Laptop className="w-6 h-6 text-[#D4B25A] shrink-0" />;
      case 'support':
        return <Headphones className="w-6 h-6 text-[#D4B25A] shrink-0" />;
    }
  };

  const upcomingIcon = (id: string) => {
    if (id === 'real-estate') return <Building2 className="w-6 h-6 text-[#D4B25A]" />;
    if (id === 'academic') return <GraduationCap className="w-6 h-6 text-[#D4B25A]" />;
    return <Settings className="w-6 h-6 text-[#D4B25A]" />;
  };

  return (
    <section id="home" className="relative pt-[72px] pb-14 bg-[#041630] overflow-hidden">
      {/* Panoramic Borg El Arab + Alexandria Skyline Background */}
      <div className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/group_hero_bg.jpg"
            alt="مجموعة ميسورا - من برج العرب إلى آفاق عالمية"
            className="w-full h-full object-cover object-top"
            loading="eager"
          />
          {/* Minimal bottom edge blend only so the photo stays clear and vivid without any blue tint layer */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#041630] to-transparent" />
        </div>

        {/* Hero Headline & Primary CTAs */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#01172E]/85 border border-[#D4B25A]/55 backdrop-blur-md mb-5 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#D4B25A]" />
            <span className="text-xs sm:text-sm font-bold text-[#D4B25A] tracking-wide">
              {copy.eyebrow}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-arabic-heading text-[#F4EFE4] leading-tight mb-3 drop-shadow-[0_4px_18px_rgba(1,16,38,0.95)]">
            {copy.headline}
          </h1>

          <div className="font-mono text-xs sm:text-sm tracking-[0.28em] text-[#FFF0B3] font-bold mb-4 drop-shadow-[0_2px_10px_rgba(1,16,38,0.95)]">
            {copy.brandEn}
          </div>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-[#F4EFE4] font-medium leading-relaxed mb-2 drop-shadow-[0_2px_12px_rgba(1,16,38,0.95)]">
            {copy.subtitle}
          </p>

          <div className="flex items-center justify-center gap-3 text-xs sm:text-sm text-[#FFF0B3] mb-8 drop-shadow-[0_2px_10px_rgba(1,16,38,0.95)]">
            <span className="hidden sm:inline-block w-12 h-[1px] bg-gradient-to-l from-[#D4B25A] to-transparent" />
            <span className="font-bold text-[#FFF0B3]">{copy.originLine}</span>
            <span className="hidden sm:inline-block w-12 h-[1px] bg-gradient-to-r from-[#D4B25A] to-transparent" />
          </div>

          {/* Dual CTAs matching Image 1 */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
            <button
              type="button"
              onClick={onRequestFinanceConsultation}
              className="px-7 py-3.5 rounded-full bg-gold-gradient text-[#041630] font-extrabold text-sm sm:text-base shadow-xl shadow-[#D4B25A]/25 hover:brightness-110 transition-all flex items-center gap-2.5 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{copy.ctaConsult}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('finance', 'work')}
              className="px-7 py-3.5 rounded-full bg-[#01172E]/75 border border-[#F4EFE4]/40 hover:border-[#D4B25A] text-[#F4EFE4] font-bold text-sm sm:text-base backdrop-blur-md transition-all flex items-center gap-2.5 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4 text-[#D4B25A]" />
              <span>{copy.ctaSamples}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container: Dual Active Sector Cards + Other Activities + Trust Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Dual Active Sectors Grid (Priority on Accounting & Financial Solutions) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1 (Primary in RTL / First): Accounting & Financial Advisory */}
          <div
            onClick={() => onNavigateView('finance', 'top')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onNavigateView('finance', 'top');
            }}
            className="group relative rounded-3xl overflow-hidden border-2 border-[#D4B25A]/75 shadow-2xl shadow-[#D4B25A]/15 min-h-[260px] sm:min-h-[280px] flex flex-col justify-between p-6 sm:p-8 cursor-pointer transition-all duration-300 hover:-translate-y-1"
          >
            {/* Background photo + Navy/Gold Gradient */}
            <picture>
              <source srcSet="/images/fin_consult.webp" type="image/webp" />
              <img
                src="/images/fin_consult.jpg"
                alt={copy.financeTitle}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </picture>
            <div
              className={`absolute inset-0 ${
                isRtl
                  ? 'bg-gradient-to-l from-[#01172E]/90 via-[#041630]/50 to-transparent'
                  : 'bg-gradient-to-r from-[#01172E]/90 via-[#041630]/50 to-transparent'
              }`}
            />

            {/* Top Row: Primary Badge + Icon */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0A2148]/90 border border-[#D4B25A]/50 flex items-center justify-center text-[#D4B25A]">
                <BarChart3 className="w-6 h-6" />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-gradient text-[#041630] text-xs font-extrabold shadow-md">
                <Crown className="w-3.5 h-3.5" />
                <span>{copy.primaryBadge}</span>
              </span>
            </div>

            {/* Middle Text */}
            <div className="relative z-10 my-5">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold font-arabic-heading text-[#F4EFE4] mb-1.5 group-hover:text-[#FFF0B3] transition-colors">
                {copy.financeTitle}
              </h2>
              <p className="font-mono text-xs text-[#D4B25A] font-semibold mb-2.5">
                {copy.financeEn}
              </p>
              <p className="text-xs sm:text-sm text-[#D3CBB9] leading-relaxed">
                {copy.financeTags}
              </p>
            </div>

            {/* Bottom CTA */}
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-[#041630] text-xs sm:text-sm font-extrabold shadow-lg group-hover:brightness-110 transition-all">
                <span>{copy.financeCta}</span>
                <ArrowIcon className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Card 2: Travel, Hajj & Umrah VIP */}
          <div
            onClick={() => onNavigateView('hajj', 'top')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onNavigateView('hajj', 'top');
            }}
            className="group relative rounded-3xl overflow-hidden border border-[#2A4475] hover:border-[#D4B25A]/70 shadow-2xl min-h-[260px] sm:min-h-[280px] flex flex-col justify-between p-6 sm:p-8 cursor-pointer transition-all duration-300 hover:-translate-y-1"
          >
            <picture>
              <source srcSet="/images/hero_bg.webp" type="image/webp" />
              <img
                src="/images/hero_bg.jpg"
                alt={copy.hajjTitle}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </picture>
            <div
              className={`absolute inset-0 ${
                isRtl
                  ? 'bg-gradient-to-l from-[#01172E]/90 via-[#041630]/45 to-transparent'
                  : 'bg-gradient-to-r from-[#01172E]/90 via-[#041630]/45 to-transparent'
              }`}
            />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0A2148]/90 border border-[#D4B25A]/45 flex items-center justify-center text-[#D4B25A]">
                <Landmark className="w-6 h-6" />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A2148]/90 border border-[#D4B25A]/40 text-[#FFF0B3] text-xs font-bold">
                <Plane className="w-3.5 h-3.5 text-[#D4B25A]" />
                <span>VIP &amp; Economic</span>
              </span>
            </div>

            <div className="relative z-10 my-5">
              <h2 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold font-arabic-heading text-[#F4EFE4] mb-1.5 group-hover:text-[#FFF0B3] transition-colors">
                {copy.hajjTitle}
              </h2>
              <p className="font-mono text-xs text-[#D4B25A] font-semibold mb-2.5">
                {copy.hajjEn}
              </p>
              <p className="text-xs sm:text-sm text-[#D3CBB9] leading-relaxed">
                {copy.hajjTags}
              </p>
            </div>

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4EFE4] text-[#041630] text-xs sm:text-sm font-extrabold shadow-lg group-hover:bg-[#FFF0B3] transition-all">
                <span>{copy.hajjCta}</span>
                <ArrowIcon className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>

        {/* Other Group Activities ("أنشطة المجموعة الأخرى" - Coming Soon) */}
        <div id="upcoming-divisions" className="pt-2">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="flex-1 max-w-[140px] h-[1px] bg-gradient-to-l from-[#D4B25A]/50 to-transparent" />
            <span className="text-xs sm:text-sm font-bold text-[#F4EFE4]/90 tracking-wide">
              {copy.otherActivitiesTitle}
            </span>
            <span className="flex-1 max-w-[140px] h-[1px] bg-gradient-to-r from-[#D4B25A]/50 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {copy.upcomingItems.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl overflow-hidden border border-[#1E3561] bg-[#0A2148]/85 p-4 flex items-center justify-between gap-4 hover:border-[#D4B25A]/40 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#2A4475]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-75"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-[#041630]/50 flex items-center justify-center">
                      {upcomingIcon(item.id)}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-[#F4EFE4] truncate">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] text-[#B7BFD2] truncate">
                      {item.en}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 px-3 py-1 rounded-full border border-[#8A7440] bg-[#041630]/80 text-[#E2C26E] text-[11px] font-bold">
                  {copy.comingSoonLabel}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom 5-Item Trust Bar */}
        <div className="rounded-2xl bg-[#01172E]/95 border border-[#1E3561] px-4 sm:px-6 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {copy.trustBar.map((metric, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-2"
            >
              <div className="w-11 h-11 rounded-xl bg-[#0A2148] border border-[#2A4475] flex items-center justify-center shrink-0">
                {trustIcon(metric.icon)}
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-extrabold text-[#F4EFE4] leading-tight">
                  {metric.value}
                </div>
                <div className="text-[11px] sm:text-xs text-[#D3CBB9] leading-snug mt-0.5">
                  {metric.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

