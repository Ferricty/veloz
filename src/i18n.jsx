import React, { createContext, useContext, useEffect, useState } from 'react';

export const languages = ['es', 'en'];

const dict = {
  es: {
    title: 'Veloz — Tu mundo conectado, más cerca.',
    description: 'Veloz: venta y reparación de celulares, audífonos, cargadores y accesorios. Tu mundo conectado, más cerca.',
    skip: 'Saltar al contenido',
    logoHome: 'Veloz, inicio',
    navMain: 'Navegación principal', navMobile: 'Navegación móvil', menuOpen: 'Abrir menú', menuClose: 'Cerrar menú',
    nav: ['Productos', 'Reparaciones', 'Contacto'],
    signature: 'Tecnología a tu ritmo.',
    langLabel: 'Idioma',
    langNames: { es: 'Español', en: 'English' }, langStatus: 'Idioma: Español',
    newTab: 'se abre en una pestaña nueva',
    cta: 'Escríbenos por WhatsApp',
    ctaPhone: 'Escríbenos al',
    footTagline: 'Tecnología. Servicio. Confianza.',
    waDefault: 'Hola, Veloz. Me gustaría recibir más información.',
    heroEyebrow: 'CELULARES / ACCESORIOS / REPARACIÓN',
    heroTitle: 'Tu mundo conectado, más cerca.',
    heroLines: ['Tu mundo', 'conectado,', 'más cerca.'],
    heroDesc1: 'Estrena, repara y dale más a tu celular.', heroDesc2: 'Tecnología y personas que te entienden.',
    heroAlt: 'Celulares de titanio y azul junto a audífonos inalámbricos',
    prodEyebrow: 'LO QUE BUSCAS', prodH1: 'Para tu día.', prodH2: 'Para tu ritmo.',
    phoneAlt: 'Celular individual de titanio con pantalla azul, visto en perspectiva',
    phoneTag: '01 / CELULARES', phoneTitle: 'Tu próximo equipo.',
    phoneText: 'Para trabajar, crear o estar más cerca. Te ayudamos a elegir según lo que necesitas.',
    phoneLink: 'Consultar celulares',
    phoneMsg: 'Hola, Veloz. Estoy buscando un celular. ¿Qué equipos y precios tienen disponibles?',
    accAlt: 'Audífonos inalámbricos, cargador, cable USB-C y funda',
    accTag: '02 / ACCESORIOS', accTitle: 'Todo para seguir.',
    accText: 'Audífonos, cargadores, cables y protección. Encuentra el complemento compatible con tu celular.',
    accLink: 'Consultar accesorios',
    accMsg: 'Hola, Veloz. Busco accesorios para mi celular. ¿Me ayudan a encontrar los compatibles?',
    catalogNote: 'Imágenes ilustrativas. Modelos, precios y disponibilidad a consultar.',
    repEyebrow: 'SERVICIO TÉCNICO VELOZ', repH1: 'Le queda mucha', repH2: 'vida por delante.',
    repDesc: 'Una pantalla rota no tiene que ser el final. Cuéntanos qué necesita tu equipo y encontramos cómo ayudarte.',
    repServicesAria: 'Servicios de reparación',
    services: ['Pantallas', 'Baterías', 'Puertos de carga', 'Software'],
    formPhone: 'Tu celular', optional: '(opcional)', formPlaceholder: 'Marca y modelo', formProblem: '¿Qué le pasa?',
    problems: ['Pantalla', 'Batería', 'Puerto de carga', 'Software', 'No estoy seguro'],
    formButton: 'Consultar mi reparación', formNote: 'Te orientamos antes de que decidas.',
    toConfirm: 'Por confirmar',
    repairMsg: (model, problem) => `Hola, Veloz. Quisiera consultar una reparación. Equipo: ${model}. Problema: ${problem}. ¿Podrían indicarme cómo proceder?`,
    repImgAlt: 'Vista técnica ilustrativa del interior de un celular', repCaption: 'Nueva vida. Mismo celular.',
    approachAria: 'Nuestra forma de trabajar',
    approach: [['Te escuchamos.', 'Primero, lo que tú necesitas.'], ['Hablamos claro.', 'Opciones y presupuesto, sin rodeos.'], ['Te acompañamos.', 'De la primera duda a la solución.']],
    footEyebrow: 'SIGAMOS CONECTADOS', footTitle: '¿Lo hablamos?', whatsappAria: 'WhatsApp',
  },
  en: {
    title: 'Veloz — Your connected world, closer.',
    description: 'Veloz: sales and repair of phones, headphones, chargers and accessories. Find your next device and give your current one a new life.',
    skip: 'Skip to content',
    logoHome: 'Veloz, home',
    navMain: 'Main navigation', navMobile: 'Mobile navigation', menuOpen: 'Open menu', menuClose: 'Close menu',
    nav: ['Products', 'Repairs', 'Contact'],
    signature: 'Technology at your pace.',
    langLabel: 'Language',
    langNames: { es: 'Español', en: 'English' }, langStatus: 'Language: English',
    newTab: 'opens in a new tab',
    cta: 'Message us on WhatsApp',
    ctaPhone: 'Message us at',
    footTagline: 'Technology. Service. Trust.',
    waDefault: "Hi, Veloz. I'd like to get more information.",
    heroEyebrow: 'PHONES / ACCESSORIES / REPAIR',
    heroTitle: 'Your connected world, closer.',
    heroLines: ['Your connected', 'world,', 'closer.'],
    heroDesc1: 'Upgrade, repair and get more from your phone.', heroDesc2: 'Technology and people who understand you.',
    heroAlt: 'Titanium and blue phones next to wireless earbuds',
    prodEyebrow: "WHAT YOU'RE LOOKING FOR", prodH1: 'For your day.', prodH2: 'For your pace.',
    phoneAlt: 'Single titanium phone with a blue screen, shown in perspective',
    phoneTag: '01 / PHONES', phoneTitle: 'Your next device.',
    phoneText: 'To work, create or stay closer. We help you choose based on what you need.',
    phoneLink: 'Ask about phones',
    phoneMsg: "Hi, Veloz. I'm looking for a phone. Which models and prices do you have available?",
    accAlt: 'Wireless earbuds, charger, USB-C cable and case',
    accTag: '02 / ACCESSORIES', accTitle: 'Everything to keep going.',
    accText: 'Earbuds, chargers, cables and protection. Find the right accessory for your phone.',
    accLink: 'Ask about accessories',
    accMsg: "Hi, Veloz. I'm looking for accessories for my phone. Can you help me find compatible ones?",
    catalogNote: 'Illustrative images. Models, prices and availability on request.',
    repEyebrow: 'VELOZ TECH SERVICE', repH1: 'It has plenty of', repH2: 'life ahead.',
    repDesc: "A broken screen doesn't have to be the end. Tell us what your device needs and we'll find a way to help.",
    repServicesAria: 'Repair services',
    services: ['Screens', 'Batteries', 'Charging ports', 'Software'],
    formPhone: 'Your phone', optional: '(optional)', formPlaceholder: 'Brand and model', formProblem: "What's wrong with it?",
    problems: ['Screen', 'Battery', 'Charging port', 'Software', "I'm not sure"],
    formButton: 'Ask about my repair', formNote: 'We guide you before you decide.',
    toConfirm: 'To be confirmed',
    repairMsg: (model, problem) => `Hi, Veloz. I'd like to ask about a repair. Device: ${model}. Issue: ${problem}. Could you tell me how to proceed?`,
    repImgAlt: 'Illustrative technical view of the inside of a phone', repCaption: 'New life. Same phone.',
    approachAria: 'How we work',
    approach: [['We listen.', 'First, what you need.'], ['We keep it clear.', 'Options and pricing, no detours.'], ['We stay with you.', 'From the first question to the solution.']],
    footEyebrow: "LET'S STAY CONNECTED", footTitle: 'Shall we talk?', whatsappAria: 'WhatsApp',
  },
};

const I18n = createContext({ t: dict.es, lang: 'es', setLang: () => {} });
export const useI18n = () => useContext(I18n);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { const saved = localStorage.getItem('veloz-lang'); return languages.includes(saved) ? saved : 'es'; } catch { return 'es'; }
  });
  const t = dict[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
    try { localStorage.setItem('veloz-lang', lang); } catch { /* ignore */ }
  }, [lang, t]);
  return <I18n.Provider value={{ t, lang, setLang }}>{children}</I18n.Provider>;
}
