import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

// ─── translations ────────────────────────────────────────────────────────────
const t = {
  de: {
    nav: { about: 'Über mich', skills: 'Kenntnisse', experience: 'Erfahrung', contact: 'Kontakt' },
    hero: {
      role: 'IT-Support & Android TV Experte',
      location: 'Nürnberg, Deutschland',
      available: 'Verfügbar für neue Projekte',
      cta1: 'Kontakt aufnehmen',
      cta2: 'Mehr erfahren',
      phone: '0176 3223 7027',
      email: 'paulsengel22@gmail.com',
    },
    about: {
      heading: 'Über mich',
      bio: 'Ich bin Paul Sengel – IT-Spezialist mit fundierter Erfahrung im Bereich Android TV, Netzwerktechnik und Kundenbetreuung. Ursprünglich aus der Gastronomie und dem Transportwesen kommend, habe ich mir über Jahre hinweg tiefgreifende Kenntnisse in der IT-Welt angeeignet. Mein Fokus liegt auf praxisnahen Lösungen, die für Endnutzer wirklich funktionieren.',
      stats: [
        { value: '20+', label: 'Jahre Berufserfahrung' },
        { value: '3', label: 'Sprachen' },
        { value: '100%', label: 'Kundenzufriedenheit' },
      ],
      langHeading: 'Sprachkenntnisse',
      languages: [
        { lang: 'Deutsch', level: 'C2 – Muttersprache', pct: 100 },
        { lang: 'Russisch', level: 'C2 – Muttersprache', pct: 100 },
        { lang: 'Englisch', level: 'B2 – Fortgeschritten', pct: 72 },
      ],
    },
    skills: {
      heading: 'Kenntnisse & Fähigkeiten',
      items: [
        { name: 'Android TV / Set-Top-Box', pct: 95 },
        { name: 'LAN / WLAN Netzwerke', pct: 88 },
        { name: 'APK Anpassungen & Sideloading', pct: 90 },
        { name: 'Gerätekonfiguration & Setup', pct: 92 },
        { name: 'Kundensupport & Troubleshooting', pct: 85 },
        { name: 'Linux / Windows Administration', pct: 75 },
      ],
      highlights: [
        { icon: '📺', title: 'Android TV', desc: 'Einrichtung, Konfiguration und Wartung von Android TV-Geräten und Set-Top-Boxen.' },
        { icon: '🌐', title: 'LAN / WLAN', desc: 'Netzwerkplanung, -installation und Fehlerbehebung für Heim- und Büronetzwerke.' },
        { icon: '📦', title: 'APK & Custom Apps', desc: 'Installation und Anpassung von APKs, Launcher-Konfiguration und Firmware-Tweaks.' },
        { icon: '🔧', title: 'Geräte-Setup', desc: 'Vollständige Einrichtung von Smart-TV, Router, Receiver und vernetzten Geräten.' },
        { icon: '🌍', title: '3 Sprachen', desc: 'Deutsch, Russisch (jeweils Muttersprache) und Englisch (B2) – mehrsprachiger Support.' },
        { icon: '🤝', title: 'Kundenservice', desc: 'Empathischer Support und lösungsorientierte Kommunikation mit Endkunden.' },
      ],
    },
    experience: {
      heading: 'Berufserfahrung',
      jobs: [
        {
          title: 'IT Freelancer – Android TV & Netzwerk',
          company: 'Selbstständig',
          period: '2024 – heute',
          desc: 'Freelance IT-Support mit Schwerpunkt Android TV, Set-Top-Boxen, LAN/WLAN-Netzwerke und APK-Anpassungen. Kundenbetreuung für Privatpersonen und kleine Unternehmen in und um Nürnberg.',
          tags: ['Android TV', 'Netzwerk', 'APK', 'IT-Support'],
          current: true,
        },
        {
          title: 'Taxifahrer',
          company: 'Taxi Nürnberg',
          period: '2010 – 2024',
          desc: 'Selbstständiger Taxifahrer über 14 Jahre. Stadtkenntnis, Kundenbetreuung, Disposition und Fahrzeugwartung. Entwicklung von ausgeprägten Kommunikations- und Organisationsfähigkeiten.',
          tags: ['Kundenbetreuung', 'Navigation', 'Selbstständig'],
          current: false,
        },
        {
          title: 'Pizzalieferant',
          company: 'Pizzaservice Nürnberg',
          period: '2007 – 2010',
          desc: 'Auslieferung von Speisen im Stadtgebiet Nürnberg. Zuverlässigkeit, Zeitmanagement und Kundenkontakt.',
          tags: ['Logistik', 'Kundenservice', 'Zeitmanagement'],
          current: false,
        },
        {
          title: 'Pizzabäcker',
          company: 'Gastronomie Nürnberg',
          period: '2004 – 2007',
          desc: 'Zubereitung von Speisen in einem Nürnberger Gastronomieunternehmen. Teamarbeit, Qualitätssicherung und Arbeit unter Zeitdruck.',
          tags: ['Teamarbeit', 'Gastronomie', 'Qualität'],
          current: false,
        },
      ],
    },
    footer: {
      rights: 'Alle Rechte vorbehalten.',
      contact: 'Kontakt',
    },
  },
  ru: {
    nav: { about: 'Обо мне', skills: 'Навыки', experience: 'Опыт', contact: 'Контакт' },
    hero: {
      role: 'IT-поддержка и эксперт по Android TV',
      location: 'Нюрнберг, Германия',
      available: 'Открыт для новых проектов',
      cta1: 'Связаться',
      cta2: 'Узнать больше',
      phone: '0176 3223 7027',
      email: 'paulsengel22@gmail.com',
    },
    about: {
      heading: 'Обо мне',
      bio: 'Меня зовут Пауль Зенгель — IT-специалист с глубоким опытом в области Android TV, сетевых технологий и технической поддержки клиентов. Придя из сфер общественного питания и транспорта, я за долгие годы приобрёл серьёзные знания в IT. Мой акцент — на практических решениях, которые действительно работают для конечных пользователей.',
      stats: [
        { value: '20+', label: 'лет опыта' },
        { value: '3', label: 'языка' },
        { value: '100%', label: 'удовлетворённость клиентов' },
      ],
      langHeading: 'Знание языков',
      languages: [
        { lang: 'Немецкий', level: 'C2 – Родной', pct: 100 },
        { lang: 'Русский', level: 'C2 – Родной', pct: 100 },
        { lang: 'Английский', level: 'B2 – Продвинутый', pct: 72 },
      ],
    },
    skills: {
      heading: 'Знания и навыки',
      items: [
        { name: 'Android TV / Set-Top-Box', pct: 95 },
        { name: 'LAN / WLAN сети', pct: 88 },
        { name: 'APK настройки и установка', pct: 90 },
        { name: 'Настройка и конфигурация устройств', pct: 92 },
        { name: 'Техническая поддержка клиентов', pct: 85 },
        { name: 'Linux / Windows администрирование', pct: 75 },
      ],
      highlights: [
        { icon: '📺', title: 'Android TV', desc: 'Настройка, конфигурация и обслуживание Android TV-устройств и приставок.' },
        { icon: '🌐', title: 'LAN / WLAN', desc: 'Планирование, установка и устранение неполадок домашних и офисных сетей.' },
        { icon: '📦', title: 'APK и кастомные приложения', desc: 'Установка APK, настройка лаунчеров и твики прошивок.' },
        { icon: '🔧', title: 'Настройка устройств', desc: 'Полная настройка Smart TV, роутеров, ресиверов и сетевых устройств.' },
        { icon: '🌍', title: '3 языка', desc: 'Немецкий, русский (родные) и английский (B2) — многоязычная поддержка.' },
        { icon: '🤝', title: 'Обслуживание клиентов', desc: 'Эмпатичная поддержка и ориентированная на решения коммуникация.' },
      ],
    },
    experience: {
      heading: 'Опыт работы',
      jobs: [
        {
          title: 'IT Фрилансер – Android TV & Сети',
          company: 'Самозанятый',
          period: '2024 – настоящее время',
          desc: 'Фриланс IT-поддержка с фокусом на Android TV, приставки, LAN/WLAN-сети и APK-настройки. Обслуживание частных лиц и малого бизнеса в Нюрнберге.',
          tags: ['Android TV', 'Сети', 'APK', 'IT-поддержка'],
          current: true,
        },
        {
          title: 'Водитель такси',
          company: 'Taxi Нюрнберг',
          period: '2010 – 2024',
          desc: 'Самозанятый таксист на протяжении 14 лет. Знание города, работа с клиентами, диспетчеризация и обслуживание автомобиля. Развитые навыки коммуникации и организации.',
          tags: ['Клиентский сервис', 'Навигация', 'Самозанятость'],
          current: false,
        },
        {
          title: 'Курьер пиццерии',
          company: 'Pizzaservice Нюрнберг',
          period: '2007 – 2010',
          desc: 'Доставка еды по Нюрнбергу. Надёжность, тайм-менеджмент и работа с клиентами.',
          tags: ['Логистика', 'Сервис', 'Тайм-менеджмент'],
          current: false,
        },
        {
          title: 'Пиццайоло',
          company: 'Ресторан Нюрнберг',
          period: '2004 – 2007',
          desc: 'Приготовление блюд в нюрнбергском ресторане. Командная работа, контроль качества и работа в условиях высокой нагрузки.',
          tags: ['Командная работа', 'Общепит', 'Качество'],
          current: false,
        },
      ],
    },
    footer: {
      rights: 'Все права защищены.',
      contact: 'Контакт',
    },
  },
}

type Lang = 'de' | 'ru'

// ─── scroll-reveal hook ───────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

// ─── animated skill bar ───────────────────────────────────────────────────────
function SkillBar({ name, pct, visible }: { name: string; pct: number; visible: boolean }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-slate-200">{name}</span>
        <span className="text-sm text-purple-400">{pct}%</span>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-1000 ease-out"
          style={{ width: visible ? `${pct}%` : '0%' }}
        />
      </div>
    </div>
  )
}

// ─── section wrapper with reveal ────────────────────────────────────────────
function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  const { ref, visible } = useReveal()
  return (
    <section
      id={id}
      ref={ref}
      className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className ?? ''}`}
    >
      {children}
    </section>
  )
}

// ─── language bar ─────────────────────────────────────────────────────────────
function LangBar({ lang, level, pct, visible }: { lang: string; level: string; pct: number; visible: boolean }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="font-semibold text-slate-100">{lang}</span>
        <span className="text-sm text-slate-400">{level}</span>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out"
          style={{ width: visible ? `${pct}%` : '0%' }}
        />
      </div>
    </div>
  )
}

// ─── main component ──────────────────────────────────────────────────────────
function Portfolio() {
  const [lang, setLang] = useState<Lang>('de')
  const [scrollPct, setScrollPct] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const tr = t[lang]

  // scroll progress
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100
      setScrollPct(pct)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="portfolio-root min-h-screen bg-[#0a0a12] text-slate-100 relative overflow-x-hidden">
      {/* ambient orbs */}
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />
      <div className="ambient-orb orb-3" />

      {/* scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-[3px] z-[100] bg-gradient-to-r from-purple-500 via-blue-500 to-purple-400 transition-all duration-100"
        style={{ width: `${scrollPct}%` }}
      />

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0a0a12]/80 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-lg gradient-text">Paul Sengel</span>
          {/* desktop links */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            {(['about', 'skills', 'experience', 'contact'] as const).map((k) => (
              <button key={k} onClick={() => scrollTo(k)} className="text-slate-400 hover:text-white transition-colors">
                {tr.nav[k]}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {/* language toggle */}
            <button
              onClick={() => setLang(lang === 'de' ? 'ru' : 'de')}
              className="lang-toggle text-xs font-bold px-3 py-1 rounded-full border border-purple-500/50 bg-purple-500/10 hover:bg-purple-500/20 transition-colors"
            >
              {lang === 'de' ? 'RU' : 'DE'}
            </button>
            {/* mobile menu */}
            <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
        {/* mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#0d0d1a] border-t border-slate-800 px-4 py-3 flex flex-col gap-3">
            {(['about', 'skills', 'experience', 'contact'] as const).map((k) => (
              <button key={k} onClick={() => scrollTo(k)} className="text-left text-slate-300 hover:text-white transition-colors py-1">
                {tr.nav[k]}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <header id="hero" className="relative min-h-screen flex items-center pt-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 w-full">
          <div className="max-w-2xl">
            {/* availability badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {tr.hero.available}
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 leading-none">
              Paul <span className="gradient-text">Sengel</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-300 font-medium mb-3">{tr.hero.role}</p>
            <p className="flex items-center gap-2 text-slate-400 mb-8">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {tr.hero.location}
            </p>
            {/* contact pills */}
            <div className="flex flex-wrap gap-3 mb-8">
              <a href={`mailto:${tr.hero.email}`} className="contact-pill">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {tr.hero.email}
              </a>
              <a href={`tel:${tr.hero.phone.replace(/\s/g, '')}`} className="contact-pill">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {tr.hero.phone}
              </a>
            </div>
            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <button onClick={() => scrollTo('contact')} className="btn-primary">
                {tr.hero.cta1}
              </button>
              <button onClick={() => scrollTo('about')} className="btn-secondary">
                {tr.hero.cta2}
              </button>
            </div>
          </div>
        </div>
        {/* scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 text-xs animate-bounce">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </header>

      {/* ── SKILLS / HIGHLIGHTS ── */}
      <Section id="skills" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading>{tr.skills.heading}</SectionHeading>
          {/* highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {tr.skills.highlights.map((h) => (
              <div key={h.title} className="feature-card">
                <div className="text-3xl mb-3">{h.icon}</div>
                <h3 className="font-semibold text-white mb-2">{h.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
          {/* animated skill bars */}
          <SkillBarsSection items={tr.skills.items} />
        </div>
      </Section>

      {/* ── ABOUT ── */}
      <Section id="about" className="py-24 px-4 sm:px-6 bg-[#0d0d1a]">
        <div className="max-w-6xl mx-auto">
          <SectionHeading>{tr.about.heading}</SectionHeading>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* bio + stats */}
            <div>
              <p className="text-slate-300 leading-relaxed text-lg mb-8">{tr.about.bio}</p>
              <div className="grid grid-cols-3 gap-4">
                {tr.about.stats.map((s) => (
                  <div key={s.label} className="stat-card text-center">
                    <div className="text-3xl font-extrabold gradient-text mb-1">{s.value}</div>
                    <div className="text-xs text-slate-400">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* language proficiency */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-5">{tr.about.langHeading}</h3>
              <LangBarsSection items={tr.about.languages} />
            </div>
          </div>
        </div>
      </Section>

      {/* ── EXPERIENCE ── */}
      <Section id="experience" className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading>{tr.experience.heading}</SectionHeading>
          <div className="relative">
            {/* timeline line */}
            <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-blue-500 to-transparent" />
            <div className="space-y-8">
              {tr.experience.jobs.map((job, i) => (
                <div key={i} className="relative pl-12 sm:pl-16">
                  {/* dot */}
                  <div className={`absolute left-[11px] sm:left-[19px] top-1.5 w-3 h-3 rounded-full border-2 ${job.current ? 'bg-purple-400 border-purple-300' : 'bg-slate-700 border-slate-500'}`} />
                  <div className="timeline-card">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-bold text-white text-lg">{job.title}</h3>
                        <p className="text-purple-400 text-sm">{job.company}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${job.current ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-slate-700/50 text-slate-400'}`}>
                        {job.period}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">{job.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((tag) => (
                        <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── CONTACT / FOOTER ── */}
      <Section id="contact" className="py-24 px-4 sm:px-6 bg-[#0d0d1a]">
        <div className="max-w-6xl mx-auto text-center">
          <SectionHeading>{tr.footer.contact}</SectionHeading>
          <p className="text-slate-400 mb-10 text-lg max-w-xl mx-auto">
            {lang === 'de'
              ? 'Haben Sie ein Projekt oder eine Frage? Ich freue mich auf Ihre Nachricht.'
              : 'Есть проект или вопрос? Буду рад вашему сообщению.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:paulsengel22@gmail.com" className="btn-primary">
              paulsengel22@gmail.com
            </a>
            <a href="tel:+4917632237027" className="btn-secondary">
              0176 3223 7027
            </a>
          </div>
        </div>
      </Section>

      {/* footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-slate-500 text-sm px-4">
        © {new Date().getFullYear()} Paul Sengel — {tr.footer.rights}
      </footer>
    </div>
  )
}

// ── helpers ──────────────────────────────────────────────────────────────────
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">{children}</h2>
      <div className="w-16 h-1 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
    </div>
  )
}

function SkillBarsSection({ items }: { items: { name: string; pct: number }[] }) {
  const { ref, visible } = useReveal()
  return (
    <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
      {items.map((item) => (
        <SkillBar key={item.name} name={item.name} pct={item.pct} visible={visible} />
      ))}
    </div>
  )
}

function LangBarsSection({ items }: { items: { lang: string; level: string; pct: number }[] }) {
  const { ref, visible } = useReveal()
  return (
    <div ref={ref}>
      {items.map((item) => (
        <LangBar key={item.lang} lang={item.lang} level={item.level} pct={item.pct} visible={visible} />
      ))}
    </div>
  )
}
