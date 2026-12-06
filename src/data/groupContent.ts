import type { Language } from './translations';

export type ActiveSectorView = 'group' | 'finance' | 'hajj';

export interface GroupCopy {
  nav: {
    home: string;
    finance: string;
    hajj: string;
    activities: string;
    workSamples: string;
    about: string;
    contact: string;
    requestQuote: string;
    comingSoon: string;
    realEstate: string;
    academic: string;
    operational: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    brandEn: string;
    subtitle: string;
    originLine: string;
    ctaConsult: string;
    ctaSamples: string;
    primaryBadge: string;
    financeTitle: string;
    financeEn: string;
    financeTags: string;
    financeCta: string;
    hajjTitle: string;
    hajjEn: string;
    hajjTags: string;
    hajjCta: string;
    otherActivitiesTitle: string;
    comingSoonLabel: string;
    upcomingItems: {
      id: string;
      title: string;
      en: string;
      desc: string;
      image: string;
    }[];
    trustBar: {
      value: string;
      label: string;
      icon: 'experience' | 'global' | 'privacy' | 'digital' | 'support';
    }[];
  };
  about: {
    sectionTag: string;
    founderBadge: string;
    founderName: string;
    founderTitle: string;
    founderBio: string;
    toolsLabel: string;
    tools: string[];
    linkedInLabel: string;
    execTeamTitle: string;
    execTeamSubtitle: string;
    execTeam: {
      name: string;
      role: string;
      phone: string;
      initials: string;
    }[];
    valuesTitle: string;
    values: {
      ar: string;
      en: string;
      icon: 'trust' | 'vision' | 'innovation' | 'partners' | 'society';
    }[];
  };
  financePage: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    ctaConsult: string;
    ctaSamples: string;
    pillarsTag: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    pillars: {
      id: string;
      title: string;
      en: string;
      desc: string;
      bullets: string[];
      icon: 'accounting' | 'powerbi' | 'automation' | 'feasibility';
    }[];
    samplesTag: string;
    samplesTitle: string;
    samplesSubtitle: string;
    samples: {
      id: string;
      tabLabel: string;
      title: string;
      sector: string;
      summary: string;
      metrics: { label: string; value: string; delta: string }[];
      deliverables: string[];
      chartTitle: string;
      chartBars: { label: string; primary: number; secondary: number }[];
    }[];
    processTag: string;
    processTitle: string;
    processSteps: { step: string; title: string; desc: string }[];
    intlTag: string;
    intlTitle: string;
    intlDesc: string;
    intlCta: string;
    sectorsTag: string;
    sectorsTitle: string;
    sectorsSubtitle: string;
    sectors: {
      id: string;
      title: string;
      tools: string;
      desc: string;
    }[];
    faqTag: string;
    faqTitle: string;
    faqSubtitle: string;
    faqs: { q: string; a: string }[];
    crossBridgeTitle: string;
    crossBridgeDesc: string;
    crossBridgeCta: string;
  };
  hajjBanner: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    backToGroup: string;
    switchToFinance: string;
  };
}

const arabicBase: GroupCopy = {
  nav: {
    home: 'الرئيسية',
    finance: 'الاستشارات المحاسبية والمالية',
    hajj: 'الحج والعمرة',
    activities: 'أنشطة المجموعة',
    workSamples: 'نماذج الأعمال',
    about: 'من نحن',
    contact: 'تواصل معنا',
    requestQuote: 'اطلب استشارة الآن',
    comingSoon: 'قريباً',
    realEstate: 'التطوير والتسويق العقاري',
    academic: 'الخدمات العلمية',
    operational: 'الخدمات التشغيلية',
  },
  hero: {
    eyebrow: 'مجموعة ميسورا',
    headline: 'نرى أبعد ... ونبني للمستقبل',
    brandEn: 'MAYSORA GROUP',
    subtitle: 'استشارات محاسبية ومالية وحلول أعمال متكاملة تدعم نمو شركاتك بكفاءة وموثوقية',
    originLine: 'من برج العرب - مصر إلى آفاق عالمية',
    ctaConsult: 'اطلب استشارة الآن',
    ctaSamples: 'شاهد نماذج أعمالنا',
    primaryBadge: 'النشاط الرئيسي',
    financeTitle: 'الاستشارات المحاسبية والمالية وحلول الأعمال',
    financeEn: 'Accounting, Financial Advisory & Business Solutions',
    financeTags: 'استشارات محاسبية • تقارير Power BI • أتمتة الأنظمة • دراسات جدوى',
    financeCta: 'استكشف القطاع المالي والمحاسبي',
    hajjTitle: 'السياحة والحج والعمرة',
    hajjEn: 'Travel, Hajj & Umrah VIP',
    hajjTags: 'خدمات السفر • برامج الحج والعمرة VIP • فنادق الحرم المكي',
    hajjCta: 'استكشف القطاع السياحي',
    otherActivitiesTitle: 'أنشطة المجموعة الأخرى',
    comingSoonLabel: 'قريباً',
    upcomingItems: [
      {
        id: 'real-estate',
        title: 'التطوير والتسويق العقاري',
        en: 'Real Estate Development & Marketing',
        desc: 'فرص استثمارية وحلول تطوير وتسويق عقاري متكاملة',
        image: '/images/sector_realestate.jpg',
      },
      {
        id: 'academic',
        title: 'الخدمات العلمية',
        en: 'Academic & Knowledge Services',
        desc: 'برامج تدريبية واستشارات معرفية وتأهيل مهني',
        image: '/images/sector_academic.jpg',
      },
      {
        id: 'operational',
        title: 'الخدمات التشغيلية',
        en: 'Operational Services',
        desc: 'حلول تشغيلية وإدارية تدعم كفاءة الأعمال والمصانع',
        image: '/images/sector_operational.jpg',
      },
    ],
    trustBar: [
      { value: '+25 عاماً', label: 'خبرة في الإدارة المالية والمحاسبية', icon: 'experience' },
      { value: 'خدمات دولية', label: 'عملاء في السعودية ومصر والخارج', icon: 'global' },
      { value: 'سرية تامة', label: 'لحماية بياناتك وبيانات شركتك', icon: 'privacy' },
      { value: 'حلول رقمية', label: 'تطوير وأتمتة الأنظمة والتقارير', icon: 'digital' },
      { value: 'دعم مستمر', label: 'معك في كل مرحلة', icon: 'support' },
    ],
  },
  about: {
    sectionTag: 'عن المجموعة والقيادة',
    founderBadge: 'FOUNDER · المؤسس والمدير المالي',
    founderName: 'رمضان عبدالعزيز',
    founderTitle: 'المؤسس والمدير المالي لمجموعة ميسورا • خبرة تتجاوز 25 عاماً',
    founderBio:
      'خبرة تتجاوز 25 عاماً في الإدارة المالية والتحليل المالي والمحاسبي بالمملكة العربية السعودية، إضافة إلى خبرة عملية في مصر عبر شركات من قطاعات متنوعة. يشرف بنفسه على تشخيص كل مشروع ومراجعته النهائية ليصل العميل إلى نتائج دقيقة وقرارات واضحة وقابلة للتطبيق.',
    toolsLabel: 'الأنظمة والأدوات المعتمدة:',
    tools: ['Power BI', 'Excel', 'Power Query', 'VBA', 'QuickBooks', 'Foodics', 'Delta', 'FoxPro'],
    linkedInLabel: 'طلب تواصل مباشر مع الإدارة المالية',
    execTeamTitle: 'فريق التنفيذ وإدارة قطاع الضيافة وكبار الشخصيات',
    execTeamSubtitle: 'كفاءات متخصصة تدير عمليات الحج والعمرة وخدمة العملاء على مدار الساعة.',
    execTeam: [
      {
        name: 'م. أحمد رمضان',
        role: 'المسؤول التنفيذي لخدمات كبار الشخصيات والشراكات',
        phone: '01011860173',
        initials: 'AR',
      },
      {
        name: 'أ. سومة شعبان',
        role: 'مستشارة التنسيق والحجوزات وخدمة المعتمرين',
        phone: '01017776863',
        initials: 'SS',
      },
    ],
    valuesTitle: 'ركائز وقيم مجموعة ميسورا',
    values: [
      { ar: 'مصداقية', en: 'TRUST', icon: 'trust' },
      { ar: 'رؤية بعيدة المدى', en: 'LONG-TERM VISION', icon: 'vision' },
      { ar: 'حلول مبتكرة', en: 'INNOVATIVE SOLUTIONS', icon: 'innovation' },
      { ar: 'شراكات تصنع الأثر', en: 'SUSTAINABLE PARTNERSHIPS', icon: 'partners' },
      { ar: 'قيمة للمجتمع', en: 'VALUE TO SOCIETY', icon: 'society' },
    ],
  },
  financePage: {
    breadcrumbHome: 'مجموعة ميسورا',
    breadcrumbCurrent: 'الاستشارات المحاسبية والمالية وحلول الأعمال',
    badge: 'النشاط الرئيسي للمجموعة • استشارات محاسبية ومالية للشركات عن بُعد وميدانياً',
    title: 'استشارات محاسبية وحلول مالية ذكية',
    titleHighlight: 'لقرارات أوضح ونمو مستدام',
    subtitle:
      'نحوّل بيانات شركتك المحاسبية والتشغيلية إلى قوائم منضبطة، ولوحات Power BI تفاعلية، وأنظمة مؤتمتة توفر الوقت وتمنح الإدارة رؤية دقيقة للأرباح والسيولة، بخبرة تتجاوز 25 عاماً في السعودية ومصر.',
    ctaConsult: 'احجز جلسة تشخيص مالي ومحاسبي',
    ctaSamples: 'استعرض نماذج الأعمال',
    pillarsTag: 'خدمات القطاع المحاسبي والمالي',
    pillarsTitle: 'منظومة متكاملة لإدارة المال والمحاسبة',
    pillarsSubtitle: 'أربع ركائز عملية تغطي التأسيس المحاسبي، التقارير الذكية، الأتمتة، والتخطيط الاستثماري.',
    pillars: [
      {
        id: 'accounting',
        title: 'الاستشارات المحاسبية والضبط المالي',
        en: 'Accounting Advisory & Financial Control',
        desc: 'تنظيم الدفاتر، بناء وتطوير شجرة الحسابات، مراجعة القيود والتسويات البنكية، وإعداد القوائم المالية الدورية مع ضوابط رقابية دقيقة.',
        bullets: [
          'هيكلة شجرة الحسابات ومراكز التكلفة للشركات والأنشطة المتعددة',
          'مراجعة الإقفال الشهري والسنوي وإعداد القوائم المالية (P&L / Balance Sheet)',
          'تنظيم دورة المبيعات والمشتريات والمخزون وأعمار الديون',
          'مواءمة التقارير المحاسبية مع متطلبات الزكاة والضريبة (ZATCA / مصلحة الضرائب)',
        ],
        icon: 'accounting',
      },
      {
        id: 'powerbi',
        title: 'التقارير الإدارية ولوحات Power BI',
        en: 'Financial Reporting & Power BI',
        desc: 'لوحات قيادة تفاعلية لحظية للإدارة العليا تربط المبيعات، التحصيل، الهوامش، والمصروفات في شاشة واحدة واضحة.',
        bullets: [
          'لوحات متابعة المبيعات حسب الفرع والمنتج والمندوب',
          'تحليل الربحية الصافية وتكلفة البضاعة المباعة (COGS)',
          'مراقبة أعمار الديون (Receivables Aging) والتدفقات النقدية',
          'تحديث دوري آلي وتقارير تنفيذية ثنائية اللغة (عربي / English)',
        ],
        icon: 'powerbi',
      },
      {
        id: 'automation',
        title: 'أتمتة الأنظمة المحاسبية والمالية',
        en: 'Finance Systems Automation',
        desc: 'تصميم أنظمة Excel وPower Query وVBA بشاشات إدخال عربية سهلة تقلل العمل اليدوي والأخطاء وتربط أنظمة ERP ونقاط البيع.',
        bullets: [
          'ربط وسحب البيانات آلياً من QuickBooks وFoodics وDelta وFoxPro',
          'نماذج إدخال ذكية للفواتير والمصروفات والعُهد والمرتبات',
          'توحيد بيانات الفروع المتعددة بضغطة زر بدون نسخ يدوي',
          'تدريب الفريق المالي وتسليم دليل استخدام واضح',
        ],
        icon: 'automation',
      },
      {
        id: 'feasibility',
        title: 'دراسات الجدوى والتخطيط المالي',
        en: 'Feasibility & Financial Planning',
        desc: 'نماذج مالية احترافية لتقييم المشاريع والتوسعات قبل قرار الاستثمار، تشمل التكاليف ونقطة التعادل والسيولة.',
        bullets: [
          'حساب رأس المال العامل والتدفقات النقدية المتوقعة (3-5 سنوات)',
          'تحليل نقطة التعادل (Break-Even) وفترة الاسترداد والعائد على الاستثمار',
          'اختبار السيناريوهات المتفائلة والمتحفظة (Sensitivity Analysis)',
          'موازنات تشغيلية ورقابية مقارنة بالأداء الفعلي (Budget vs Actual)',
        ],
        icon: 'feasibility',
      },
    ],
    samplesTag: 'نماذج الأعمال والتطبيقات العملية',
    samplesTitle: 'شاهد كيف نحول الأرقام إلى لوحات قرار واضحة',
    samplesSubtitle: 'أمثلة تفاعلية لمخرجاتنا المعتمدة في شركات التجزئة والمطاعم والتوزيع والمقاولات.',
    samples: [
      {
        id: 'pbi-exec',
        tabLabel: 'لوحة Power BI للإدارة التنفيذية',
        title: 'لوحة الربحية والمبيعات وأعمار الديون (Power BI)',
        sector: 'شركات التوزيع والتجارة • السعودية ومصر',
        summary: 'ربط مباشر مع نظام الحسابات ونقاط البيع لمتابعة صافي الربح والتحصيل وتأخر السداد لحظياً.',
        metrics: [
          { label: 'نمو هامش الربح الصافي', value: '+18.4%', delta: 'بعد ضبط مراكز التكلفة' },
          { label: 'تحصيل المتأخرات (+60 يوم)', value: '91%', delta: 'انخفاض الديون المتعثرة' },
          { label: 'زمن إعداد التقرير الشهري', value: '5 دقائق', delta: 'بدلاً من 6 أيام عمل' },
        ],
        deliverables: ['نموذج بيانات موحد (Star Schema)', 'شاشة مبيعات وتحليل فروع', 'تقرير أعمار الديون الآلي'],
        chartTitle: 'مقارنة الإيرادات مقابل صافي التشغيل (آلاف)',
        chartBars: [
          { label: 'يناير', primary: 72, secondary: 48 },
          { label: 'فبراير', primary: 78, secondary: 54 },
          { label: 'مارس', primary: 86, secondary: 62 },
          { label: 'أبريل', primary: 81, secondary: 59 },
          { label: 'مايو', primary: 94, secondary: 71 },
          { label: 'يونيو', primary: 100, secondary: 79 },
        ],
      },
      {
        id: 'erp-auto',
        tabLabel: 'نظام أتمتة Power Query & Foodics',
        title: 'نظام توحيد الفروع والمطابقة المالية الآلية',
        sector: 'قطاع المطاعم والتجزئة (Foodics / QuickBooks)',
        summary: 'سحب مبيعات نقاط البيع ومطابقتها تلقائياً مع التحويلات البنكية وتكلفة المخزون بملف Excel/Power Query عربي.',
        metrics: [
          { label: 'دقة مطابقة البنوك والصناديق', value: '99.8%', delta: 'كشف الفروقات فوراً' },
          { label: 'توفير ساعات العمل اليدوي', value: '45 ساعة/شهر', delta: 'للفريق المحاسبي' },
          { label: 'عدد الفروع المربوطة', value: '12 فرعاً', delta: 'في لوحة موحدة' },
        ],
        deliverables: ['شاشات إدخال مصروفات وعُهد عربية', 'ربط Power Query مع Foodics', 'تقرير هدر وتكلفة الوجبات'],
        chartTitle: 'تطور كفاءة المطابقة وتوفير الوقت (%)',
        chartBars: [
          { label: 'شهر 1', primary: 55, secondary: 35 },
          { label: 'شهر 2', primary: 68, secondary: 46 },
          { label: 'شهر 3', primary: 82, secondary: 61 },
          { label: 'شهر 4', primary: 90, secondary: 74 },
          { label: 'شهر 5', primary: 96, secondary: 84 },
          { label: 'شهر 6', primary: 99, secondary: 92 },
        ],
      },
      {
        id: 'feas-model',
        tabLabel: 'نموذج دراسة جدوى وتدفقات نقدية',
        title: 'نموذج التوسع الاستثماري ونقطة التعادل (3 سنوات)',
        sector: 'مشاريع صناعية وخدمية وتطوير أعمال',
        summary: 'نموذج مالي ديناميكي يختبر حساسية الأسعار والتكاليف ويحدد الاحتياج التمويلي بدقة قبل بدء التنفيذ.',
        metrics: [
          { label: 'نقطة التعادل المتوقعة', value: 'الشهر 11', delta: 'تحت السيناريو المتحفظ' },
          { label: 'العائد الداخلي (IRR)', value: '28.5%', delta: 'صافي بعد التكاليف التشغيلية' },
          { label: 'سيناريوهات المحاكاة', value: '3 مستويات', delta: 'متحفظ / أساسي / متفائل' },
        ],
        deliverables: ['جدول النفقات الرأسمالية والتشغيلية', 'قائمة الدخل والتدفقات النقدية 36 شهراً', 'ملخص تنفيذي للمستثمرين والبنوك'],
        chartTitle: 'تطور التدفق النقدي التراكمي خلال 6 أرباع',
        chartBars: [
          { label: 'Q1', primary: 24, secondary: 18 },
          { label: 'Q2', primary: 42, secondary: 32 },
          { label: 'Q3', primary: 61, secondary: 48 },
          { label: 'Q4', primary: 76, secondary: 63 },
          { label: 'Q5', primary: 88, secondary: 75 },
          { label: 'Q6', primary: 100, secondary: 86 },
        ],
      },
    ],
    processTag: 'منهجية العمل عن بُعد وميدانياً',
    processTitle: 'كيف نبدأ العمل مع شركتك؟',
    processSteps: [
      { step: '01', title: 'جلسة تشخيص مجانية', desc: 'نستمع لطبيعة نشاطك، النظام المحاسبي الحالي، والتحديات في التقارير أو الرقابة.' },
      { step: '02', title: 'نطاق عمل وعرض واضح', desc: 'نحدد المخرجات الدقيقة، الجدول الزمني، وآلية العمل (عن بُعد أو حضورياً) بسرية تامة.' },
      { step: '03', title: 'البناء والربط والأتمتة', desc: 'تصميم شجرة الحسابات أو لوحات Power BI وأنظمة Excel/VBA واختبارها على بياناتك الفعلية.' },
      { step: '04', title: 'المراجعة النهائية والتدريب', desc: 'مراجعة مباشرة من المدير المالي رمضان عبدالعزيز، وتسليم وتدريب فريقك مع دعم مستمر.' },
    ],
    intlTag: 'FOR INTERNATIONAL CLIENTS · خدماتنا عبر الحدود',
    intlTitle: 'وضوح مالي ومحاسبي لشركتك أينما كنت في السعودية أو مصر أو العالم',
    intlDesc: 'أكثر من 25 عاماً من الخبرة في الإدارة المالية بالمملكة العربية السعودية ومصر. نعمل عن بُعد باللغتين العربية والإنجليزية مع التزام كامل بسرية البيانات.',
    intlCta: 'اطلب استشارة للشركات الآن',
    sectorsTag: 'قطاعات الأعمال التي نخدمها',
    sectorsTitle: 'حلول محاسبية ومالية مصممة حسب طبيعة نشاطك',
    sectorsSubtitle: 'خبرة عملية ممتدة في السعودية ومصر عبر قطاعات تجارية وخدمية وصناعية متنوعة.',
    sectors: [
      {
        id: 'fb',
        title: 'المطاعم والكافيهات وسلاسل التغذية (F&B)',
        tools: 'Foodics · Power BI · Food Cost',
        desc: 'ضبط تكلفة الوجبات والهدر، مطابقة مبيعات نقاط البيع مع البنوك، وتحليل ربحية كل فرع يومياً.',
      },
      {
        id: 'retail',
        title: 'التجارة والتوزيع وسلاسل التجزئة',
        tools: 'QuickBooks · Delta · Power Query',
        desc: 'متابعة أعمار الديون والتحصيل، تقييم دوران المخزون، ومقارنة أداء الفروع والمندوبين بدقة.',
      },
      {
        id: 'contracting',
        title: 'المقاولات والتطوير العقاري',
        tools: 'Cost Centers · Cash Flow · Feasibility',
        desc: 'إدارة مراكز التكلفة لكل مشروع، متابعة المستخلصات والالتزامات، وتخطيط التدفقات النقدية.',
      },
      {
        id: 'industrial',
        title: 'الشركات الصناعية واللوجستية',
        tools: 'Excel VBA · Break-Even · Budgeting',
        desc: 'تحليل تكلفة الإنتاج ونقطة التعادل، أتمتة التقارير التشغيلية، ومراقبة انحرافات الموازنة.',
      },
    ],
    faqTag: 'الأسئلة الشائعة للشركات',
    faqTitle: 'إجابات واضحة حول الاستشارات المحاسبية والمالية',
    faqSubtitle: 'كل ما يهم أصحاب الشركات والمديرين الماليين قبل بدء التعاون معنا.',
    faqs: [
      {
        q: 'هل يلزم تغيير برنامج الحسابات الحالي في شركتنا للعمل معكم؟',
        a: 'لا، نعمل مباشرة فوق أنظمتكم الحالية (مثل QuickBooks، Foodics، Delta، FoxPro أو Excel) ونبني طبقة ربط وأتمتة ولوحات Power BI دون تعطيل سير العمل اليومي.',
      },
      {
        q: 'كيف يتم تنفيذ الاستشارات المحاسبية والتقارير عن بُعد مع شركات السعودية والخليج؟',
        a: 'نعمل عن بُعد وفق جدول واضح يبدأ بجلسة تشخيص، ثم ربط آمن لملفات البيانات أو التصدير، وتسليم التقارير الدورية وتدريب الفريق المحاسبي عبر اجتماعات أونلاين باللغتين العربية والإنجليزية.',
      },
      {
        q: 'كيف تضمن مجموعة ميسورا سرية البيانات المالية للشركة؟',
        a: 'نلتزم باتفاقية عدم إفصاح (NDA) وسرية مهنية كاملة؛ جميع الملفات ولوحات التقارير تُدار حصرياً لصالح إدارة الشركة وبإشراف مباشر من المدير المالي رمضان عبدالعزيز.',
      },
      {
        q: 'كم تستغرق مدة بناء لوحة Power BI أو نظام الأتمتة المحاسبي؟',
        a: 'تتراوح غالباً بين أسبوع و3 أسابيع حسب عدد الفروع وحجم البيانات والأنظمة المطلوب ربطها، ويتم تحديد الجدول الزمني الدقيق في عرض نطاق العمل قبل البدء.',
      },
      {
        q: 'هل تشمل خدماتكم هيكلة الحسابات والمراجعة والتوافق مع متطلبات الزكاة والضريبة؟',
        a: 'نعم، نساعد في بناء وتطوير شجرة الحسابات ومراكز التكلفة، ومراجعة الإقفالات الشهرية والسنوية، وضبط التقارير بما يدعم الامتثال لمتطلبات الزكاة والضريبة (ZATCA / الضرائب المصرية).',
      },
    ],
    crossBridgeTitle: 'هل تنظم شركتك رحلات عمرة للوفود والإدارة؟',
    crossBridgeDesc: 'بصفتنا مجموعة متكاملة، يدير قطاع السياحة والحج والعمرة في ميسورا برامج عمرة الشركات وكبار الشخصيات بنفس معايير الانضباط والفخامة.',
    crossBridgeCta: 'انتقل لقطاع الحج والعمرة VIP',
  },
  hajjBanner: {
    breadcrumbHome: 'مجموعة ميسورا',
    breadcrumbCurrent: 'قطاع السياحة والحج والعمرة VIP',
    backToGroup: 'العودة لبوابة المجموعة',
    switchToFinance: 'الاستشارات المحاسبية والمالية',
  },
};

const englishCopy: GroupCopy = {
  nav: {
    home: 'Home',
    finance: 'Accounting & Finance',
    hajj: 'Hajj & Umrah',
    activities: 'Group Divisions',
    workSamples: 'Case Studies',
    about: 'About Us',
    contact: 'Contact',
    requestQuote: 'Request Consultation',
    comingSoon: 'Soon',
    realEstate: 'Real Estate Development',
    academic: 'Academic Services',
    operational: 'Operational Services',
  },
  hero: {
    eyebrow: 'MAYSORA GROUP',
    headline: 'Seeing Further ... Building for the Future',
    brandEn: 'FROM BORG EL ARAB, EGYPT TO BROADER HORIZONS',
    subtitle: 'Integrated accounting advisory, financial reporting, and business automation empowering growing companies with clarity and trust.',
    originLine: 'Borg El Arab, Alexandria • Saudi Arabia & Global Remote Services',
    ctaConsult: 'Request Consultation',
    ctaSamples: 'View Our Work',
    primaryBadge: 'Core Practice',
    financeTitle: 'Accounting, Finance & Business Solutions',
    financeEn: 'Accounting Advisory • Power BI • Automation',
    financeTags: 'Accounting Advisory • Power BI Dashboards • Systems Automation • Feasibility',
    financeCta: 'Explore Finance & Accounting',
    hajjTitle: 'Travel, Hajj & Umrah VIP',
    hajjEn: 'Luxury Pilgrimage & Concierge',
    hajjTags: 'VIP Pilgrimage • Al-Haram Suites • Bespoke Travel Programs',
    hajjCta: 'Explore Hajj & Umrah',
    otherActivitiesTitle: 'Other Group Horizons',
    comingSoonLabel: 'Coming Soon',
    upcomingItems: [
      {
        id: 'real-estate',
        title: 'Real Estate Development & Marketing',
        en: 'Investment & Property Advisory',
        desc: 'Strategic real estate development and investment marketing solutions.',
        image: '/images/sector_realestate.jpg',
      },
      {
        id: 'academic',
        title: 'Academic & Knowledge Services',
        en: 'Training & Professional Enablement',
        desc: 'Executive training programs and specialized knowledge consulting.',
        image: '/images/sector_academic.jpg',
      },
      {
        id: 'operational',
        title: 'Operational Services',
        en: 'Industrial & Business Operations',
        desc: 'Operational efficiency and industrial management support services.',
        image: '/images/sector_operational.jpg',
      },
    ],
    trustBar: [
      { value: '25+ Years', label: 'Financial & Accounting Leadership', icon: 'experience' },
      { value: 'Global Reach', label: 'Serving Clients in KSA, Egypt & Worldwide', icon: 'global' },
      { value: 'Full NDA', label: 'Strict Financial Data Confidentiality', icon: 'privacy' },
      { value: 'Digital Systems', label: 'Power BI, Power Query & ERP Automation', icon: 'digital' },
      { value: 'Dedicated Support', label: 'Guidance at Every Milestone', icon: 'support' },
    ],
  },
  about: {
    sectionTag: 'Leadership & Governance',
    founderBadge: 'FOUNDER & FINANCIAL MANAGER',
    founderName: 'Ramadan Abdelaziz',
    founderTitle: 'Founder & Financial Manager • 25+ Years in Saudi Arabia & Egypt',
    founderBio:
      'Over 25 years of hands-on financial management, accounting governance, and analytical leadership across Saudi Arabia and Egypt. Personally reviews every engagement’s diagnostic and final deliverables to ensure accurate, actionable clarity.',
    toolsLabel: 'Supported Platforms & Stack:',
    tools: ['Power BI', 'Excel', 'Power Query', 'VBA', 'QuickBooks', 'Foodics', 'Delta', 'FoxPro'],
    linkedInLabel: 'Schedule Executive Financial Call',
    execTeamTitle: 'Hospitality & VIP Operations Leadership',
    execTeamSubtitle: 'Dedicated specialists managing Hajj, Umrah, and bespoke client concierge 24/7.',
    execTeam: [
      {
        name: 'Eng. Ahmed Ramadan',
        role: 'Executive Director of VIP Concierge & Partnerships',
        phone: '01011860173',
        initials: 'AR',
      },
      {
        name: 'Ms. Soma Shaaban',
        role: 'Pilgrimage Coordination & Client Care Advisor',
        phone: '01017776863',
        initials: 'SS',
      },
    ],
    valuesTitle: 'MAYSORA Group Core Values',
    values: [
      { ar: 'مصداقية', en: 'TRUST', icon: 'trust' },
      { ar: 'رؤية بعيدة المدى', en: 'LONG-TERM VISION', icon: 'vision' },
      { ar: 'حلول مبتكرة', en: 'INNOVATIVE SOLUTIONS', icon: 'innovation' },
      { ar: 'شراكات تصنع الأثر', en: 'SUSTAINABLE PARTNERSHIPS', icon: 'partners' },
      { ar: 'قيمة للمجتمع', en: 'VALUE TO SOCIETY', icon: 'society' },
    ],
  },
  financePage: {
    breadcrumbHome: 'MAYSORA Group',
    breadcrumbCurrent: 'Accounting & Financial Advisory',
    badge: 'Core Group Division • Remote & On-Site Corporate Advisory',
    title: 'Smart Accounting & Financial Solutions',
    titleHighlight: 'For Clearer Decisions',
    subtitle:
      'We transform raw accounting and POS data into disciplined financial statements, executive Power BI dashboards, and automated systems backed by 25+ years of financial leadership in KSA and Egypt.',
    ctaConsult: 'Book Financial Diagnostic',
    ctaSamples: 'View Work Samples',
    pillarsTag: 'Core Financial & Accounting Pillars',
    pillarsTitle: 'End-to-End Financial Clarity for Your Business',
    pillarsSubtitle: 'Four structured pillars spanning accounting governance, BI reporting, automation, and feasibility.',
    pillars: [
      {
        id: 'accounting',
        title: 'Accounting Advisory & Financial Control',
        en: 'Chart of Accounts • Closing • ZATCA Compliance',
        desc: 'Structuring accounts, internal financial controls, bank reconciliations, and periodic financial statements aligned with regulatory standards.',
        bullets: [
          'Custom Chart of Accounts & multi-branch cost centers',
          'Monthly & annual closing review (P&L, Balance Sheet, Cash Flow)',
          'Inventory, payables & receivables aging governance',
          'Alignment with ZATCA and regional tax/zakat reporting requirements',
        ],
        icon: 'accounting',
      },
      {
        id: 'powerbi',
        title: 'Financial Reporting & Power BI',
        en: 'Executive Dashboards & KPI Tracking',
        desc: 'Interactive real-time dashboards unifying sales, collections, receivables aging, and net profitability.',
        bullets: [
          'Multi-branch sales & margin performance monitoring',
          'COGS, expense breakdown & net profit analytics',
          'Receivables aging alerts & cash conversion visibility',
          'Bilingual Arabic & English executive reporting',
        ],
        icon: 'powerbi',
      },
      {
        id: 'automation',
        title: 'Finance Systems Automation',
        en: 'Excel • Power Query • VBA • ERP Connectors',
        desc: 'Automated accounting workflows connecting POS and ERP systems to clean Arabic/English input interfaces.',
        bullets: [
          'Automated connectors for QuickBooks, Foodics, Delta & FoxPro',
          'Error-proof templates for vouchers, petty cash & payroll',
          'One-click multi-branch consolidation without manual copy-paste',
          'Full team training & operational documentation',
        ],
        icon: 'automation',
      },
      {
        id: 'feasibility',
        title: 'Feasibility & Financial Planning',
        en: 'Break-Even • Cash Flow • Scenarios',
        desc: 'Dynamic financial models for capex, break-even analysis, liquidity, and investment scenarios before committing capital.',
        bullets: [
          '3-to-5 year cash flow & working capital projections',
          'Break-even, payback period & IRR modeling',
          'Conservative, base & optimistic sensitivity scenarios',
          'Operating budgets vs. actual variance tracking',
        ],
        icon: 'feasibility',
      },
    ],
    samplesTag: 'Portfolio & Case Previews',
    samplesTitle: 'See How We Turn Numbers Into Clear Decision Boards',
    samplesSubtitle: 'Sample outputs built for distribution, F&B, retail, and service enterprises.',
    samples: [
      {
        id: 'pbi-exec',
        tabLabel: 'Executive Power BI',
        title: 'Executive P&L, Sales & Receivables Dashboard',
        sector: 'Distribution & Trading • KSA & Egypt',
        summary: 'Live ERP/POS integration tracking net margins, collections, and overdue accounts in real time.',
        metrics: [
          { label: 'Net Margin Improvement', value: '+18.4%', delta: 'Via cost-center control' },
          { label: '60+ Day Collection Rate', value: '91%', delta: 'Lower overdue exposure' },
          { label: 'Monthly Close Time', value: '5 Mins', delta: 'Down from 6 workdays' },
        ],
        deliverables: ['Star-Schema Data Model', 'Branch Profitability View', 'Automated Aging Report'],
        chartTitle: 'Revenue vs. Operating Margin Trend (K)',
        chartBars: [
          { label: 'Jan', primary: 72, secondary: 48 },
          { label: 'Feb', primary: 78, secondary: 54 },
          { label: 'Mar', primary: 86, secondary: 62 },
          { label: 'Apr', primary: 81, secondary: 59 },
          { label: 'May', primary: 94, secondary: 71 },
          { label: 'Jun', primary: 100, secondary: 79 },
        ],
      },
      {
        id: 'erp-auto',
        tabLabel: 'Power Query & Foodics Sync',
        title: 'Multi-Branch Reconciliation & POS Automation',
        sector: 'F&B & Retail Chains (Foodics / QuickBooks)',
        summary: 'Automated daily POS-to-bank reconciliation and inventory cost tracking via Power Query.',
        metrics: [
          { label: 'Bank & Cash Match Accuracy', value: '99.8%', delta: 'Instant variance alerts' },
          { label: 'Manual Work Saved', value: '45 Hrs/Mo', delta: 'Across finance staff' },
          { label: 'Consolidated Branches', value: '12 Sites', delta: 'Single unified workbook' },
        ],
        deliverables: ['Bilingual Expense Input UI', 'Foodics Power Query Pipeline', 'Food Cost & Waste Tracker'],
        chartTitle: 'Reconciliation Efficiency & Time Savings (%)',
        chartBars: [
          { label: 'M1', primary: 55, secondary: 35 },
          { label: 'M2', primary: 68, secondary: 46 },
          { label: 'M3', primary: 82, secondary: 61 },
          { label: 'M4', primary: 90, secondary: 74 },
          { label: 'M5', primary: 96, secondary: 84 },
          { label: 'M6', primary: 99, secondary: 92 },
        ],
      },
      {
        id: 'feas-model',
        tabLabel: 'Feasibility & Cash Flow',
        title: '3-Year Expansion Feasibility & Break-Even Model',
        sector: 'Industrial & Commercial Ventures',
        summary: 'Dynamic sensitivity model calculating working capital needs, payback period, and investor IRR.',
        metrics: [
          { label: 'Projected Break-Even', value: 'Month 11', delta: 'Conservative scenario' },
          { label: 'Projected IRR', value: '28.5%', delta: 'Net of operating costs' },
          { label: 'Stress Scenarios', value: '3 Cases', delta: 'Conservative / Base / Upside' },
        ],
        deliverables: ['CAPEX & OPEX Schedule', '36-Month Cash Flow Statement', 'Investor Executive Summary'],
        chartTitle: 'Cumulative Cash Flow Growth (6 Quarters)',
        chartBars: [
          { label: 'Q1', primary: 24, secondary: 18 },
          { label: 'Q2', primary: 42, secondary: 32 },
          { label: 'Q3', primary: 61, secondary: 48 },
          { label: 'Q4', primary: 76, secondary: 63 },
          { label: 'Q5', primary: 88, secondary: 75 },
          { label: 'Q6', primary: 100, secondary: 86 },
        ],
      },
    ],
    processTag: 'Engagement Workflow',
    processTitle: 'How We Work With Your Company',
    processSteps: [
      { step: '01', title: 'Free Diagnostic Call', desc: 'We assess your accounting structure, ERP/POS tools, and reporting bottlenecks.' },
      { step: '02', title: 'Clear Scope & Proposal', desc: 'Defined deliverables, timeline, and remote/on-site plan under full confidentiality.' },
      { step: '03', title: 'Build & Automate', desc: 'Structuring accounts, Power BI dashboards, or Excel/VBA pipelines using your real data.' },
      { step: '04', title: 'Executive Review & Handover', desc: 'Final review by Financial Manager Ramadan Abdelaziz, plus team training and ongoing support.' },
    ],
    intlTag: 'FOR INTERNATIONAL CLIENTS',
    intlTitle: 'Financial clarity for growing companies, wherever you are.',
    intlDesc: '25+ years of financial management experience in Saudi Arabia and Egypt. Remote engagements in English or Arabic with full confidentiality.',
    intlCta: 'Request Corporate Consultation',
    sectorsTag: 'Industries We Serve',
    sectorsTitle: 'Accounting & Financial Solutions Tailored to Your Sector',
    sectorsSubtitle: 'Proven cross-border experience in Saudi Arabia and Egypt across commercial, F&B, and industrial operations.',
    sectors: [
      {
        id: 'fb',
        title: 'F&B, Restaurants & Cafes',
        tools: 'Foodics · Power BI · Food Cost',
        desc: 'Food cost & waste control, automated POS-to-bank reconciliations, and branch-level margin tracking.',
      },
      {
        id: 'retail',
        title: 'Trading, Distribution & Retail',
        tools: 'QuickBooks · Delta · Power Query',
        desc: 'Receivables aging & collections, inventory turnover monitoring, and sales rep performance analytics.',
      },
      {
        id: 'contracting',
        title: 'Contracting & Real Estate',
        tools: 'Cost Centers · Cash Flow · Feasibility',
        desc: 'Project-by-project cost center accounting, progress billing tracking, and cash-flow planning.',
      },
      {
        id: 'industrial',
        title: 'Manufacturing & Logistics',
        tools: 'Excel VBA · Break-Even · Budgeting',
        desc: 'Production cost analytics, break-even modeling, automated reporting, and budget variance control.',
      },
    ],
    faqTag: 'Corporate Advisory FAQ',
    faqTitle: 'Frequently Asked Questions — Accounting & Finance',
    faqSubtitle: 'Key answers for founders, CFOs, and finance teams before starting an engagement.',
    faqs: [
      {
        q: 'Do we need to replace our existing accounting or POS software?',
        a: 'No. We integrate directly with your current tools—such as QuickBooks, Foodics, Delta, FoxPro, or Excel—building Power BI dashboards and automated workflows without disrupting daily operations.',
      },
      {
        q: 'How do remote engagements work for companies in Saudi Arabia or abroad?',
        a: 'We follow a structured remote workflow: free diagnostic call, secure data/export mapping, interactive dashboard or system delivery, and bilingual (Arabic/English) team training.',
      },
      {
        q: 'How do you protect our company’s financial data confidentiality?',
        a: 'Every engagement is governed by strict NDA and confidentiality standards, with isolated reporting models supervised directly by Financial Manager Ramadan Abdelaziz.',
      },
      {
        q: 'What is the typical delivery timeline for a Power BI or automation project?',
        a: 'Most engagements are delivered within 1 to 3 weeks depending on branch count and data complexity, with clear milestones agreed upfront.',
      },
      {
        q: 'Do you cover chart-of-accounts structuring and ZATCA/tax readiness?',
        a: 'Yes. We structure charts of accounts, cost centers, monthly/annual closing reviews, and reporting packs aligned with ZATCA and regional tax standards.',
      },
    ],
    crossBridgeTitle: 'Planning Corporate Umrah Delegations?',
    crossBridgeDesc: 'Our Travel, Hajj & Umrah division organizes executive and corporate Umrah trips with the same institutional precision.',
    crossBridgeCta: 'Visit Hajj & Umrah Division',
  },
  hajjBanner: {
    breadcrumbHome: 'MAYSORA Group',
    breadcrumbCurrent: 'Travel, Hajj & Umrah VIP',
    backToGroup: 'Back to Group Portal',
    switchToFinance: 'Accounting & Finance',
  },
};

export function getGroupCopy(lang: Language): GroupCopy {
  return lang === 'en' ? englishCopy : arabicBase;
}

