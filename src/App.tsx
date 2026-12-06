import { useState, useEffect, useCallback } from 'react';
import type { Language } from './data/translations';
import { translations } from './data/translations';
import type { ActiveSectorView } from './data/groupContent';
import { getGroupCopy } from './data/groupContent';
import { Navbar } from './components/Navbar';
import { GroupHero } from './components/GroupHero';
import { GroupAboutSection } from './components/GroupAboutSection';
import { FinancePortalPage } from './components/FinancePortalPage';
import { HajjPortalHeader } from './components/HajjPortalHeader';
import { Hero } from './components/Hero';
import { PartnersSection } from './components/PartnersSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { PackagesHub } from './components/PackagesHub';
import { HotelsShowcase } from './components/HotelsShowcase';
import { JourneyTimeline } from './components/JourneyTimeline';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { BookingModal } from './components/BookingModal';
import { BrochureModal } from './components/BrochureModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { FloatingNav } from './components/FloatingNav';
import { Footer } from './components/Footer';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { isAuthenticated } from './services/authService';

const SITE_BASE_URL = 'https://www.maysoragroup.com';

function isAdminLocation(): boolean {
  if (typeof window === 'undefined') return false;
  const h = window.location.hash.toLowerCase();
  const p = window.location.pathname.toLowerCase();
  return (
    h.startsWith('#admin') ||
    h.startsWith('#dashboard') ||
    p.startsWith('/admin') ||
    p.startsWith('/dashboard')
  );
}

function resolveSectorFromLocation(): ActiveSectorView {
  if (typeof window === 'undefined') return 'group';
  const p = window.location.pathname.toLowerCase();
  const h = window.location.hash.toLowerCase();

  if (
    p.startsWith('/finance') ||
    p.startsWith('/accounting') ||
    h.startsWith('#/finance') ||
    h.startsWith('#finance') ||
    h.startsWith('#work')
  ) {
    return 'finance';
  }

  if (
    p.startsWith('/hajj') ||
    p.startsWith('/umrah') ||
    p.startsWith('/travel') ||
    h.startsWith('#/hajj') ||
    h.startsWith('#hajj') ||
    h.startsWith('#packages') ||
    h.startsWith('#hotels') ||
    h.startsWith('#journey')
  ) {
    return 'hajj';
  }

  return 'group';
}

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const migrationKey = 'maysora_lang_default_eg_v1';
    if (typeof window !== 'undefined' && !localStorage.getItem(migrationKey)) {
      localStorage.setItem('maysora_lang', 'ar-eg');
      localStorage.setItem(migrationKey, 'true');
      return 'ar-eg';
    }
    const saved =
      typeof window !== 'undefined' ? (localStorage.getItem('maysora_lang') as Language) : null;
    if (saved && (saved === 'ar-eg' || saved === 'ar-sa' || saved === 'ar' || saved === 'en')) {
      return saved;
    }
    return 'ar-eg';
  });

  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [view, setView] = useState<'site' | 'admin'>(() =>
    isAdminLocation() ? 'admin' : 'site'
  );
  const [activeSector, setActiveSector] = useState<ActiveSectorView>(() =>
    resolveSectorFromLocation()
  );
  const [isAdminAuthed, setIsAdminAuthed] = useState<boolean>(() => isAuthenticated());

  useEffect(() => {
    const syncRouteFromLocation = () => {
      if (isAdminLocation()) {
        setView('admin');
        setIsAdminAuthed(isAuthenticated());
        return;
      }
      setView('site');
      setActiveSector(resolveSectorFromLocation());
    };

    window.addEventListener('hashchange', syncRouteFromLocation);
    window.addEventListener('popstate', syncRouteFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncRouteFromLocation);
      window.removeEventListener('popstate', syncRouteFromLocation);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('maysora_lang', lang);
    const isEn = lang === 'en';
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    document.documentElement.lang = isEn ? 'en' : 'ar';

    if (view === 'admin') {
      document.title = 'بوابة الإدارة | مجموعة ميسورا - MAYSORA Admin';
      setMetaTag('meta[name="robots"]', 'noindex, nofollow');
      return;
    }

    setMetaTag(
      'meta[name="robots"]',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    const seoBySector: Record<
      ActiveSectorView,
      { title: string; description: string; canonicalPath: string; ogImage: string }
    > = {
      group: {
        title: isEn
          ? 'MAYSORA Group | Accounting & Financial Advisory • VIP Hajj & Umrah'
          : 'مجموعة ميسورا | الاستشارات المحاسبية والمالية والسياحة والحج والعمرة • MAYSORA Group',
        description: isEn
          ? 'MAYSORA Group delivers integrated accounting advisory, Power BI dashboards, financial systems automation, and feasibility studies alongside VIP Hajj & Umrah services.'
          : 'مجموعة ميسورا: استشارات محاسبية ومالية متكاملة، تقارير Power BI، أتمتة الأنظمة المحاسبية ودراسات الجدوى للشركات بخبرة +25 عاماً، إلى جانب قطاع السياحة والحج والعمرة VIP.',
        canonicalPath: '/',
        ogImage: `${SITE_BASE_URL}/images/group_hero_bg.jpg`,
      },
      finance: {
        title: isEn
          ? 'Accounting & Financial Advisory | Power BI & Automation • MAYSORA Group'
          : 'الاستشارات المحاسبية والمالية ولوحات Power BI وأتمتة الأنظمة | مجموعة ميسورا',
        description: isEn
          ? 'Smart accounting advisory, financial control, Power BI executive dashboards, Excel/Power Query/VBA automation, and feasibility studies with 25+ years of KSA & Egypt experience.'
          : 'استشارات محاسبية وضبط مالي، لوحات Power BI، أتمتة أنظمة Excel وPower Query وربط QuickBooks وFoodics، ودراسات الجدوى للشركات في السعودية ومصر والعالم.',
        canonicalPath: '/finance',
        ogImage: `${SITE_BASE_URL}/images/sector_finance.jpg`,
      },
      hajj: {
        title: isEn
          ? 'VIP Hajj, Umrah & Al-Haram Suites | MAYSORA Travel Division'
          : 'قطاع السياحة والحج والعمرة VIP • فنادق الحرم وبرامج أكتوبر | مجموعة ميسورا',
        description: isEn
          ? 'Bespoke VIP Hajj & Umrah packages, October Umrah programs, Al Safwah Royal Orchid & Fairmont suites facing the Kaaba, and 24/7 private concierge.'
          : 'برامج الحج والعمرة الملكية VIP وعمرة شهر أكتوبر الاقتصادية من برج العرب وسفنكس والقاهرة، وأجنحة فندق الصفوة رويال أوركيد وفيرمونت المطلة على الكعبة المشرفة.',
        canonicalPath: '/hajj',
        ogImage: `${SITE_BASE_URL}/images/648211000.jpg.jpeg`,
      },
    };

    const currentSeo = seoBySector[activeSector];
    const fullCanonicalUrl = `${SITE_BASE_URL}${currentSeo.canonicalPath}`;

    document.title = currentSeo.title;
    setMetaTag('meta[name="title"]', currentSeo.title);
    setMetaTag('meta[name="description"]', currentSeo.description);
    setMetaTag('meta[property="og:title"]', currentSeo.title);
    setMetaTag('meta[property="og:description"]', currentSeo.description);
    setMetaTag('meta[property="og:url"]', fullCanonicalUrl);
    setMetaTag('meta[property="og:image"]', currentSeo.ogImage);
    setMetaTag('meta[name="twitter:title"]', currentSeo.title);
    setMetaTag('meta[name="twitter:description"]', currentSeo.description);
    setMetaTag('meta[name="twitter:url"]', fullCanonicalUrl);
    setMetaTag('meta[name="twitter:image"]', currentSeo.ogImage);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', fullCanonicalUrl);
    }
  }, [lang, activeSector, view]);

  const t = translations[lang];
  const groupCopy = getGroupCopy(lang);

  // Modal Control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'finance' | 'hajj'>('finance');
  const [modalTitle, setModalTitle] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);
  const [selectedPreService, setSelectedPreService] = useState<string | undefined>(undefined);

  const navigateSectorView = useCallback((nextView: ActiveSectorView, anchorId?: string) => {
    setView('site');
    setActiveSector(nextView);

    const basePath =
      nextView === 'finance' ? '/finance' : nextView === 'hajj' ? '/hajj' : '/';
    const targetUrl =
      anchorId && anchorId !== 'top' ? `${basePath}#${anchorId}` : basePath;

    if (`${window.location.pathname}${window.location.hash}` !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }

    requestAnimationFrame(() => {
      if (!anchorId || anchorId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    });
  }, []);

  const handleOpenFinanceModal = (serviceName?: string) => {
    setModalMode('finance');
    setModalTitle(
      lang === 'en'
        ? 'Request Accounting & Financial Consultation'
        : 'طلب استشارة محاسبية ومالية'
    );
    setSelectedPackage(serviceName);
    setIsModalOpen(true);
  };

  const handleOpenBookingModal = () => {
    setModalMode('hajj');
    setModalTitle(t.modal.bookingTitle);
    setSelectedPackage(undefined);
    setIsModalOpen(true);
  };

  const handleSelectPackage = (packageName: string) => {
    setModalMode('hajj');
    setModalTitle(t.modal.bookingTitle);
    setSelectedPackage(packageName);
    setIsModalOpen(true);
  };

  const handleSelectCustomPackage = (customSpecs: string) => {
    setModalMode('hajj');
    setModalTitle(t.modal.bookingTitle);
    setSelectedPackage(customSpecs);
    setIsModalOpen(true);
  };

  const handleSelectService = (serviceKey: string) => {
    setSelectedPreService(serviceKey);
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (view === 'admin') {
    if (isAdminAuthed) {
      return (
        <AdminDashboard
          onBackToSite={() => {
            navigateSectorView('group', 'top');
          }}
          onLogout={() => {
            setIsAdminAuthed(false);
          }}
        />
      );
    }
    return (
      <AdminLogin
        onSuccess={() => {
          setIsAdminAuthed(true);
        }}
        onBackToSite={() => {
          navigateSectorView('group', 'top');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#041630] text-[#F4EFE4] selection:bg-[#D4B25A] selection:text-[#041630]">
      <Navbar
        lang={lang}
        setLang={setLang}
        groupCopy={groupCopy}
        activeView={activeSector}
        onNavigateView={navigateSectorView}
        onOpenAdmin={() => {
          setView('admin');
          window.location.hash = '#admin';
          setIsAdminAuthed(isAuthenticated());
        }}
        onOpenConsultation={() =>
          activeSector === 'hajj' ? handleOpenBookingModal() : handleOpenFinanceModal()
        }
      />

      {activeSector === 'group' && (
        <>
          <GroupHero
            lang={lang}
            copy={groupCopy.hero}
            onNavigateView={navigateSectorView}
            onRequestFinanceConsultation={() => handleOpenFinanceModal()}
          />

          <FinancePortalPage
            lang={lang}
            copy={groupCopy.financePage}
            onNavigateView={navigateSectorView}
            onOpenFinanceModal={handleOpenFinanceModal}
            compactHomePreview
          />

          <GroupAboutSection
            lang={lang}
            copy={groupCopy.about}
            onOpenFinanceConsultation={() => handleOpenFinanceModal()}
          />
        </>
      )}

      {activeSector === 'finance' && (
        <>
          <FinancePortalPage
            lang={lang}
            copy={groupCopy.financePage}
            onNavigateView={navigateSectorView}
            onOpenFinanceModal={handleOpenFinanceModal}
          />

          <GroupAboutSection
            lang={lang}
            copy={groupCopy.about}
            onOpenFinanceConsultation={() => handleOpenFinanceModal()}
          />
        </>
      )}

      {activeSector === 'hajj' && (
        <>
          <HajjPortalHeader
            lang={lang}
            copy={groupCopy.hajjBanner}
            onNavigateView={navigateSectorView}
          />
          <Hero lang={lang} t={t} onOpenBookingModal={handleOpenBookingModal} />
          <PartnersSection t={t} />
          <ServicesSection lang={lang} t={t} onSelectService={handleSelectService} />
          <WhyChooseUs t={t} />
          <PackagesHub
            lang={lang}
            t={t}
            onSelectPackage={handleSelectPackage}
            onSelectCustomPackage={handleSelectCustomPackage}
            onOpenBrochureModal={() => setIsBrochureOpen(true)}
          />
          <HotelsShowcase
            lang={lang}
            t={t}
            onBookHotel={(hotelName) => {
              setModalMode('hajj');
              setModalTitle(`${t.modal.bookingTitle} - ${hotelName}`);
              setSelectedPackage(`إقامة في ${hotelName}`);
              setIsModalOpen(true);
            }}
          />
          <JourneyTimeline lang={lang} t={t} />
          <TestimonialsSection t={t} />
          <FAQSection lang={lang} t={t} />
        </>
      )}

      <ContactSection
        lang={lang}
        t={t}
        activeView={activeSector}
        selectedPreService={selectedPreService}
      />

      <Footer lang={lang} groupCopy={groupCopy} onNavigateView={navigateSectorView} />

      <FloatingWhatsApp lang={lang} activeView={activeSector} />

      <FloatingNav lang={lang} />

      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalTitle}
        initialPackage={selectedPackage}
        mode={modalMode}
        lang={lang}
        t={t}
      />

      <BrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
        lang={lang}
        t={t}
      />
    </div>
  );
}

export default App;
