export type Locale = 'en' | 'ar';
export const locales: Locale[] = ['en', 'ar'];
export const serviceSlugs = ['design','social-media','video-production','branding','photography','content-creation','web-development'] as const;
export type ServiceSlug = typeof serviceSlugs[number];
export const copy = {
  en: {
    nav: {home:'Home',services:'Services',work:'Our Work',about:'About Us',contact:'Contact'},
    cta:'Start a project', explore:'Explore our work', eyebrow:'Independent creative studio', heroA:'Crafting',heroB:'Digital',heroC:'Experiences',heroText:'Ideas made visible. Stories made memorable. Digital experiences made to move people.', scroll:'Scroll to explore',
    servicesKicker:'What we do',servicesTitle:'One creative vision.\nMany ways to make it real.',servicesIntro:'From first impression to lasting connection, we bring ideas to life across every touchpoint.',
    workKicker:'Selected directions',workTitle:'A canvas for what comes next.',workNotice:'Editorial previews — project imagery and confirmed case studies to be added.',selectedWork:'Selected work',allProjects:'All projects',emptyProjects:'No previews in this category yet.',demoLabel:'Editorial preview — not client work',portfolioIntro:'A curated view of this creative discipline. These concept presentations will be replaced with approved company work.',
    aboutKicker:'About ITE Media',aboutTitle:'Creative thinking with a pulse.',aboutText:'ITE Media brings design, content, and production together to shape expressive experiences. We believe the strongest ideas are felt before they are explained.',
    contactKicker:'Have something in mind?',contactTitle:'Let’s make it impossible to ignore.',contactText:'Tell us what you are imagining. This preview has no message delivery yet.',
    name:'Your name',email:'Email address',message:'Tell us about your project',serviceField:'Service of interest',formDemo:'Demo form — messages are not sent. Contact integration is pending.',formButton:'Send inquiry (coming soon)',
    proposed:'Proposed service scope — subject to ITE Media approval',capabilitiesTitle:'Possible areas of focus',
    allServices:'Explore all services',allWork:'View all work',readMore:'Explore',back:'Back',theme:'Toggle color theme',menu:'Open menu',close:'Close menu',lang:'العربية',
    serviceIntro:'A considered creative practice, built around the story you need to tell.',workIntro:'A space for future case studies. The compositions below demonstrate how real projects can be presented once approved assets and details are available.',aboutIntro:'A multidisciplinary studio at the intersection of image, story, and experience.',
    footerLine:'Make an impression. Leave a feeling.',notFound:'This page has wandered off.',goHome:'Return home',
    services:[
      {slug:'design',title:'Design',desc:'Digital and visual systems shaped for clarity, emotion, and impact.'},
      {slug:'social-media',title:'Social Media',desc:'Campaign thinking and expressive content for the conversations that matter.'},
      {slug:'video-production',title:'Video Production',desc:'Moving images that make ideas impossible to overlook.'},
      {slug:'branding',title:'Branding',desc:'Distinctive identities with a point of view and room to grow.'},
      {slug:'photography',title:'Photography',desc:'Art direction and imagery that captures a feeling, not just a frame.'},
      {slug:'content-creation',title:'Content Creation',desc:'Thoughtful stories built to connect across formats and channels.'},
      {slug:'web-development',title:'Web Development',desc:'Modern websites and digital experiences shaped around design, usability, and performance.'}
    ],
    webCapabilities:['Custom Website Development','Corporate and Business Websites','Responsive Web Design','Landing Page Development','Content Management System Integration','Website Performance Optimization','Website Maintenance and Technical Support','SEO-Friendly Development']
  },
  ar: {
    nav:{home:'الرئيسية',services:'خدماتنا',work:'أعمالنا',about:'من نحن',contact:'تواصل معنا'},
    cta:'لنبدأ مشروعاً',explore:'اكتشف أعمالنا',eyebrow:'استوديو إبداعي مستقل',heroA:'نصنع',heroB:'تجارب',heroC:'رقمية',heroText:'أفكار تصبح مرئية. قصص تبقى في الذاكرة. وتجارب رقمية تحرّك الناس.',scroll:'مرّر للاستكشاف',
    servicesKicker:'ما نقدمه',servicesTitle:'رؤية إبداعية واحدة.\nوطرق كثيرة لتحقيقها.',servicesIntro:'من الانطباع الأول إلى العلاقة المستمرة، نحوّل الأفكار إلى تجارب حية في كل نقطة تواصل.',
    workKicker:'اتجاهات مختارة',workTitle:'مساحة لما يأتي بعد ذلك.',workNotice:'نماذج تحريرية مؤقتة — ستضاف صور المشاريع ودراسات الحالة المعتمدة لاحقاً.',selectedWork:'أعمال مختارة',allProjects:'كل المشاريع',emptyProjects:'لا توجد نماذج في هذا التصنيف حالياً.',demoLabel:'نموذج تحريري — ليس عملاً لعميل',portfolioIntro:'عرض مختار لهذا المجال الإبداعي. ستُستبدل هذه النماذج بأعمال الشركة المعتمدة.',
    aboutKicker:'عن ITE Media',aboutTitle:'تفكير إبداعي ينبض بالحياة.',aboutText:'تجمع ITE Media التصميم والمحتوى والإنتاج لصناعة تجارب تعبّر عن الأفكار. نؤمن بأن أقوى الأفكار تُحس قبل أن تُشرح.',
    contactKicker:'لديك فكرة؟',contactTitle:'لنجعلها تجربة لا تُنسى.',contactText:'شاركنا ما تتخيله. إرسال الرسائل غير متاح في هذه النسخة التجريبية.',
    name:'اسمك',email:'البريد الإلكتروني',message:'حدثنا عن مشروعك',serviceField:'الخدمة المطلوبة',formDemo:'نموذج تجريبي — لا تُرسل الرسائل حالياً. ربط التواصل قيد الإعداد.',formButton:'إرسال الاستفسار (قريباً)',
    proposed:'نطاق خدمة مقترح — يخضع لاعتماد ITE Media',capabilitiesTitle:'مجالات العمل المقترحة',
    allServices:'اكتشف كل الخدمات',allWork:'عرض كل الأعمال',readMore:'اكتشف',back:'عودة',theme:'تغيير السمة',menu:'فتح القائمة',close:'إغلاق القائمة',lang:'English',
    serviceIntro:'ممارسة إبداعية مدروسة تنطلق من القصة التي تريد أن ترويها.',workIntro:'مساحة لدراسات الحالة القادمة. تعرض التكوينات التالية طريقة تقديم المشاريع الحقيقية عند توفر الصور والتفاصيل المعتمدة.',aboutIntro:'استوديو متعدد التخصصات يجمع الصورة والحكاية والتجربة.',
    footerLine:'اصنع انطباعاً. واترك أثراً.',notFound:'هذه الصفحة غير موجودة.',goHome:'العودة للرئيسية',
    services:[
      {slug:'design',title:'التصميم',desc:'أنظمة بصرية ورقمية تجمع الوضوح والإحساس والأثر.'},
      {slug:'social-media',title:'وسائل التواصل',desc:'أفكار حملات ومحتوى تعبيري للمحادثات المهمة.'},
      {slug:'video-production',title:'إنتاج الفيديو',desc:'صور متحركة تجعل الأفكار عصية على التجاهل.'},
      {slug:'branding',title:'بناء الهوية',desc:'هويات مميزة لها رؤية ومساحة للنمو.'},
      {slug:'photography',title:'التصوير',desc:'إخراج فني وصور تلتقط الإحساس، لا المشهد فقط.'},
      {slug:'content-creation',title:'صناعة المحتوى',desc:'قصص مدروسة تصل إلى الناس عبر قنوات وأشكال مختلفة.'},
      {slug:'web-development',title:'تطوير المواقع الإلكترونية',desc:'مواقع وتجارب رقمية حديثة تجمع التصميم وسهولة الاستخدام والأداء.'}
    ],
    webCapabilities:['تطوير مواقع إلكترونية مخصصة','مواقع الشركات والأعمال','تصميم ويب متجاوب','تطوير صفحات الهبوط','دمج أنظمة إدارة المحتوى','تحسين أداء المواقع','صيانة المواقع والدعم التقني','تطوير ملائم لمحركات البحث']
  }
} as const;
export function isLocale(value:string):value is Locale{return value==='en'||value==='ar'}
