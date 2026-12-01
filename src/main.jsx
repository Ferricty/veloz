import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { LazyMotion, domAnimation, m, AnimatePresence, MotionConfig, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion, useInView } from 'framer-motion';
import { ArrowUpRight, Smartphone, Wrench, MessageCircle, Menu, X, Check, BatteryCharging, MonitorSmartphone, Cable } from 'lucide-react';
import { business, whatsappLink } from './config';
import { I18nProvider, useI18n, languages } from './i18n';
import './styles.css';

const ease = [0.22, 1, 0.36, 1];
const asset = name => `${import.meta.env.BASE_URL}assets/${name}`;
const reveal = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.45, ease },
};
const navHrefs = ['#productos', '#reparaciones', '#contacto'];

function Logo({ original = false }) {
  const { t } = useI18n();
  return (
    <a className={original ? 'logo logo-original' : 'logo'} href="#inicio" aria-label={t.logoHome}>
      {original
        ? <img src={asset('veloz-logo-dark.webp')} alt="Veloz" width="240" height="156"/>
        : <img src={asset('veloz-logo-nav.webp')} alt="Veloz" width="640" height="103"/>}
    </a>
  );
}

function WhatsApp({ children, message, label, className = '', ...props }) {
  const { t } = useI18n();
  message = message ?? t.waDefault;
  return (
    <a className={className} href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" aria-label={label ? `${label}. ${t.newTab}` : undefined} {...props}>
      {children}<ArrowUpRight size={19} aria-hidden="true"/>
    </a>
  );
}

function RepairForm() {
  const { t } = useI18n();
  const [model, setModel] = useState('');
  const [service, setService] = useState(0);
  const message = t.repairMsg(model.trim() || t.toConfirm, t.problems[service]);
  return (
    <div className="repair-form" role="group" aria-labelledby="repair-title">
      <div className="form-fields">
        <label htmlFor="repair-model">{t.formPhone} <span>{t.optional}</span></label>
        <input id="repair-model" value={model} onChange={event => setModel(event.target.value)} placeholder={t.formPlaceholder} maxLength={100} autoComplete="off" autoCapitalize="words" enterKeyHint="done" aria-describedby="repair-help"/>
        <label htmlFor="repair-service">{t.formProblem}</label>
        <select id="repair-service" value={service} onChange={event => setService(Number(event.target.value))}>
          {t.problems.map((option, i) => <option key={i} value={i}>{option}</option>)}
        </select>
      </div>
      <WhatsApp className="button" message={message} label={t.formButton}>{t.formButton}</WhatsApp>
      <p className="form-note" id="repair-help"><Check size={15} aria-hidden="true"/> {t.formNote}</p>
    </div>
  );
}

function LangSwitch() {
  const { t, lang, setLang } = useI18n();
  return (
    <div className="lang-switch" role="group" aria-label={t.langLabel}>
      {languages.map(code => (
        <button key={code} type="button" lang={code} aria-label={t.langNames[code]} aria-pressed={lang === code} onClick={() => setLang(code)}>{code.toUpperCase()}</button>
      ))}
      <span className="sr-only" role="status" aria-live="polite">{t.langStatus}</span>
    </div>
  );
}

function HeroPhone() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const stageRef = useRef(null);
  const inView = useInView(stageRef);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 90, damping: 16, mass: .6 };
  const tiltY = useSpring(useTransform(px, [-.5, .5], [-14, 14]), spring);
  const tiltX = useSpring(useTransform(py, [-.5, .5], [9, -9]), spring);
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 500], [0, 36]);
  const onMove = event => {
    if (reduce || event.pointerType === 'touch') return;
    const box = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - box.left) / box.width - .5);
    py.set((event.clientY - box.top) / box.height - .5);
  };
  const onLeave = () => { px.set(0); py.set(0); };
  return (
    <div className="hero-stage" ref={stageRef} onPointerMove={onMove} onPointerLeave={onLeave}>
      <m.div className="hero-parallax" style={{ y: reduce ? 0 : lift }}>
        <m.div className="hero-tilt" style={{ rotateX: tiltX, rotateY: tiltY }}>
          <m.div
            className="hero-spin"
            initial={reduce ? false : { opacity: 0, rotateY: -100, scale: .8, y: 30 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
            transition={{ duration: 1.5, delay: .15, ease }}
          >
            <m.div
              className="hero-float"
              animate={reduce || !inView ? undefined : { rotateY: [-26, 26, -26], rotateX: [3, -3, 3], rotateZ: [-1, 1, -1], scale: [1, 1.03, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
            >
              <picture>
                <source media="(max-width: 760px)" srcSet={asset('hero-small.webp')}/>
                <img src={asset('hero.webp')} alt={t.heroAlt} width="1536" height="1024" fetchPriority="high"/>
              </picture>
              {!reduce && <span className="hero-sheen" aria-hidden="true"/>}
            </m.div>
          </m.div>
        </m.div>
      </m.div>
    </div>
  );
}

function FloatingCTA() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  const [atContact, setAtContact] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const target = document.querySelector('.footer-contact');
    const observer = target ? new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting)) : null;
    if (target) observer.observe(target);
    return () => { window.removeEventListener('scroll', onScroll); observer?.disconnect(); };
  }, []);
  return (
    <AnimatePresence>
      {show && !atContact && (
        <m.a className="floating-cta" href={whatsappLink(t.waDefault)} target="_blank" rel="noopener noreferrer" aria-label={`${t.cta}. ${t.newTab}`} initial={{ opacity: 0, y: 24, scale: .9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: .9 }} transition={{ duration: .35, ease }}>
          <MessageCircle size={22} aria-hidden="true"/><span>{t.cta}</span>
        </m.a>
      )}
    </AnimatePresence>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <m.div className="scroll-progress" style={{ scaleX }} aria-hidden="true"/>;
}

function App() {
  const { t } = useI18n();
  const [menu, setMenu] = useState(false);
  const menuButton = useRef(null);
  useEffect(() => {
    if (!menu) return;
    const closeWithEscape = event => {
      if (event.key === 'Escape') { setMenu(false); menuButton.current?.focus(); }
    };
    const closeOnDesktop = () => { if (window.innerWidth > 760) setMenu(false); };
    window.addEventListener('keydown', closeWithEscape);
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      window.removeEventListener('keydown', closeWithEscape);
      window.removeEventListener('resize', closeOnDesktop);
    };
  }, [menu]);

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ScrollProgress/>
        <FloatingCTA/>
        <a className="skip-link" href="#contenido">{t.skip}</a>
        <header className="header" id="inicio">
          <div className="container header-inner">
            <Logo/>
            <nav className="desktop-nav" aria-label={t.navMain}>
              {t.nav.map((name, i) => <a key={i} href={navHrefs[i]}>{name}</a>)}
            </nav>
            <span className="header-signature">{t.signature}</span>
            <LangSwitch/>
            <button ref={menuButton} className="menu-toggle" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? t.menuClose : t.menuOpen} onClick={() => setMenu(!menu)}>
              {menu ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}
            </button>
          </div>
          <AnimatePresence>
            {menu && <m.nav id="mobile-nav" className="mobile-nav" aria-label={t.navMobile} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
              {t.nav.map((name, i) => <a key={i} href={navHrefs[i]} onClick={() => setMenu(false)}>{name}<ArrowUpRight size={19} aria-hidden="true"/></a>)}
            </m.nav>}
          </AnimatePresence>
        </header>

        <main id="contenido" tabIndex={-1}>
          <section className="hero container" aria-labelledby="hero-title">
            <div className="hero-copy">
              <m.p {...reveal} className="eyebrow">{t.heroEyebrow}</m.p>
              <m.h1 id="hero-title" aria-label={t.heroTitle} initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .10, delayChildren: .08 } } }}>
                {t.heroLines.map((line, index) => (
                  <span className="hero-line" aria-hidden="true" key={line}>
                    <m.span className={index === 2 ? 'accent-line' : ''} variants={{ hidden: { y: '105%', opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: .72, ease } } }}>{line}</m.span>
                  </span>
                ))}
              </m.h1>
              <m.p {...reveal} className="hero-description">{t.heroDesc1}<br className="desktop-break"/> {t.heroDesc2}</m.p>
              <m.div className="hero-action" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.5,delay:.5,ease}}>
                <WhatsApp className="button" label={t.cta}>{t.cta}</WhatsApp>
              </m.div>
            </div>
            <m.div className="hero-visual" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.65 }}>
              <svg className="hero-energy" viewBox="0 0 600 400" aria-hidden="true">
                <defs><linearGradient id="energy-gradient" x1="1" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#0870f8" stopOpacity="0"/><stop offset="35%" stopColor="#078cff"/><stop offset="75%" stopColor="#72d3ff"/><stop offset="100%" stopColor="#ffffff"/></linearGradient></defs>
                <m.path d="M 548 215 C 700 246, 138 416, 28 341 C -19 310, 65 261, 108 251" stroke="url(#energy-gradient)" strokeWidth="2.4" strokeLinecap="round" fill="none" initial={{pathLength:0,opacity:0}} animate={{pathLength:1,opacity:1}} transition={{duration:1.1,delay:.55,ease}}/>
              </svg>
              <HeroPhone/>
            </m.div>
          </section>

          <section className="products container" id="productos" aria-labelledby="products-title">
            <m.div {...reveal} className="section-intro">
              <p className="eyebrow">{t.prodEyebrow}</p>
              <h2 id="products-title"><span>{t.prodH1}</span><em>{t.prodH2}</em></h2>
            </m.div>
            <div className="product-features">
              <m.article {...reveal} className="product-feature" aria-labelledby="phones-title">
                <m.div className="product-image phones-image" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.8,ease}}>
                  <m.img src={asset('phone.webp')} width="960" height="640" alt={t.phoneAlt} loading="lazy" decoding="async" whileHover={{y:-4}} transition={{duration:.35,ease}}/>
                </m.div>
                <div className="product-copy">
                  <span className="section-number">{t.phoneTag}</span>
                  <h3 id="phones-title">{t.phoneTitle}</h3>
                  <p>{t.phoneText}</p>
                  <WhatsApp className="inline-link" message={t.phoneMsg} label={t.phoneLink}>{t.phoneLink}</WhatsApp>
                </div>
              </m.article>
              <m.article {...reveal} className="product-feature" aria-labelledby="accessories-title">
                <m.div className="product-image accessories-image" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.8,ease}}>
                  <m.img src={asset('accessories.webp')} width="768" height="512" alt={t.accAlt} loading="lazy" decoding="async" whileHover={{y:-4}} transition={{duration:.35,ease}}/>
                </m.div>
                <div className="product-copy">
                  <span className="section-number">{t.accTag}</span>
                  <h3 id="accessories-title">{t.accTitle}</h3>
                  <p>{t.accText}</p>
                  <WhatsApp className="inline-link" message={t.accMsg} label={t.accLink}>{t.accLink}</WhatsApp>
                </div>
              </m.article>
            </div>
            <p className="catalog-note">{t.catalogNote}</p>
          </section>

          <section className="repair-section" id="reparaciones" aria-labelledby="repair-title">
            <div className="container repair-layout">
              <m.div {...reveal} className="repair-copy">
                <p className="eyebrow">{t.repEyebrow}</p>
                <h2 id="repair-title">{t.repH1}<br/><em>{t.repH2}</em></h2>
                <p className="section-description">{t.repDesc}</p>
                <ul className="repair-services" aria-label={t.repServicesAria}>
                  {[MonitorSmartphone, BatteryCharging, Cable, Smartphone].map((Icon, i) => { const name = t.services[i]; return <li key={name}><Icon size={18} aria-hidden="true"/>{name}</li>; })}
                </ul>
                <RepairForm/>
              </m.div>
              <m.div {...reveal} className="repair-visual">
                <m.img src={asset('repair-transparent.webp')} alt={t.repImgAlt} width="960" height="640" loading="lazy" decoding="async" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.8,ease}}/>
                <p><Wrench size={17} aria-hidden="true"/> {t.repCaption}</p>
              </m.div>
            </div>
          </section>

          <section className="approach container" aria-label={t.approachAria}>
            {t.approach.map(([title, text], i) => <m.div {...reveal} key={i}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></m.div>)}
          </section>
        </main>

        <footer className="footer container" id="contacto" aria-labelledby="footer-title">
          <div className="footer-main">
            <div><p className="eyebrow">{t.footEyebrow}</p><h2 id="footer-title">{t.footTitle}</h2></div>
            <div className="footer-contact">
              <WhatsApp className="button button-large" label={`${t.ctaPhone} ${business.phoneDisplay}`}><MessageCircle size={22} aria-hidden="true"/><span>{t.ctaPhone} <strong>{business.phoneDisplay}</strong></span></WhatsApp>
              
            </div>
          </div>
          <div className="footer-bottom"><Logo original/><span className="footer-year">© {new Date().getFullYear()}</span></div>
        </footer>
      </LazyMotion>
    </MotionConfig>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><I18nProvider><App/></I18nProvider></React.StrictMode>);
