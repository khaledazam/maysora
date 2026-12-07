import React from 'react';
import { ShieldCheck, Award, Lock, Phone, MapPin } from 'lucide-react';
import type { Language } from '../data/translations';
import type { ActiveSectorView, GroupCopy } from '../data/groupContent';

interface FooterProps {
  lang: Language;
  groupCopy: GroupCopy;
  onNavigateView: (view: ActiveSectorView, anchorId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, groupCopy, onNavigateView }) => {
  const isEn = lang === 'en';

  return (
    <footer className="relative bg-[#01172E] border-t border-[#1E3561] pt-16 pb-10 text-[#D3CBB9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Group Brand */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigateView('group', 'top')}
              className="cursor-pointer block"
            >
              <img
                src="/images/logo_navy.png"
                alt="مجموعة ميسورا - MAYSORA GROUP"
                width={170}
                height={54}
                className="h-12 w-auto object-contain rounded-lg"
                loading="lazy"
              />
            </button>

            <p className="text-xs leading-relaxed text-[#B7BFD2]">
              {isEn
                ? 'MAYSORA Group — Integrated Accounting & Financial Advisory for enterprises alongside VIP Hajj, Umrah & Hospitality services.'
                : 'مجموعة ميسورا — كيان متكامل يجمع بين الاستشارات المحاسبية والمالية وحلول الأعمال للشركات، وخدمات السياحة وبرامج الحج والعمرة VIP.'}
            </p>

            <button
              type="button"
              onClick={() => onNavigateView('group', 'contact')}
              className="flex items-start gap-2 text-xs text-[#FFF0B3] hover:text-[#D4B25A] transition-colors text-start cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#D4B25A] shrink-0 mt-0.5" />
              <span>
                {isEn
                  ? 'Aswaq Al-Madina Mall, New Borg El Arab City, Alexandria'
                  : 'مول أسواق المدينة، مدينة برج العرب الجديدة، الإسكندرية'}
              </span>
            </button>
          </div>

          {/* Col 2: Active Divisions */}
          <div>
            <h4 className="text-sm font-extrabold font-arabic-heading text-[#F4EFE4] mb-4">
              {isEn ? 'Active Group Divisions' : 'القطاعات الفعالة'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('group', 'top')}
                  className="hover:text-[#D4B25A] transition-colors cursor-pointer"
                >
                  {groupCopy.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('finance', 'top')}
                  className="text-[#D4B25A] font-bold hover:text-[#FFF0B3] transition-colors cursor-pointer"
                >
                  {groupCopy.nav.finance}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('finance', 'work')}
                  className="hover:text-[#D4B25A] transition-colors cursor-pointer"
                >
                  {groupCopy.nav.workSamples}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('hajj', 'top')}
                  className="hover:text-[#D4B25A] transition-colors cursor-pointer"
                >
                  {groupCopy.hero.hajjTitle}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('group', 'about')}
                  className="hover:text-[#D4B25A] transition-colors cursor-pointer"
                >
                  {groupCopy.nav.about}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Upcoming Group Horizons */}
          <div>
            <h4 className="text-sm font-extrabold font-arabic-heading text-[#F4EFE4] mb-4">
              {groupCopy.hero.otherActivitiesTitle}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {groupCopy.hero.upcomingItems.map((u) => (
                <li key={u.id} className="flex items-center justify-between gap-2">
                  <span>{u.title}</span>
                  <span className="px-2 py-0.5 rounded-full border border-[#8A7440] text-[#E2C26E] text-[10px] font-bold">
                    {groupCopy.hero.comingSoonLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Governance & Contact */}
          <div className="space-y-3 text-xs">
            <h4 className="text-sm font-extrabold font-arabic-heading text-[#F4EFE4] mb-4">
              {isEn ? 'Trust & Direct Contact' : 'الاعتماد والتواصل المباشر'}
            </h4>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4B25A] shrink-0" />
              <span>{isEn ? '25+ Years Financial & Management Experience' : 'خبرة +25 عاماً في الإدارة المالية والمحاسبية'}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4B25A] shrink-0" />
              <span>{isEn ? 'Licensed Hajj & Umrah VIP Operations' : 'عمليات حج وعمرة معتمدة وضيافة الحرم'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#D4B25A] shrink-0" />
              <span>{isEn ? 'Strict NDA & Data Confidentiality' : 'سرية تامة لبيانات الشركات وكبار الشخصيات'}</span>
            </div>

            <div className="pt-3 border-t border-[#1E3561] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#F4EFE4]">
                  {isEn ? 'Eng. Ahmed Ramadan' : 'م. أحمد رمضان'}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://wa.me/201011860173"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline font-bold"
                  >
                    {isEn ? 'WhatsApp' : 'واتساب'}
                  </a>
                  <span className="text-[#2A4475]">•</span>
                  <a
                    href="tel:01011860173"
                    className="inline-flex items-center gap-1 font-bold text-[#FFF0B3] hover:text-[#D4B25A]"
                  >
                    <Phone className="w-3 h-3 text-[#D4B25A]" />
                    <span>{isEn ? 'Call' : 'اتصال'}</span>
                  </a>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#F4EFE4]">
                  {isEn ? 'Ms. Soma Shaaban' : 'أ. سومة شعبان'}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://wa.me/201017776863"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline font-bold"
                  >
                    {isEn ? 'WhatsApp' : 'واتساب'}
                  </a>
                  <span className="text-[#2A4475]">•</span>
                  <a
                    href="tel:01017776863"
                    className="inline-flex items-center gap-1 font-bold text-[#FFF0B3] hover:text-[#D4B25A]"
                  >
                    <Phone className="w-3 h-3 text-[#D4B25A]" />
                    <span>{isEn ? 'Call' : 'اتصال'}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#1E3561] flex flex-col sm:flex-row items-center justify-between text-xs text-[#B7BFD2] gap-3">
          <p>© 2026 مجموعة ميسورا · <span className="font-mono">MAYSORA GROUP</span></p>
          <p className="text-[11px]">
            {isEn
              ? 'Accounting & Financial Advisory • Travel, Hajj & Umrah VIP'
              : 'الاستشارات المحاسبية والمالية • السياحة والحج والعمرة VIP'}
          </p>
        </div>
      </div>
    </footer>
  );
};
