import React, { useState } from 'react';
import {
  FileSpreadsheet,
  BarChart3,
  Cog,
  Calculator,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Landmark,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Building2,
  HelpCircle,
} from 'lucide-react';
import type { Language } from '../data/translations';
import type { ActiveSectorView, GroupCopy } from '../data/groupContent';

interface FinancePortalPageProps {
  lang: Language;
  copy: GroupCopy['financePage'];
  onNavigateView: (view: ActiveSectorView, anchorId?: string) => void;
  onOpenFinanceModal: (serviceName?: string) => void;
  compactHomePreview?: boolean;
}

export const FinancePortalPage: React.FC<FinancePortalPageProps> = ({
  lang,
  copy,
  onNavigateView,
  onOpenFinanceModal,
  compactHomePreview = false,
}) => {
  const isRtl = lang !== 'en';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const CrumbSep = isRtl ? ChevronLeft : ChevronRight;

  const [activeSampleId, setActiveSampleId] = useState<string>(copy.samples[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeSample = copy.samples.find((s) => s.id === activeSampleId) || copy.samples[0];

  const pillarIcon = (type: GroupCopy['financePage']['pillars'][number]['icon']) => {
    switch (type) {
      case 'accounting':
        return <FileSpreadsheet className="w-6 h-6 text-[#D4B25A]" />;
      case 'powerbi':
        return <BarChart3 className="w-6 h-6 text-[#D4B25A]" />;
      case 'automation':
        return <Cog className="w-6 h-6 text-[#D4B25A]" />;
      case 'feasibility':
        return <Calculator className="w-6 h-6 text-[#D4B25A]" />;
    }
  };

  return (
    <div className={compactHomePreview ? '' : 'pt-20 bg-[#041630]'}>
      {/* Full Dedicated Sector Hero (only when in dedicated #/finance view) */}
      {!compactHomePreview && (
        <section className="relative py-14 sm:py-20 bg-gradient-to-b from-[#01172E] to-[#041630] border-b border-[#1E3561] overflow-hidden">
          <div className="absolute top-0 left-1/3 w-[480px] h-[480px] bg-[#D4B25A]/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#B7BFD2] mb-8">
              <button
                type="button"
                onClick={() => onNavigateView('group', 'top')}
                className="hover:text-[#D4B25A] transition-colors cursor-pointer font-semibold"
              >
                {copy.breadcrumbHome}
              </button>
              <CrumbSep className="w-3.5 h-3.5 text-[#D4B25A]" />
              <span className="text-[#FFF0B3] font-bold">{copy.breadcrumbCurrent}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Text Column */}
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A2148] border border-[#D4B25A]/45 text-xs font-bold text-[#D4B25A]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{copy.badge}</span>
                </span>

                <h1 className="text-3xl sm:text-5xl font-extrabold font-arabic-heading text-[#F4EFE4] leading-tight">
                  {copy.title}
                  <span className="block text-gold-gradient mt-1">{copy.titleHighlight}</span>
                </h1>

                <p className="text-base sm:text-lg text-[#D3CBB9] leading-relaxed">
                  {copy.subtitle}
                </p>

                <div className="flex flex-wrap gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenFinanceModal(copy.breadcrumbCurrent)}
                    className="px-7 py-3.5 rounded-full bg-gold-gradient text-[#041630] font-extrabold text-sm sm:text-base shadow-xl shadow-[#D4B25A]/20 hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>{copy.ctaConsult}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>

                  <a
                    href="#work"
                    className="px-7 py-3.5 rounded-full bg-[#0A2148] border border-[#2A4475] hover:border-[#D4B25A] text-[#F4EFE4] font-bold text-sm sm:text-base transition-all"
                  >
                    {copy.ctaSamples}
                  </a>
                </div>
              </div>

              {/* Crisp Framed Visual Column (Native 800x447 resolution without stretching/pixelation) */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden border-2 border-[#D4B25A]/45 shadow-2xl shadow-black/50 bg-[#0A2148]">
                  <picture>
                    <source srcSet="/images/fin_consult.webp" type="image/webp" />
                    <img
                      src="/images/fin_consult.jpg"
                      alt={copy.breadcrumbCurrent}
                      width={800}
                      height={447}
                      loading="eager"
                      decoding="async"
                      className="w-full h-auto object-cover aspect-video block"
                    />
                  </picture>
                  <div className="px-5 py-3.5 bg-[#01172E]/95 border-t border-[#1E3561] flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#FFF0B3]">
                      {isRtl ? 'Power BI • أتمتة الأنظمة • دراسات الجدوى' : 'Power BI • Automation • Feasibility'}
                    </span>
                    <span className="font-mono text-[11px] text-[#D4B25A] font-bold">
                      +25 YRS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4 Core Pillars Grid */}
      <section className="py-16 sm:py-20 bg-[#041630] border-t border-[#1E3561]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs sm:text-sm font-bold tracking-widest text-[#D4B25A] uppercase block mb-2">
              {copy.pillarsTag}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-arabic-heading text-[#F4EFE4] mb-4">
              {copy.pillarsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#D3CBB9] leading-relaxed">
              {copy.pillarsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {copy.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-3xl bg-[#0A2148] border border-[#1E3561] hover:border-[#D4B25A]/55 p-6 sm:p-8 flex flex-col justify-between transition-all shadow-xl"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#10295A] border border-[#2A4475] flex items-center justify-center shrink-0">
                        {pillarIcon(pillar.icon)}
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#F4EFE4]">
                          {pillar.title}
                        </h3>
                        <span className="font-mono text-xs text-[#B7BFD2] font-semibold">
                          {pillar.en}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#D3CBB9] leading-relaxed mb-5">
                    {pillar.desc}
                  </p>

                  <ul className="space-y-2.5 mb-6 border-t border-[#1E3561] pt-4">
                    {pillar.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F4EFE4]/90">
                        <CheckCircle2 className="w-4 h-4 text-[#D4B25A] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenFinanceModal(pillar.title)}
                  className="pt-3 border-t border-[#1E3561] text-[#D4B25A] hover:text-[#FFF0B3] text-xs sm:text-sm font-bold flex items-center justify-between cursor-pointer"
                >
                  <span>{copy.ctaConsult}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* When rendered on Home Portal, add button to open full Finance Portal */}
          {compactHomePreview && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => onNavigateView('finance', 'work')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gold-gradient text-[#041630] font-extrabold text-sm shadow-lg hover:brightness-110 transition-all cursor-pointer"
              >
                <span>{copy.ctaSamples}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Full Interactive Portfolio, Process & Calculator (Dedicated Finance Page) */}
      {!compactHomePreview && (
        <>
          {/* Interactive Work Samples (#work) */}
          <section id="work" className="py-16 sm:py-20 bg-[#01172E] border-t border-[#1E3561]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs sm:text-sm font-bold tracking-widest text-[#D4B25A] uppercase block mb-2">
                  {copy.samplesTag}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold font-arabic-heading text-[#F4EFE4] mb-3">
                  {copy.samplesTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#D3CBB9]">{copy.samplesSubtitle}</p>
              </div>

              {/* Sample Tabs */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {copy.samples.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => setActiveSampleId(sample.id)}
                    className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      activeSampleId === sample.id
                        ? 'bg-gold-gradient text-[#041630] shadow-lg shadow-[#D4B25A]/20'
                        : 'bg-[#0A2148] text-[#D3CBB9] border border-[#2A4475] hover:border-[#D4B25A]/60'
                    }`}
                  >
                    {sample.tabLabel}
                  </button>
                ))}
              </div>

              {/* Active Sample Preview Panel */}
              <div className="rounded-3xl bg-[#0A2148] border border-[#2A4475] p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left/Right Info */}
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#041630] border border-[#D4B25A]/40 text-[11px] font-bold text-[#D4B25A]">
                    {activeSample.sector}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F4EFE4]">
                    {activeSample.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#D3CBB9] leading-relaxed">
                    {activeSample.summary}
                  </p>

                  {/* 3 KPIs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    {activeSample.metrics.map((m, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-[#041630] border border-[#1E3561] p-4"
                      >
                        <div className="text-xl sm:text-2xl font-extrabold text-gold-gradient">
                          {m.value}
                        </div>
                        <div className="text-xs font-bold text-[#F4EFE4] mt-1">{m.label}</div>
                        <div className="text-[11px] text-[#B7BFD2] mt-0.5">{m.delta}</div>
                      </div>
                    ))}
                  </div>

                  {/* Deliverables */}
                  <div className="pt-2 flex flex-wrap gap-2">
                    {activeSample.deliverables.map((d) => (
                      <span
                        key={d}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#10295A] border border-[#2A4475] text-xs text-[#F4EFE4]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4B25A]" />
                        <span>{d}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Mock Power BI / Financial Chart Frame */}
                <div className="lg:col-span-6 rounded-2xl bg-[#041630] border border-[#1E3561] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-[#1E3561]">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[#D4B25A]" />
                      <span className="text-xs sm:text-sm font-bold text-[#F4EFE4]">
                        {activeSample.chartTitle}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0A2148] text-[#D4B25A] border border-[#2A4475]">
                      LIVE MODEL
                    </span>
                  </div>

                  <div className="h-52 flex items-end justify-between gap-3 sm:gap-4 px-2 pt-4">
                    {activeSample.chartBars.map((bar) => (
                      <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div className="w-full flex items-end justify-center gap-1.5 h-40">
                          <div
                            className="w-3 sm:w-4 rounded-t-md bg-gold-gradient transition-all duration-500"
                            style={{ height: `${bar.primary}%` }}
                          />
                          <div
                            className="w-3 sm:w-4 rounded-t-md bg-[#2A4475] transition-all duration-500"
                            style={{ height: `${bar.secondary}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-semibold text-[#B7BFD2]">
                          {bar.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#1E3561] flex items-center justify-between text-[11px] text-[#B7BFD2]">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#D4B25A] inline-block" />
                        <span>{isRtl ? 'المؤشر المستهدف / الإيراد' : 'Target / Revenue'}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#2A4475] inline-block" />
                        <span>{isRtl ? 'الأداء التشغيلي' : 'Operating Margin'}</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenFinanceModal(activeSample.title)}
                      className="text-[#D4B25A] hover:underline font-bold cursor-pointer"
                    >
                      {isRtl ? 'اطلب نموذجاً مماثلاً' : 'Request Similar Model'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4-Step Engagement Workflow */}
          <section className="py-16 bg-[#041630] border-t border-[#1E3561]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-xs font-bold tracking-widest text-[#D4B25A] uppercase block mb-2">
                  {copy.processTag}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold font-arabic-heading text-[#F4EFE4]">
                  {copy.processTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {copy.processSteps.map((st) => (
                  <div
                    key={st.step}
                    className="rounded-2xl bg-[#0A2148] border border-[#1E3561] p-6 relative"
                  >
                    <div className="font-mono text-2xl font-extrabold text-[#D4B25A] mb-3">
                      {st.step}
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#F4EFE4] mb-2">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D3CBB9] leading-relaxed">{st.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* B2B Client Sectors Served */}
          <section className="py-16 bg-[#01172E] border-t border-[#1E3561]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-xs sm:text-sm font-bold tracking-widest text-[#D4B25A] uppercase block mb-2">
                  {copy.sectorsTag}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold font-arabic-heading text-[#F4EFE4] mb-3">
                  {copy.sectorsTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#D3CBB9]">{copy.sectorsSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {copy.sectors.map((sector) => (
                  <div
                    key={sector.id}
                    className="rounded-2xl bg-[#0A2148] border border-[#1E3561] hover:border-[#D4B25A]/50 p-6 transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#041630] border border-[#2A4475] flex items-center justify-center text-[#D4B25A] shrink-0">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-extrabold text-[#F4EFE4] mb-1">
                          {sector.title}
                        </h3>
                        <span className="inline-block font-mono text-[11px] text-[#D4B25A] font-semibold mb-2">
                          {sector.tools}
                        </span>
                        <p className="text-xs sm:text-sm text-[#D3CBB9] leading-relaxed">
                          {sector.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Accounting & Finance FAQ */}
          <section id="finance-faq" className="py-16 bg-[#041630] border-t border-[#1E3561]">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-10">
                <span className="text-xs sm:text-sm font-bold tracking-widest text-[#D4B25A] uppercase block mb-2">
                  {copy.faqTag}
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold font-arabic-heading text-[#F4EFE4] mb-3">
                  {copy.faqTitle}
                </h2>
                <p className="text-sm text-[#D3CBB9]">{copy.faqSubtitle}</p>
              </div>

              <div className="space-y-3.5">
                {copy.faqs.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        isOpen
                          ? 'bg-[#0A2148] border-[#D4B25A]/55 shadow-lg'
                          : 'bg-[#0A2148]/70 border-[#1E3561] hover:border-[#2A4475]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-start cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <HelpCircle className="w-4 h-4 text-[#D4B25A] shrink-0" />
                          <span className="text-sm sm:text-base font-bold text-[#F4EFE4]">
                            {item.q}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#D4B25A] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#D3CBB9] leading-relaxed border-t border-[#1E3561]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Subtle Cross-Division Bridge to Hajj & Umrah */}
          <section className="py-12 bg-[#01172E] border-t border-[#1E3561]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl bg-[#0A2148]/75 border border-[#2A4475] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#041630] border border-[#D4B25A]/45 flex items-center justify-center text-[#D4B25A] shrink-0">
                    <Landmark className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-[#F4EFE4]">
                      {copy.crossBridgeTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#D3CBB9] mt-0.5">
                      {copy.crossBridgeDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateView('hajj', 'top')}
                  className="shrink-0 px-5 py-2.5 rounded-full bg-[#F4EFE4] text-[#041630] hover:bg-[#FFF0B3] text-xs font-extrabold transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>{copy.crossBridgeCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

