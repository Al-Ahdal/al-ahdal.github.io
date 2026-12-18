import { useEffect, useState } from 'react';
import { ArrowDown, ArrowDownToLine, LayoutGrid, Rows3, ArrowUpRight, ArrowRight, BookOpen, BriefcaseBusiness, CalendarDays, Check, ChevronDown, Code2, Copy, Database, Factory, Github, Globe2, GraduationCap, HeartPulse, Layers3, Linkedin, Menu, MessageCircle, Phone, Moon, Server, Sun, X } from 'lucide-react';
import { education, experience, notes, profile, projects, sectors, skills, type Language, type Localized, type Project, type Sector } from '@/lib/portfolio';
import './portfolio.css';
import { Sculpture } from './Artwork';
import './studio.css';
import './motion.css';
import { Bridge, Diagram, Finder, Reel, ResearchArt, Services, Waves } from './Explore';
import './explore.css';

const cvUrl = `${import.meta.env.BASE_URL}cv.pdf`;
const readPreference = (key: string, fallback: string) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
const savePreference = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* private browsing */ } };
const ui = {
  en: { home: 'Home', work: 'Projects', experience: 'Experience', skills: 'Skills', research: 'Education', contact: 'Contact', cv: 'Download CV', viewWork: 'Explore projects', contactMe: 'Get in touch', about: 'About me', focus: 'Technical focus', current: 'Current role', projectsTitle: 'Projects', projectIntro: 'Explore the projects by sector and see what each platform offers.', all: 'All projects', site: 'Visit site', workTitle: 'Work experience', skillsTitle: 'Tools & technologies', notesTitle: 'Technical notes', notesIntro: 'A few practical considerations when building and maintaining ERP systems.', researchTitle: 'Education & selected research', university: 'Lovely Professional University, Punjab, India', paper: 'Indian Sign Language Recognition System for Dynamic Signs', venue: 'IEEE ICRITO · 2022 · Co-authored conference paper', readPaper: 'Paper / DOI', scholar: 'Google Scholar profile', researchgate: 'ResearchGate profile', contactTitle: 'Let’s talk about your project.', contactIntro: 'For Odoo development, Python integrations, or a technical role, send me a message or connect on LinkedIn.', formTitle: 'Prepare an email', name: 'Your name', email: 'Your email', message: 'What would you like to discuss?', send: 'Open email draft', emailNote: 'Your email app will open with the draft. Review it and send it there.', copied: 'Email copied', copy: 'Copy email', copyFailed: 'Could not copy. Please select the address to copy it.', opened: 'Email draft requested. If your email app did not open, use the address above.', skip: 'Skip to content', theme: 'Toggle appearance', language: 'Switch to Arabic', menu: 'Toggle navigation', footer: 'Odoo ERP & Python development', closeTitle: 'Ready to work together?', footerNav: 'Explore', footerReach: 'Reach me', rights: 'All rights reserved.', backTop: 'Back to top', result: 'projects' },
  ar: { home: 'الرئيسية', work: 'المشاريع', experience: 'الخبرة', skills: 'المهارات', research: 'التعليم', contact: 'التواصل', cv: 'تحميل السيرة الذاتية', viewWork: 'استعرض المشاريع', contactMe: 'تواصل معي', about: 'نبذة عني', focus: 'مجالات العمل', current: 'العمل الحالي', projectsTitle: 'معرض المشاريع', projectIntro: 'تصفّح المشاريع حسب القطاع وتعرّف على خدمات كل منصة.', all: 'جميع المشاريع', site: 'زيارة الموقع', workTitle: 'الخبرة المهنية', skillsTitle: 'الأدوات والتقنيات', notesTitle: 'ملاحظات تقنية', notesIntro: 'اعتبارات عملية عند تطوير أنظمة ERP وصيانتها.', researchTitle: 'التعليم والأبحاث المختارة', university: 'جامعة Lovely Professional، البنجاب، الهند', paper: 'نظام التعرف على الإشارات الديناميكية للغة الإشارة الهندية', venue: 'IEEE ICRITO · 2022 · بحث مشترك في مؤتمر علمي', readPaper: 'البحث العلمي / DOI', scholar: 'الملف على Google Scholar', researchgate: 'الملف على ResearchGate', contactTitle: 'لنتحدث عن مشروعك.', contactIntro: 'إذا كان لديك مشروع Odoo، أو تكامل باستخدام Python، أو فرصة عمل تقنية، يمكنك مراسلتي أو التواصل عبر LinkedIn.', formTitle: 'إعداد رسالة بريد إلكتروني', name: 'اسمك', email: 'بريدك الإلكتروني', message: 'ما الموضوع الذي تود مناقشته؟', send: 'فتح مسودة البريد', emailNote: 'سيفتح تطبيق البريد لديك مع المسودة. راجعها ثم أرسلها من هناك.', copied: 'تم نسخ البريد', copy: 'نسخ البريد', copyFailed: 'تعذر النسخ. يمكنك تحديد العنوان ونسخه يدويًا.', opened: 'تم طلب فتح مسودة البريد. إذا لم يفتح التطبيق، استخدم العنوان أعلاه.', skip: 'انتقل إلى المحتوى', theme: 'تبديل المظهر', language: 'Switch to English', menu: 'إظهار قائمة التنقل', footer: 'تطوير Odoo ERP وPython', closeTitle: 'جاهز لنعمل معاً؟', footerNav: 'استكشف', footerReach: 'تواصل', rights: 'جميع الحقوق محفوظة.', backTop: 'العودة للأعلى', result: 'مشاريع' },
};

const focusIcons = [Layers3, Code2, Database, Server];
const companyProducts = [
  ['smart-clinic','Smart Clinic'], ['home-care','Home Care'], ['hospital-care','Hospital Care'],
  ['medical-kit','Medical Kit'], ['eazycare','EazyCare'], ['caregiver','Caregiver'], ['sokoun','Sokoun']
];
const sectorIcons = { health: HeartPulse, service: CalendarDays, industry: Factory, business: BriefcaseBusiness };

function ProjectCard({ project, lang }: { project: Project; lang: Language }) {
  const t = ui[lang];
  const SectorIcon = sectorIcons[project.sector];
  return <article className="project-card" id={project.id} data-id={project.id} tabIndex={-1}>
    {project.url ? (
      <a className="project-preview" href={project.url} target="_blank" rel="noopener noreferrer"
        aria-label={project.name[lang] + ' — ' + (project.linkNote?.[lang] ?? t.site)}>
        <img src={import.meta.env.BASE_URL+'projects/'+(project.cover ?? project.id+'.jpg')}
          alt={project.name[lang]} loading="lazy" decoding="async"/>
        <span className="preview-open" aria-hidden="true"><ArrowUpRight size={20}/></span>
      </a>
    ) : (
      <img className="project-preview" width="1200" height="600" loading="lazy"
        src={`${import.meta.env.BASE_URL}projects/${project.id}.jpg`}
        alt={(lang==='ar'?'واجهة توضيحية مموّهة لنظام ':'Illustrative blurred dashboard for ')+project.name[lang]}/>
    )}
    <div className="project-copy">
    <p className="project-sector"><SectorIcon size={15}/>{sectors[project.sector][lang]}
      {!project.url && <span className="private-media">{lang==='ar'?'تصوّر توضيحي':'Concept preview'}</span>}
    </p>
    <h3>{project.name[lang]}</h3>
    <p className="project-type">{project.type[lang]}</p>
    <p className="project-description">{project.description[lang]}</p>
    {project.url && <div className="project-actions">
      {project.inDevelopment && <span className="development-status">
        {lang === 'ar' ? 'تحت التطوير' : 'Under development'}
      </span>}
      {project.id === 'smart-health' && <details className="product-list">
        <summary>{lang === 'ar' ? 'روابط المنتجات' : 'Product links'} <ChevronDown size={16}/></summary>
        <div className="company-products">{companyProducts.map(([slug,label]) =>
          <a key={slug} href={`https://smartmindsys.com/products/${slug}`} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={14}/></a>
        )}</div>
      </details>}
      <a className="external-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name[lang]} — ${project.linkNote?.[lang] || t.site}`}>{project.linkNote?.[lang] || t.site} <ArrowUpRight size={16}/></a>
    </div>}
    </div>
  </article>;
}

export default function Index() {
  const [lang, setLang] = useState<Language>(() => readPreference('ahdal-language', 'en') === 'ar' ? 'ar' : 'en');
  const [dark, setDark] = useState(() => readPreference('ahdal-theme', 'dark') === 'dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [current, setCurrent] = useState('home');
  const [filter, setFilter] = useState<Sector | 'all'>('all');
  const [feedback, setFeedback] = useState<'copied' | 'copyFailed' | 'opened' | null>(null);
  const t = ui[lang];
  const tr = (value: Localized) => value[lang];
  const isAr = lang === 'ar';
  const nav = [['projects', t.work], ['services', isAr ? 'الخدمات' : 'Services'], ['experience', t.experience], ['skills', t.skills], ['education', t.research], ['contact', t.contact]];
  const displayedProjects = projects.filter(project => filter === 'all' || project.sector === filter);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.title = isAr ? 'أحمد الأهدل | مهندس برمجيات أول' : 'Ahmed Al Ahdal | Senior Software Engineer';
    savePreference('ahdal-language', lang);
  }, [lang, isAr]);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); savePreference('ahdal-theme', dark ? 'dark' : 'light'); }, [dark]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section'));
    const header = document.querySelector<HTMLElement>('.site-header');
    let frame = 0;
    const update = () => {
      frame = 0;
      const limit = window.innerHeight * .3;
      const active = sections.filter(el => el.getBoundingClientRect().top <= limit).pop();
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setCurrent(range - window.scrollY < 3 ? 'contact' : active?.id ?? 'home');
      header?.style.setProperty('--progress', String(Math.min(1,Math.max(0,window.scrollY/Math.max(1,range)))));
    };
    const queue = () => { if(!frame) frame = requestAnimationFrame(update) };
    const resize = new ResizeObserver(queue);
    resize.observe(document.body);
    window.addEventListener('scroll', queue, {passive:true});
    update();
    return () => { cancelAnimationFrame(frame); resize.disconnect(); window.removeEventListener('scroll',queue) };
  },[]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      }
    },{rootMargin:'0px 0px 24px'});
    document.querySelectorAll('.project-card,.skill-card,.experience-item,.workflow,.section-heading,.education-grid,.contact-grid,.technical-notes,.research-card,.showcase,.bridge').forEach(el=>observer.observe(el));
    return ()=>observer.disconnect();
  },[filter,compact]);

  function jump(id:string) {
    setMenuOpen(false);
    if(projects.some(p=>p.id===id))setFilter('all');
    requestAnimationFrame(()=>{
      const target=document.getElementById(id);
      if(!target)return;
      target.scrollIntoView({block:target.matches('article')?'center':'start'});
      target.focus({preventScroll:true});
      target.getAnimations().forEach(a=>a.finish());
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches && target.matches('article')){
        target.animate([{boxShadow:'0 0 0 2px var(--accent)'},{boxShadow:'0 0 0 0px transparent'}],{duration:1900});
      }
    });
  }

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setFeedback('copied'); }
    catch { setFeedback('copyFailed'); }
  }
  function prepareEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = isAr ? `رسالة من ${name}` : `Portfolio enquiry from ${name}`;
    const body = `${t.name}: ${name}\n${t.email}: ${email}\n\n${message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFeedback('opened');
  }

  return <div className="portfolio-site" dir={isAr ? 'rtl' : 'ltr'}>
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="site-header">
      <div className="site-shell header-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)} aria-label={`${tr(profile.name)} — ${t.home}`}><svg className="monogram" viewBox="0 0 42 32" fill="none" aria-hidden="true"><path d="M2 28 14 4h3l12 24h-6l-7.5-16L8 28Z" fill="currentColor"/><path d="M19.5 9 22 4h4l13 24h-6L23.7 10 21 15Z" fill="var(--accent)"/></svg><span className="brand-name">{tr(profile.name)}</span></a>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'} id="site-navigation">
          {nav.map(([id, label]) => <a key={id} aria-current={current===id?"location":undefined} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="mobile-cv" href={cvUrl} download onClick={() => setMenuOpen(false)}>{t.cv} <ArrowDownToLine size={15}/></a>
        </nav>
        <div className="header-actions">
          <Finder nav={nav} lang={lang} go={jump}/>
          <button type="button" className="language-button" aria-label={t.language} onClick={() => {const anchor = Array.from(document.querySelectorAll('main section')).reverse().find(el => el.getBoundingClientRect().top <= 135);
            const offset = anchor?.getBoundingClientRect().top;
            if (anchor && offset !== undefined) requestAnimationFrame(() => window.scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:'instant'}));
            setLang(isAr ? 'en' : 'ar'); setFeedback(null);}}><Globe2 size={16}/><span>{isAr ? 'EN' : 'العربية'}</span></button>
          <button type="button" className="icon-button" aria-label={t.theme} aria-pressed={dark} onClick={() => setDark(v => !v)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button type="button" className="icon-button menu-button" aria-label={t.menu} aria-haspopup="true" aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X size={23}/> : <Menu size={23}/>}</button>
        </div>
      </div>
    </header>
    <main id="main">
      <section id="home" className="hero-section site-shell">
        <div className="hero-main">
          <div className="hero-byline"><Code2 size={20}/>{tr(profile.role)}</div>
          <h1 aria-label={tr(profile.name)}><span>{isAr?'أحمد':'Ahmed'}</span>{' '}<span>{isAr?'الأهدل':'Al Ahdal'}<em>.</em></span></h1>
          <p className="specialty" dir="ltr">Odoo ERP <span>/</span> Python <span>/</span> APIs</p>
          <p className="hero-intro">{tr(profile.intro)}</p>
          <div className="hero-actions"><a className="primary-button" href="#projects">{t.viewWork}<ArrowDown size={18}/></a><a className="secondary-button" href="#contact">{t.contactMe}<ArrowUpRight size={18}/></a></div>
          <div className="hero-socials"><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={19}/>GitHub <ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={19}/>LinkedIn <ArrowUpRight size={14}/></a><a href={cvUrl} download><ArrowDownToLine size={17}/>{t.cv}</a></div>
        </div>
        <Sculpture ar={isAr} dark={dark}/>
      </section>
      <Bridge tone="glow"/>
      <Reel lang={lang} go={jump}/>
      <Bridge tone="wash" label={isAr?'من الاكتشاف إلى الكتالوج':'From discovery to the catalog'}/>
      <section id="projects" className="section-block projects-section">
        <div className="site-shell">
          <div className="sector-rail" aria-hidden="true">
            {(Object.keys(sectors) as Sector[]).map(sector => <span key={sector}>{tr(sectors[sector])}</span>)}
          </div>
          <div className="section-heading work-heading">
            <div><span className="chapter"><bdi dir="ltr">01</bdi>{isAr?'الأعمال':'Portfolio'}</span><h2>{t.projectsTitle}</h2></div>
            <div className="layout-options" role="group" aria-label={isAr?'طريقة العرض':'Project layout'}>
              <button type="button" aria-pressed={!compact} aria-label={isAr?'عرض شبكي':'Grid view'} onClick={()=>setCompact(false)}><LayoutGrid size={18}/></button>
              <button type="button" aria-pressed={compact} aria-label={isAr?'عرض قائمة':'List view'} onClick={()=>setCompact(true)}><Rows3 size={18}/></button>
            </div>
          </div>
          <div className="filter-bar" role="group" aria-label={isAr ? 'تصفية المشاريع' : 'Filter projects'}>
            <button type="button" className={`filter-button ${filter === 'all' ? 'selected' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{t.all} <b>{projects.length}</b></button>
            {(Object.keys(sectors) as Sector[]).map(sector => <button key={sector} type="button" className={`filter-button ${filter === sector ? 'selected' : ''}`} aria-pressed={filter === sector} onClick={() => setFilter(sector)}>{tr(sectors[sector])} <b>{projects.filter(p=>p.sector===sector).length}</b></button>)}
            <span className="sr-only" aria-live="polite">{displayedProjects.length} {t.result}</span>
            {filter !== 'all' && <button className="reset-filter" onClick={()=>setFilter('all')}><X size={15}/>{isAr?'إلغاء التصفية':'Clear filter'}</button>}
          </div>
          <div className={compact?"project-grid compact":"project-grid"} key={filter}>{displayedProjects.map(project => <ProjectCard key={project.id} project={project} lang={lang}/>)}</div>
        </div>
      </section>
      <Bridge tone="process" label={isAr?'كيف تنتقل البيانات بين الأنظمة':'How data moves across systems'}/>
      <section id="services" className="site-shell section-block services-section">
        <div className="section-heading">
          <span className="chapter"><bdi dir="ltr">02</bdi>{isAr?'الخدمات':'Services'}</span><h2>{isAr?'من الطلب إلى التنفيذ':'From request to result'}</h2>
          <p>{isAr?'اختر خدمة وشاهد المحاكاة التلقائية لانتقال البيانات بين الأنظمة.':'Pick a service and watch the automatic simulation move data through each step.'}</p>
        </div>
        <Services lang={lang}/>
      </section>
      <section id="experience" className="section-block site-shell experience-section">
        <div className="section-heading"><span className="chapter"><bdi dir="ltr">03</bdi>{isAr?'المسار المهني':'Career'}</span><h2>{t.workTitle}</h2>
          <a className="career-cv" href={cvUrl} download><ArrowDownToLine size={17}/>{t.cv}</a>
        </div>
        <div className="timeline">{experience.map(exp => <article className="experience-item" key={exp.company+exp.role.en}>
          <div className="experience-meta"><span className="timeline-dot" aria-hidden="true"/><span className="period">{tr(exp.period)}</span><strong>{exp.company}</strong>{exp.location && <small>{tr(exp.location)}</small>}</div>
          <div className="experience-content"><h3>{tr(exp.role)}</h3><p>{tr(exp.description)}</p><ul>{exp.bullets.map(bullet => <li key={bullet.en}>{tr(bullet)}</li>)}</ul></div>
        </article>)}</div>
      </section>
      <section id="skills" className="section-block skills-section"><div className="site-shell">
        <div className="section-heading"><span className="chapter"><bdi dir="ltr">04</bdi>{isAr?'المهارات':'Skills'}</span><h2>{t.skillsTitle}</h2></div>
        <div className="skill-grid">{skills.map((item, index) => {const Icon=focusIcons[index];return <article className="skill-card" key={item.title.en}><Diagram index={index}/><Icon size={23}/><h3>{tr(item.title)}</h3><p>{tr(item.summary)}</p><ul>{item.tags.map(tag => <li key={tag} dir="ltr">{tag}</li>)}</ul></article>;})}</div>
        <div className="technical-notes"><div className="section-heading notes-heading"><h2>{t.notesTitle}</h2><p>{t.notesIntro}</p></div><div className="note-list">{notes.map(note => <details className="note" key={note.title.en}><summary>{tr(note.title)}<ChevronDown size={18}/></summary><p>{tr(note.text)}</p></details>)}</div></div>
      </div></section>
      <section id="education" className="section-block site-shell education-section">
        <div className="section-heading"><span className="chapter"><bdi dir="ltr">05</bdi>{isAr?'التعليم والبحث':'Research'}</span><h2>{t.researchTitle}</h2></div>
        <div className="education-grid"><div className="degrees">{education.map(item => <article className="education-card" key={item.period}><GraduationCap size={24}/><div><span className="period" dir="ltr">{item.period}</span><h3>{tr(item.title)}</h3><p>{t.university}</p></div></article>)}</div><article className="research-card"><ResearchArt/><BookOpen size={24}/><p className="period">{t.venue}</p><h3>{t.paper}</h3><a href="https://doi.org/10.1109/ICRITO56286.2022.9964940" target="_blank" rel="noopener noreferrer">{t.readPaper}<ArrowUpRight size={16}/></a><div className="research-links"><a href={profile.scholar} target="_blank" rel="noopener noreferrer">{t.scholar}<ArrowUpRight size={14}/></a><a href={profile.researchgate} target="_blank" rel="noopener noreferrer">{t.researchgate}<ArrowUpRight size={14}/></a></div></article></div>
      </section>
      <section id="contact" className="section-block contact-section"><Waves/><div className="site-shell contact-grid">
        <div><span className="chapter"><bdi dir="ltr">06</bdi>{isAr?'التواصل':'Contact'}</span><h2>{t.contactTitle}</h2><p className="contact-intro">{t.contactIntro}</p><div className="email-line"><a dir="ltr" href={`mailto:${profile.email}`}>{profile.email}</a><button type="button" className="copy-button" onClick={copyEmail} aria-label={t.copy} title={t.copy}>{feedback === 'copied' ? <Check size={18}/> : <Copy size={18}/>}</button></div><div className="contact-direct"><a href={`tel:${profile.phone}`}><Phone size={18}/><bdi>{profile.phone}</bdi></a><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/>{isAr?"واتساب":"WhatsApp"}<ArrowUpRight size={16}/></a></div><div className="contact-socials"><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={19}/>LinkedIn<ArrowUpRight size={15}/></a><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={19}/>GitHub<ArrowUpRight size={15}/></a></div>{feedback && <p className="feedback" role="status">{t[feedback]}</p>}</div>
        <form className="contact-form" onSubmit={prepareEmail}><h3>{t.formTitle}</h3><label htmlFor="contact-name">{t.name}</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100}/><label htmlFor="contact-email">{t.email}</label><input id="contact-email" name="email" type="email" autoComplete="email" dir="ltr" required maxLength={160}/><label htmlFor="contact-message">{t.message}</label><textarea id="contact-message" name="message" rows={4} required maxLength={1500}/><button type="submit" className="primary-button">{t.send}<ArrowUpRight size={18}/></button><p className="form-note">{t.emailNote}</p></form>
      </div></section>
    </main>
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden="true"/>
      <div className="site-shell footer-cta">
        <h2>{t.closeTitle}</h2>
        <a className="footer-cta-btn" href="#contact">{t.contactMe}<ArrowUpRight size={18}/></a>
      </div>
      <div className="site-shell footer-grid">
        <div className="footer-brand">
          <a className="footer-logo" href="#home" aria-label={tr(profile.name)}>
            <svg className="monogram" viewBox="0 0 42 32" fill="none" aria-hidden="true"><path d="M2 28 14 4h3l12 24h-6l-7.5-16L8 28Z" fill="currentColor"/><path d="M19.5 9 22 4h4l13 24h-6L23.7 10 21 15Z" fill="var(--accent)"/></svg>
            <strong>{tr(profile.name)}</strong>
          </a>
          <p>{t.footer}</p>
          <div className="footer-socials">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={isAr?'واتساب':'WhatsApp'}><MessageCircle size={18}/></a>
          </div>
        </div>
        <nav className="footer-nav" aria-label={isAr?'روابط سريعة':'Quick links'}>
          <h3>{t.footerNav}</h3>
          <ul>{[['home', t.home], ...nav].map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </nav>
        <div className="footer-reach">
          <h3>{t.footerReach}</h3>
          <a dir="ltr" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a dir="ltr" href={`tel:${profile.phone}`}><Phone size={15}/><bdi>{profile.phone}</bdi></a>
          <a href={cvUrl} download><ArrowDownToLine size={15}/>{t.cv}</a>
        </div>
      </div>
      <div className="footer-bar">
        <div className="site-shell">
          <span>© {new Date().getFullYear()} {tr(profile.name)} · {t.rights}</span>
          <a className="footer-top" href="#home">{t.backTop}<ArrowRight size={16}/></a>
        </div>
      </div>
    </footer>
  </div>;
}
