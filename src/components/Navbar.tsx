import React, { useState, useEffect } from 'react';
import { Menu, X, Lock, ChevronDown, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Language } from '../data/translations';
import type { ActiveSectorView, GroupCopy } from '../data/groupContent';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  groupCopy: GroupCopy;
  activeView: ActiveSectorView;
  onNavigateView: (view: ActiveSectorView, anchorId?: string) => void;
  onOpenAdmin: () => void;
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  groupCopy,
  activeView,
  onNavigateView,
  onOpenAdmin,
  onOpenConsultation,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const isRtl = lang !== 'en';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: ActiveSectorView, anchorId?: string) => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    onNavigateView(view, anchorId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-2.5 shadow-xl shadow-black/30'
          : 'bg-[#01172E]/88 backdrop-blur-md border-b border-[#1E3561]/80 py-3'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <button
            type="button"
            onClick={() => handleNavClick('group', 'top')}
            className="flex items-center gap-3 group py-0.5 cursor-pointer shrink-0"
            aria-label={groupCopy.nav.home}
          >
            <img
              src="/images/logo_navy.png"
              alt="مجموعة ميسورا - MAYSORA GROUP"
              width={180}
              height={56}
              loading="eager"
              decoding="async"
              className="h-11 sm:h-12 w-auto object-contain rounded-lg drop-shadow-[0_2px_12px_rgba(212,178,90,0.22)] group-hover:scale-[1.03] transition-transform"
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-bold whitespace-nowrap">
            <button
              type="button"
              onClick={() => handleNavClick('group', 'top')}
              className={`py-1.5 transition-colors cursor-pointer relative ${
                activeView === 'group'
                  ? 'text-[#D4B25A] after:content-[""] after:absolute after:bottom-0 after:inset-x-0 after:h-[2px] after:bg-[#D4B25A]'
                  : 'text-[#F4EFE4]/85 hover:text-[#D4B25A]'
              }`}
            >
              {groupCopy.nav.home}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('finance', 'top')}
              className={`py-1.5 transition-colors cursor-pointer relative ${
                activeView === 'finance'
                  ? 'text-[#D4B25A] after:content-[""] after:absolute after:bottom-0 after:inset-x-0 after:h-[2px] after:bg-[#D4B25A]'
                  : 'text-[#F4EFE4]/85 hover:text-[#D4B25A]'
              }`}
            >
              {groupCopy.nav.finance}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('hajj', 'top')}
              className={`py-1.5 transition-colors cursor-pointer relative ${
                activeView === 'hajj'
                  ? 'text-[#D4B25A] after:content-[""] after:absolute after:bottom-0 after:inset-x-0 after:h-[2px] after:bg-[#D4B25A]'
                  : 'text-[#F4EFE4]/85 hover:text-[#D4B25A]'
              }`}
            >
              {groupCopy.nav.hajj}
            </button>

            {/* Group Activities Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="flex items-center gap-1 py-1.5 text-[#F4EFE4]/85 hover:text-[#D4B25A] transition-colors cursor-pointer"
              >
                <span>{groupCopy.nav.activities}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {dropdownOpen && (
                <div
                  className={`absolute top-full ${isRtl ? 'right-0' : 'left-0'} w-72 pt-2 z-50`}
                >
                  <div className="bg-[#0A2148] border border-[#2A4475] rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
                    <button
                      type="button"
                      onClick={() => handleNavClick('finance', 'top')}
                      className="w-full px-4 py-3 text-start flex items-center justify-between gap-2 text-[#F4EFE4] hover:bg-[#10295A] border-b border-[#1E3561] transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-bold text-[#FFF0B3]">{groupCopy.nav.finance}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4B25A] text-[#041630] font-extrabold">
                        {groupCopy.hero.primaryBadge}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavClick('hajj', 'top')}
                      className="w-full px-4 py-3 text-start flex items-center justify-between gap-2 text-[#F4EFE4] hover:bg-[#10295A] border-b border-[#1E3561] transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-bold">{groupCopy.hero.hajjTitle}</span>
                      {isRtl ? (
                        <ArrowLeft className="w-3.5 h-3.5 text-[#D4B25A]" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-[#D4B25A]" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavClick('group', 'upcoming-divisions')}
                      className="w-full px-4 py-2.5 text-start flex items-center justify-between gap-2 text-[#D3CBB9] hover:bg-[#10295A] border-b border-[#1E3561] text-xs cursor-pointer"
                    >
                      <span>{groupCopy.nav.realEstate}</span>
                      <span className="px-2 py-0.5 rounded-full border border-[#8A7440] text-[#E2C26E] text-[10px] font-bold">
                        {groupCopy.nav.comingSoon}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavClick('group', 'upcoming-divisions')}
                      className="w-full px-4 py-2.5 text-start flex items-center justify-between gap-2 text-[#D3CBB9] hover:bg-[#10295A] border-b border-[#1E3561] text-xs cursor-pointer"
                    >
                      <span>{groupCopy.nav.academic}</span>
                      <span className="px-2 py-0.5 rounded-full border border-[#8A7440] text-[#E2C26E] text-[10px] font-bold">
                        {groupCopy.nav.comingSoon}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavClick('group', 'upcoming-divisions')}
                      className="w-full px-4 py-2.5 text-start flex items-center justify-between gap-2 text-[#D3CBB9] hover:bg-[#10295A] text-xs cursor-pointer"
                    >
                      <span>{groupCopy.nav.operational}</span>
                      <span className="px-2 py-0.5 rounded-full border border-[#8A7440] text-[#E2C26E] text-[10px] font-bold">
                        {groupCopy.nav.comingSoon}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('finance', 'work')}
              className="py-1.5 text-[#F4EFE4]/85 hover:text-[#D4B25A] transition-colors cursor-pointer"
            >
              {groupCopy.nav.workSamples}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('group', 'about')}
              className="py-1.5 text-[#F4EFE4]/85 hover:text-[#D4B25A] transition-colors cursor-pointer"
            >
              {groupCopy.nav.about}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick(activeView, 'contact')}
              className="py-1.5 text-[#F4EFE4]/85 hover:text-[#D4B25A] transition-colors cursor-pointer"
            >
              {groupCopy.nav.contact}
            </button>
          </nav>

          {/* Desktop Right/Left Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {/* Language & Dialect Switcher */}
            <div className="flex items-center p-1 rounded-full bg-[#041630] border border-[#2A4475] text-[11px]">
              <button
                type="button"
                onClick={() => setLang('ar-eg')}
                className={`px-2.5 py-1 rounded-full font-bold transition-all cursor-pointer ${
                  lang === 'ar-eg'
                    ? 'bg-gold-gradient text-[#041630]'
                    : 'text-[#B7BFD2] hover:text-[#D4B25A]'
                }`}
              >
                عربي
              </button>
              <button
                type="button"
                onClick={() => setLang('ar-sa')}
                className={`px-2.5 py-1 rounded-full font-bold transition-all cursor-pointer ${
                  lang === 'ar-sa'
                    ? 'bg-gold-gradient text-[#041630]'
                    : 'text-[#B7BFD2] hover:text-[#D4B25A]'
                }`}
              >
                سعودي
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full font-bold transition-all cursor-pointer font-mono ${
                  lang === 'en'
                    ? 'bg-gold-gradient text-[#041630]'
                    : 'text-[#B7BFD2] hover:text-[#D4B25A]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="px-4 py-2 rounded-full bg-gold-gradient text-[#041630] text-xs font-extrabold hover:brightness-110 transition-all shadow-md shadow-[#D4B25A]/20 cursor-pointer whitespace-nowrap"
            >
              {groupCopy.nav.requestQuote}
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="p-2 rounded-full bg-[#0A2148] border border-[#2A4475] hover:border-[#D4B25A] text-[#B7BFD2] hover:text-[#D4B25A] transition-colors cursor-pointer"
              title="بوابة الإدارة (Admin)"
              aria-label="تسجيل دخول الإدارة"
            >
              <Lock className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar-eg' : 'en')}
              className="px-2.5 py-1 rounded-full bg-[#0A2148] border border-[#2A4475] text-[11px] font-bold text-[#FFF0B3] cursor-pointer"
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-[#0A2148] border border-[#2A4475] text-[#D4B25A] cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#01172E] border-t border-[#1E3561] px-5 py-5 space-y-4 animate-fadeIn">
          <div className="grid grid-cols-3 gap-2 pb-3 border-b border-[#1E3561]">
            <button
              type="button"
              onClick={() => {
                setLang('ar-eg');
                setMobileMenuOpen(false);
              }}
              className={`py-2 rounded-xl text-xs font-bold cursor-pointer ${
                lang === 'ar-eg'
                  ? 'bg-gold-gradient text-[#041630]'
                  : 'bg-[#0A2148] text-[#F4EFE4] border border-[#2A4475]'
              }`}
            >
              عربي (EG)
            </button>
            <button
              type="button"
              onClick={() => {
                setLang('ar-sa');
                setMobileMenuOpen(false);
              }}
              className={`py-2 rounded-xl text-xs font-bold cursor-pointer ${
                lang === 'ar-sa'
                  ? 'bg-gold-gradient text-[#041630]'
                  : 'bg-[#0A2148] text-[#F4EFE4] border border-[#2A4475]'
              }`}
            >
              سعودي (SA)
            </button>
            <button
              type="button"
              onClick={() => {
                setLang('en');
                setMobileMenuOpen(false);
              }}
              className={`py-2 rounded-xl text-xs font-bold cursor-pointer ${
                lang === 'en'
                  ? 'bg-gold-gradient text-[#041630]'
                  : 'bg-[#0A2148] text-[#F4EFE4] border border-[#2A4475]'
              }`}
            >
              English
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavClick('group', 'top')}
              className="py-2.5 text-start text-sm font-bold text-[#F4EFE4] border-b border-[#1E3561] cursor-pointer"
            >
              {groupCopy.nav.home}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('finance', 'top')}
              className="py-2.5 text-start text-sm font-bold text-[#D4B25A] border-b border-[#1E3561] flex items-center justify-between cursor-pointer"
            >
              <span>{groupCopy.nav.finance}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#D4B25A]/15 border border-[#D4B25A]/40">
                {groupCopy.hero.primaryBadge}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('hajj', 'top')}
              className="py-2.5 text-start text-sm font-bold text-[#F4EFE4] border-b border-[#1E3561] cursor-pointer"
            >
              {groupCopy.hero.hajjTitle}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('finance', 'work')}
              className="py-2.5 text-start text-sm font-bold text-[#D3CBB9] border-b border-[#1E3561] cursor-pointer"
            >
              {groupCopy.nav.workSamples}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('group', 'about')}
              className="py-2.5 text-start text-sm font-bold text-[#D3CBB9] border-b border-[#1E3561] cursor-pointer"
            >
              {groupCopy.nav.about}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(activeView, 'contact')}
              className="py-2.5 text-start text-sm font-bold text-[#D3CBB9] cursor-pointer"
            >
              {groupCopy.nav.contact}
            </button>
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 rounded-full bg-gold-gradient text-[#041630] font-extrabold text-sm cursor-pointer"
            >
              {groupCopy.nav.requestQuote}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-2.5 rounded-full bg-[#0A2148] border border-[#2A4475] text-xs font-semibold text-[#B7BFD2] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>بوابة الإدارة (Admin)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
