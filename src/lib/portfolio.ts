export type Language = 'en' | 'ar';
export type Localized = { en: string; ar: string };
const l = (en: string, ar: string): Localized => ({ en, ar });

export const profile = {
  name: l('Ahmed Al Ahdal', 'أحمد الأهدل'),
  role: l('Senior Software Engineer', 'مهندس برمجيات أول'),
  intro: l(
    'I build Odoo systems and Python applications that connect bookings, inventory, payments and reporting.',
    'أطوّر أنظمة Odoo وتطبيقات Python تجمع الحجوزات والمخزون والمدفوعات والتقارير في نظام واحد.'
  ),
  email: 'ahmed.alahdal21@gmail.com',
  phone: '+967782127267',
  whatsapp: 'https://wa.me/967782127267',
  github: 'https://github.com/Al-Ahdal',
  linkedin: 'https://www.linkedin.com/in/ahmed-al-ahdal/',
  scholar: 'https://scholar.google.com/citations?user=S1RNmqMAAAAJ&hl=en',
  researchgate: 'https://www.researchgate.net/profile/Ahmed-Al-Ahdal-3',
};

export const experience = [
  {company:'Smart Mind',role:l('Senior Odoo Full Stack Developer','مطور أول لأنظمة Odoo وتطبيقات الويب'),period:l('Remote','عن بُعد'),location:l('Dubai, UAE','دبي، الإمارات'),description:l('Engineering multi-tenant healthcare and telemedicine platforms, medical integrations, observability and AI-assisted rehabilitation applications.','هندسة منصات الرعاية الصحية متعددة الجهات والطب عن بُعد، والتكاملات الطبية، ومراقبة الأنظمة وتطبيقات التأهيل المدعوم بالذكاء الاصطناعي.'),bullets:[l('Patient data isolation, role- and record-level permissions, OTP/SMS, WebSockets and FCM.','عزل بيانات المرضى، وصلاحيات على مستوى الأدوار والسجلات، والتحقق عبر OTP/SMS، وWebSockets وFCM.'),l('HL7/MLLP messaging, diagnostic workflows, LiveKit session monitoring and Prometheus/Grafana.','تبادل الرسائل الطبية HL7/MLLP، وعمليات التشخيص، ومراقبة جلسات LiveKit باستخدام Prometheus وGrafana.'),l('React/Vite, MediaPipe pose tracking, Three.js and VRM; FastAPI services, OpenAI TTS, Supabase and Cloud Run.','React وVite، وتتبع وضعية الجسم عبر MediaPipe، وThree.js وVRM، وخدمات FastAPI وتحويل النص إلى صوت عبر OpenAI، وSupabase وCloud Run.'),l('CI/CD, controlled promotion through environments and deployment to restricted networks.','التكامل والنشر المستمر، وإدارة انتقال الإصدارات بين البيئات والنشر في الشبكات المقيّدة.')]},
  {company:'Gazal Alkhaleej Trading Co. — Al-Kathiry',role:l('Full-Stack Developer','مطور برمجيات متكامل'),period:l('Project-based','عمل قائم على المشروع'),location:l('Saudi Arabia','السعودية'),description:l('End-to-end web platform and mobile APIs for community administration, with security review, testing and go-live.','تطوير منصة ويب وواجهات ربط لتطبيقات الجوال لإدارة المجتمع، من التصميم إلى المراجعة الأمنية والاختبار والإطلاق.'),bullets:[l('Role- and record-level access with geographic and hierarchical scoping.','صلاحيات على مستوى الأدوار والسجلات مع تحديد النطاق الجغرافي والهرمي.'),l('Configurable change requests, multi-tier approvals, revisions and audit trail.','طلبات تغيير قابلة للتخصيص وموافقات متعددة المستويات ودورات مراجعة وسجل تدقيق.'),l('OTP, QR and document verification with operational dashboards.','التحقق عبر OTP ورموز QR والمستندات، ولوحات متابعة تشغيلية.')]},
  {company:'Dentech',role:l('Full Stack Developer','مطور برمجيات متكامل'),period:l('Contract · 4 months','عقد لمدة أربعة أشهر'),location:l('Saudi Arabia','السعودية'),description:l('Responsive analytics interface and Python Django backend, including REST APIs and payment integration.','واجهة تحليلات متجاوبة وأنظمة خلفية باستخدام Django، مع واجهات REST وربط بوابات الدفع.'),bullets:[l('React, Tailwind CSS, Django REST Framework and PostgreSQL.','React وTailwind CSS وDjango REST Framework وPostgreSQL.'),l('Apple Pay, STC Pay and external REST APIs; Docker environments.','ربط Apple Pay وSTC Pay وواجهات REST الخارجية، وبيئات Docker.')]},
  {company:'Cityart IT Solutions',role:l('Senior Odoo Full Stack Developer','مطور أول لأنظمة Odoo وتطبيقات الويب'),period:l('Apr 2025 – Dec','أبريل 2025 – ديسمبر'),location:l('Saudi Arabia','السعودية'),description:l('Python backend services, Odoo business workflows, APIs and third-party system integrations.','تطوير خدمات Python الخلفية، ومسارات العمل في Odoo، وواجهات الربط مع الأنظمة الخارجية.'),bullets:[l('ERP and payment integrations, ORM data models, schema migrations and query optimization.','تكامل أنظمة ERP والدفع، ونماذج ORM وترحيل قواعد البيانات وتحسين الاستعلامات.'),l('Authentication, authorization, code review and CI workflows.','المصادقة والتحكم في الصلاحيات ومراجعة الكود وإجراءات التكامل المستمر.')]},
  {company:'Smart Mind',role:l('Odoo Developer & Project Manager','مطور Odoo ومدير مشاريع'),period:l('Mar 2022 – May 2025','مارس 2022 – مايو 2025'),location:l('Dubai, UAE','دبي، الإمارات'),description:l('Odoo backend development, reports, integrations and delivery management.','تطوير الأنظمة الخلفية في Odoo والتقارير والتكاملات وإدارة تنفيذ المشاريع.'),bullets:[l('Python ORM, QWeb, wizards, REST APIs and Linux deployments.','Python ORM وQWeb والمعالجات وواجهات REST والنشر على Linux.'),l('Requirements, documentation, risk management, quality and client communication.','إدارة المتطلبات والتوثيق والمخاطر والجودة والتواصل مع العملاء.')]},
];

export const skills = [
  { title: l('Odoo & ERP', 'Odoo وأنظمة ERP'), summary: l('Custom modules, business processes and reports.', 'الوحدات المخصصة، وعمليات الأعمال والتقارير.'), tags: ['Odoo ORM', 'QWeb', 'XML', 'Wizards', 'Access rights'] },
  { title: l('Backend & APIs', 'تطوير الأنظمة الخلفية وواجهات الربط'), summary: l('Python services, integrations and application logic.', 'خدمات Python، وربط الأنظمة والمنطق البرمجي.'), tags: ['Python', 'Django', 'FastAPI', 'REST', 'HL7/MLLP', 'WebSockets', 'LiveKit'] },
  { title: l('Databases & infrastructure', 'قواعد البيانات والبنية التقنية'), summary: l('Database design, releases and Linux environments.', 'تصميم قواعد البيانات والإصدارات وبيئات Linux.'), tags: ['PostgreSQL', 'MySQL', 'Docker', 'Nginx', 'Linux', 'AWS', 'Cloud Run', 'GitHub Actions', 'Prometheus', 'Grafana'] },
  { title: l('Web & data science', 'الويب وعلوم البيانات'), summary: l('Frontend development and applied machine learning.', 'تطوير واجهات الويب والتعلم الآلي التطبيقي.'), tags: ['TypeScript', 'React', 'Vite', 'MediaPipe', 'Three.js', 'VRM', 'TensorFlow', 'PyTorch'] },
];

export type Sector = 'health' | 'service' | 'industry' | 'business';
export const sectors: Record<Sector, Localized> = {
  health: l('Healthcare', 'الرعاية الصحية'), service: l('Services', 'الخدمات'), industry: l('Manufacturing & logistics', 'التصنيع واللوجستيات'), business: l('Business applications', 'تطبيقات الأعمال'),
};
export type Project = { id: string; name: Localized; sector: Sector; type: Localized; description: Localized; url?: string; cover?: string; inDevelopment?: boolean; linkNote?: Localized; };
export const projects: Project[] = [
  { id: 'smart-health', url: 'https://smartmindsys.com/#our-products', linkNote: l('Company products', 'منتجات الشركة'), name: l('Smart Mind', 'سمارت مايند'), sector: 'health', type: l('Digital health', 'الصحة الرقمية'), description: l('Healthcare platforms for remote consultations, home care and virtual clinics.', 'منصات صحية للاستشارات عن بُعد والرعاية المنزلية والعيادات الافتراضية.') },
  { id: 'alkathiry', url: 'https://dev.alkathiry.center/', inDevelopment: true, name: l('Al-Kathiry', 'منصة الكثيري'), sector: 'business', type: l('Community management system', 'إدارة المجتمعات'), description: l('A community management system covering access permissions, approval workflows and electronic verification.', 'نظام لإدارة المجتمع يضم صلاحيات الوصول وإجراءات الموافقات والتحقق الإلكتروني.') },
  { id: 'jospa', name: l('Jo-Spa', 'جو سبا'), sector: 'service', type: l('Salon & wellness management', 'إدارة مراكز التجميل والعناية'), description: l('A booking and administration system for wellness services, connecting customer appointments, staff calendars, packages and day-to-day operations.', 'نظام حجز وإدارة لخدمات العناية والتجميل، يربط مواعيد العملاء بتقويم الموظفين والباقات والعمليات اليومية.'), url: 'https://jospa-sa.com/' },
  { id: 'sami-care', name: l('Sami Care', 'عناية سامي'), sector: 'service', type: l('Service booking', 'حجز الخدمات'), description: l('A customer-facing booking experience for men’s grooming and wellness services, with related management workflows.', 'تجربة حجز للعملاء لخدمات العناية الرجالية والاسترخاء، مع عمليات الإدارة المرتبطة بالخدمات.'), url: 'https://sami-care.sa/' },
  { id: 'dentech', cover: 'caretech.svg', url: 'https://dentech.com.sa/caretech/', linkNote: l('View CareTech', 'استعرض CareTech'), name: l('Dentech', 'دنتك'), sector: 'health', type: l('Clinic management', 'إدارة العيادات'), description: l('CareTech brings appointments, patient records, billing and reports together in one platform.', 'تجمع منصة CareTech المواعيد وملفات المرضى والفوترة والتقارير في نظام واحد.') },
  { id: 'glob-care', name: l('Glob-Care', 'جلوب كير'), sector: 'health', type: l('Home healthcare', 'الرعاية الصحية المنزلية'), description: l('Home healthcare and remote consultations, including nursing and physical therapy services.', 'خدمات الرعاية الصحية المنزلية والاستشارات عن بُعد، بما فيها التمريض والعلاج الطبيعي.'), url: 'https://glob-care.com/home', linkNote: l('Visit Glob-Care', 'موقع جلوب كير') },
  { id: 'eazycare', name: l('EazyCare', 'إيزي كير'), sector: 'health', type: l('Medical bookings', 'حجز الخدمات الطبية'), description: l('A platform for browsing and booking lab tests, medical imaging and health packages.', 'منصة لاستعراض وحجز التحاليل المخبرية وفحوصات الأشعة والباقات الصحية.'), url: 'https://smartmindsys.com/products/eazycare', linkNote: l('Smart Mind page', 'صفحة سمارت مايند') },
  { id: 'reayt', name: l('Reayt', 'رعاية'), sector: 'health', type: l('Medical services platform', 'منصة خدمات طبية'), description: l('A healthcare platform in Yemen that connects patients with clinic and home-care services, including appointments and remote consultations.', 'منصة صحية في اليمن تربط المرضى بخدمات العيادات والرعاية المنزلية، وتشمل المواعيد والاستشارات عن بُعد.') },
  { id: 'fomco', name: l('Fomco', 'فومكو'), sector: 'industry', type: l('Furniture manufacturing ERP', 'ERP لتصنيع الأثاث'), description: l('An ERP project for furniture manufacturing, connecting material inventories with production planning and sales orders.', 'مشروع ERP لتصنيع الأثاث، يربط مخزون المواد بخطط الإنتاج وأوامر البيع.') },
  { id: 'real-estate', name: l('Real Estate & Construction', 'العقارات والإنشاءات'), sector: 'business', type: l('Property & project ERP', 'إدارة العقارات والمشاريع'), description: l('A project for tracking properties, sales and lease contracts, and related construction activities.', 'مشروع لمتابعة العقارات وعقود البيع والإيجار وأنشطة الإنشاء المرتبطة بها.') },
  { id: 'legal', name: l('Legal Case Management', 'إدارة القضايا القانونية'), sector: 'business', type: l('Legal operations', 'عمليات المكاتب القانونية'), description: l('A system for organizing case files, court sessions, powers of attorney and billing for legal practices.', 'نظام لتنظيم ملفات القضايا وجلسات المحاكم والتوكيلات والفوترة للمكاتب القانونية.') },
  { id: 'logistics', name: l('Import & Export', 'الاستيراد والتصدير'), sector: 'industry', type: l('Logistics management', 'إدارة الخدمات اللوجستية'), description: l('A business system covering shipments, customs documentation and warehouse operations for import and export.', 'نظام أعمال يغطي الشحنات ووثائق التخليص الجمركي وعمليات المستودعات للاستيراد والتصدير.') },
  {
    id: 'rnq', name: l('Rawnaq', 'رونق'), sector: 'service',
    type: l('Online store & bookings', 'متجر إلكتروني وحجوزات'),
    description: l('A beauty and wellness store where customers can browse products, choose service packages and book appointments in Riyadh.', 'متجر للعناية والجمال يتيح تصفّح المنتجات واختيار باقات الخدمات وحجز المواعيد في الرياض.'),
    url: 'https://rnq.yaqien.tech/', inDevelopment: true,
  },
  {
    id: 'yqn', name: l('Yaqeen', 'يقين'), sector: 'business',
    type: l('Cloud ERP (SaaS)', 'نظام ERP سحابي باشتراك (SaaS)'),
    description: l('A subscription platform for accounting, sales, purchasing, inventory and point of sale, with a separate workspace for each business.', 'منصة لإدارة المحاسبة والمبيعات والمشتريات والمخزون ونقاط البيع، مع بيئة مستقلة لكل منشأة.'),
    url: 'https://yaqien.tech/yqn', inDevelopment: true,
  },
];

export const education = [
  { title: l('Master’s degree in Machine Learning & Artificial Intelligence', 'ماجستير التعلم الآلي والذكاء الاصطناعي'), period: '2020 – 2022' },
  { title: l('Bachelor’s degree in Computer Science & Engineering', 'بكالوريوس علوم وهندسة الحاسوب'), period: '2016 – 2020' },
];

export const notes = [
  { title: l('Planning an Odoo customization', 'التخطيط لتخصيص Odoo'), text: l('Start with the existing workflow. Identify what standard Odoo can already handle, then keep custom code limited to the gaps. A smaller module is easier to maintain during upgrades.', 'البداية تكون من سير العمل الحالي. نحدد ما يمكن تنفيذه عبر وظائف Odoo القياسية، ثم نحصر التطوير المخصص في الاحتياجات غير المغطاة. كلما كانت الوحدة أصغر، سهلت صيانتها عند الترقية.') },
  { title: l('Reliable integration between systems', 'ربط الأنظمة بشكل موثوق'), text: l('Define the payload and error handling before connecting services. Keep a log of requests, avoid duplicate processing, and test common failure cases as well as successful responses.', 'من المهم تحديد بنية البيانات المتبادلة وآلية التعامل مع الأخطاء قبل الربط. يساعد تسجيل الطلبات ومنع المعالجة المكررة واختبار حالات الفشل والنجاح على رفع موثوقية التكامل.') },
  { title: l('Database migrations', 'ترحيل قواعد البيانات'), text: l('Inventory the fields and records, take a backup, test the migration on a copy, and reconcile important totals before changing the production system.', 'حصر الحقول والسجلات، وأخذ نسخة احتياطية، وتجربة عملية الترحيل على نسخة منفصلة، ومطابقة الإجماليات المهمة قبل تعديل بيئة الإنتاج.') },
];
