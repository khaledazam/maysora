import React from 'react';
import { ArrowRight, ArrowLeft, ChevronLeft, ChevronRight, BarChart3 } from 'lucide-react';
import type { Language } from '../data/translations';
import type { ActiveSectorView, GroupCopy } from '../data/groupContent';

interface HajjPortalHeaderProps {
  lang: Language;
  copy: GroupCopy['hajjBanner'];
  onNavigateView: (view: ActiveSectorView, anchorId?: string) => void;
}

export const HajjPortalHeader: React.FC<HajjPortalHeaderProps> = ({
  lang,
  copy,
  onNavigateView,
}) => {
  const isRtl = lang !== 'en';
  const CrumbSep = isRtl ? ChevronLeft : ChevronRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="pt-24 bg-[#01172E] border-b border-[#1E3561]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[#B7BFD2]">
          <button
            type="button"
            onClick={() => onNavigateView('group', 'top')}
            className="hover:text-[#D4B25A] transition-colors font-semibold cursor-pointer"
          >
            {copy.breadcrumbHome}
          </button>
          <CrumbSep className="w-3.5 h-3.5 text-[#D4B25A]" />
          <span className="text-[#FFF0B3] font-bold">{copy.breadcrumbCurrent}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateView('group', 'top')}
            className="px-3.5 py-1.5 rounded-full bg-[#0A2148] border border-[#2A4475] hover:border-[#D4B25A] text-xs font-bold text-[#F4EFE4] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <BackArrow className="w-3.5 h-3.5 text-[#D4B25A]" />
            <span>{copy.backToGroup}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateView('finance', 'top')}
            className="px-3.5 py-1.5 rounded-full bg-[#041630] border border-[#D4B25A]/45 hover:bg-[#D4B25A] hover:text-[#041630] text-xs font-bold text-[#D4B25A] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>{copy.switchToFinance}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

