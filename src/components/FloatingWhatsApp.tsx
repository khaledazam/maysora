import React from 'react';
import { MessageSquare } from 'lucide-react';
import type { Language } from '../data/translations';
import type { ActiveSectorView } from '../data/groupContent';
import { trackEvent } from '../services/analytics';

interface FloatingWhatsAppProps {
  lang: Language;
  activeView: ActiveSectorView;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ lang, activeView }) => {
  const isEn = lang === 'en';

  const handleWhatsAppClick = () => {
    trackEvent('whatsapp_click', { location: 'floating_button', lang, activeView });

    let text = '';
    if (isEn) {
      text =
        activeView === 'hajj'
          ? 'Hello MAYSORA VIP Concierge, I would like to inquire about your Hajj & Umrah packages.'
          : 'Hello MAYSORA Group, I would like to request an Accounting & Financial Advisory consultation.';
    } else if (activeView === 'hajj') {
      text =
        lang === 'ar-sa'
          ? 'السلام عليكم، حاب أستفسر عن برامج مجموعة ميسورا للحج والعمرة وباقات VIP.'
          : 'السلام عليكم، حابب أستفسر عن برامج مجموعة ميسورا للحج والعمرة.';
    } else {
      text =
        'السلام عليكم ورحمة الله، أود التواصل مع مجموعة ميسورا بخصوص الاستشارات المحاسبية والمالية وحلول الأعمال.';
    }

    window.open(`https://wa.me/201011860173?text=${encodeURIComponent(text)}`, '_blank');
  };

  const tooltipText = isEn
    ? activeView === 'hajj'
      ? 'Chat with Hajj & Umrah Concierge'
      : 'Chat with MAYSORA Advisory Team'
    : activeView === 'hajj'
    ? 'تواصل مع مستشار الحج والعمرة (01011860173)'
    : 'واتساب الأعمال — مجموعة ميسورا (01011860173)';

  return (
    <div className={`fixed bottom-6 ${!isEn ? 'left-6' : 'right-6'} z-40 group`}>
      <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 hidden group-hover:block whitespace-nowrap bg-[#01172E]/95 border border-[#D4B25A]/45 text-[#FFF0B3] text-xs px-3 py-1.5 rounded-xl shadow-xl backdrop-blur-md">
        {tooltipText}
      </div>

      <button
        onClick={handleWhatsAppClick}
        className="relative w-14 h-14 rounded-full p-[2px] bg-gradient-to-tr from-[#25D366] via-[#D4B25A] to-[#25D366] shadow-2xl shadow-[#25D366]/30 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
        aria-label="WhatsApp Business"
      >
        <div className="w-full h-full bg-[#041630] rounded-full flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors">
          <MessageSquare className="w-7 h-7 fill-current" />
        </div>

        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#25D366] rounded-full flex items-center justify-center">
          <span className="w-full h-full rounded-full bg-[#25D366] animate-ping opacity-75" />
        </span>
      </button>
    </div>
  );
};
