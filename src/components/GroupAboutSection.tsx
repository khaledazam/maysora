import React from 'react';
import {
  ShieldCheck,
  Eye,
  Compass,
  Users,
  Landmark,
  Phone,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import type { Language } from '../data/translations';
import type { GroupCopy } from '../data/groupContent';

interface GroupAboutSectionProps {
  lang: Language;
  copy: GroupCopy['about'];
  onOpenFinanceConsultation: () => void;
}

export const GroupAboutSection: React.FC<GroupAboutSectionProps> = ({
  lang,
  copy,
  onOpenFinanceConsultation,
}) => {
  const isRtl = lang !== 'en';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const valueIcon = (type: GroupCopy['about']['values'][number]['icon']) => {
    switch (type) {
      case 'trust':
        return <ShieldCheck className="w-5 h-5 text-[#D4B25A]" />;
      case 'vision':
        return <Eye className="w-5 h-5 text-[#D4B25A]" />;
      case 'innovation':
        return <Compass className="w-5 h-5 text-[#D4B25A]" />;
      case 'partners':
        return <Users className="w-5 h-5 text-[#D4B25A]" />;
      case 'society':
        return <Landmark className="w-5 h-5 text-[#D4B25A]" />;
    }
  };

  return (
    <section id="about" className="py-20 bg-[#01172E] border-t border-b border-[#1E3561]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Founder Spotlight */}
        <div className="rounded-3xl bg-[#0A2148]/85 border border-[#2A4475] p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">
            {/* Monogram Circle */}
            <div className="shrink-0 flex flex-col items-center gap-3">
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border-[3px] border-[#D4B25A] bg-[#041630] flex flex-col items-center justify-center shadow-xl shadow-[#D4B25A]/10">
                <span className="text-5xl sm:text-6xl font-extrabold text-[#D4B25A] leading-none">
                  {isRtl ? 'ر.ع' : 'RA'}
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#B7BFD2] mt-2">
                  MAYSORA
                </span>
              </div>
            </div>

            {/* Bio Details */}
            <div className="flex-1 text-center lg:text-start space-y-4">
              <span className="inline-block font-mono text-xs font-bold tracking-[0.18em] text-[#D4B25A] uppercase">
                {copy.founderBadge}
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold font-arabic-heading text-[#F4EFE4]">
                {copy.founderName}
              </h2>

              <p className="text-sm sm:text-base font-semibold text-[#FFF0B3]">
                {copy.founderTitle}
              </p>

              <p className="text-sm sm:text-base text-[#D3CBB9] leading-relaxed max-w-3xl">
                {copy.founderBio}
              </p>

              {/* Supported Tools */}
              <div className="pt-2">
                <span className="text-xs font-bold text-[#B7BFD2] block mb-2.5">
                  {copy.toolsLabel}
                </span>
                <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                  {copy.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 rounded-full bg-[#041630] border border-[#2A4475] text-[#D3CBB9] font-mono text-xs font-semibold hover:border-[#D4B25A]/60 transition-colors"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={onOpenFinanceConsultation}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#D4B25A] text-[#F4EFE4] hover:bg-[#D4B25A] hover:text-[#041630] text-xs sm:text-sm font-bold transition-all cursor-pointer"
                >
                  <span>{copy.linkedInLabel}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Executive Operations & Hospitality Team */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-extrabold font-arabic-heading text-[#F4EFE4] mb-2">
              {copy.execTeamTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#D3CBB9]">{copy.execTeamSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {copy.execTeam.map((member) => (
              <div
                key={member.phone}
                className="rounded-2xl bg-[#0A2148] border border-[#1E3561] p-5 flex items-center justify-between gap-4 hover:border-[#D4B25A]/45 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-gold-gradient text-[#041630] font-extrabold text-base flex items-center justify-center shrink-0">
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base font-extrabold text-[#F4EFE4] truncate">
                      {member.name}
                    </h4>
                    <p className="text-xs text-[#D3CBB9] truncate mt-0.5">{member.role}</p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <a
                    href={`https://wa.me/2${member.phone.replace(/^0/, '0')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366]/15 border border-[#25D366]/40 hover:bg-[#25D366] text-[#25D366] hover:text-white text-xs font-bold transition-colors"
                    aria-label={isRtl ? `تواصل واتساب مع ${member.name}` : `WhatsApp ${member.name}`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{isRtl ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#041630] border border-[#2A4475] hover:border-[#D4B25A] text-xs font-bold text-[#FFF0B3] transition-colors"
                    aria-label={isRtl ? `اتصال مباشر مع ${member.name}` : `Call ${member.name}`}
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4B25A]" />
                    <span>{isRtl ? 'اتصال' : 'Call'}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5 Group Values Bar (from Brand Identity Key Visual) */}
        <div className="rounded-2xl bg-[#041630] border border-[#1E3561] p-6">
          <div className="flex items-center justify-center gap-2 mb-5">
            <CheckCircle2 className="w-4 h-4 text-[#D4B25A]" />
            <h3 className="text-sm font-extrabold text-[#D4B25A] tracking-wide">
              {copy.valuesTitle}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {copy.values.map((v, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#0A2148]/70 border border-[#1E3561] px-4 py-3.5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[#041630] border border-[#2A4475] flex items-center justify-center shrink-0">
                  {valueIcon(v.icon)}
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-extrabold text-[#F4EFE4] truncate">
                    {v.ar}
                  </div>
                  <div className="font-mono text-[10px] text-[#B7BFD2] tracking-wider truncate">
                    {v.en}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

