import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'
import ParticleField from './ParticleField.jsx'
import { useCountUp } from '../hooks/useCountUp.js'

/* ---------------- NAVBAR ---------------- */
const links = [
  ['Bosh sahifa', '/'],
  ['Biz haqimizda', '/about'],
  ['Blog', '/blog'],
  ['Aloqa', '/contact'],
]

export function Navbar({ theme, onTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`nav ${scrolled || open ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="logo" aria-label="NOVA bosh sahifa" onClick={() => setOpen(false)}>
          <span className="logo__mark">N</span>
          NOVA
        </Link>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? 'is-active' : '')}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn--primary nav__mobile-cta" onClick={() => setOpen(false)}>
            Bepul boshlash
          </Link>
        </nav>
        <div className="nav__actions">
          <button className="icon-btn" onClick={onTheme} aria-label="Mavzuni almashtirish">
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <Link to="/contact" className="btn btn--primary btn--sm nav__cta">
            Bepul boshlash
          </Link>
          <button className="icon-btn nav__burger" onClick={() => setOpen(!open)} aria-label="Menyu">
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

/* ---------------- HERO ---------------- */
const words = ['saytlar', 'ilovalar', 'brendlar', 'kelajak']

function Typewriter() {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const word = words[i % words.length]
    let t
    if (!del && text === word) t = setTimeout(() => setDel(true), 1600)
    else if (del && text === '') {
      t = setTimeout(() => {
        setDel(false)
        setI((n) => n + 1)
      }, 250)
    } else
      t = setTimeout(
        () => setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        del ? 45 : 95,
      )
    return () => clearTimeout(t)
  }, [text, del, i])

  return (
    <span className="gradient-text typer">
      {text}
      <span className="caret" />
    </span>
  )
}

function Stat({ value, suffix, label, decimals = 0 }) {
  const [ref, v] = useCountUp(value)
  return (
    <div className="stat" ref={ref}>
      <strong>
        {v.toFixed(decimals)}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  )
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <ParticleField />
      <div className="hero__glow hero__glow--a" />
      <div className="hero__glow hero__glow--b" />
      <div className="container hero__content">
        <a href="#features" className="pill" data-reveal>
          <span className="pill__dot" /> Yangi: NOVA 3.0 chiqdi
          <Icon name="arrow" size={14} />
        </a>
        <h1 className="hero__title" data-reveal style={{ '--d': '80ms' }}>
          Sun'iy intellekt bilan
          <br />
          mukammal <Typewriter />
          <br />
          yarating
        </h1>
        <p className="hero__sub" data-reveal style={{ '--d': '160ms' }}>
          NOVA — g'oyangizni daqiqalar ichida chiroyli, tez va xavfsiz raqamli mahsulotga
          aylantiruvchi platforma. Kod yozmasdan ham, kod bilan ham.
        </p>
        <div className="hero__ctas" data-reveal style={{ '--d': '240ms' }}>
          <a href="#cta" className="btn btn--primary btn--lg">
            Bepul sinab ko'ring <Icon name="arrow" size={18} />
          </a>
          <a href="#process" className="btn btn--ghost btn--lg">
            Qanday ishlaydi?
          </a>
        </div>
        <div className="hero__stats" data-reveal style={{ '--d': '320ms' }}>
          <Stat value={120} suffix="K+" label="Faol foydalanuvchi" />
          <Stat value={99.9} suffix="%" decimals={1} label="Ishlash kafolati" />
          <Stat value={4.9} suffix="/5" decimals={1} label="O'rtacha baho" />
          <Stat value={45} suffix="+" label="Davlatlarda" />
        </div>
      </div>
      <a href="#brands" className="scroll-hint" aria-label="Pastga">
        <span />
      </a>
    </section>
  )
}

/* ---------------- BRANDS MARQUEE ---------------- */
const brands = ['Lumora', 'Quantix', 'Zephyra', 'Orbitly', 'Vertex', 'Nimbus', 'Kairo', 'Solace', 'Helix', 'Prisma']

export function Brands() {
  return (
    <section className="brands" id="brands">
      <p className="brands__label">Dunyo bo'ylab 2 000 dan ortiq jamoalar ishonadi</p>
      <div className="marquee">
        <div className="marquee__track">
          {[...brands, ...brands].map((b, i) => (
            <span key={i} className="brand">
              <Icon name="spark" size={16} fill /> {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- FEATURES (BENTO) ---------------- */
function SpotlightCard({ className = '', children, style }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} className={`card spotlight ${className}`} onPointerMove={onMove} data-reveal style={style}>
      {children}
    </div>
  )
}

function MiniChart() {
  const bars = [35, 52, 44, 68, 59, 80, 74, 92]
  return (
    <div className="minichart">
      {bars.map((h, i) => (
        <span key={i} style={{ '--h': `${h}%`, '--i': i }} />
      ))}
    </div>
  )
}

function CodeBlock() {
  return (
    <pre className="codeblock">
      <code>
        <span className="tk-k">import</span> {'{ nova }'} <span className="tk-k">from</span>{' '}
        <span className="tk-s">'@nova/sdk'</span>
        {'\n\n'}
        <span className="tk-k">const</span> site = <span className="tk-k">await</span> nova.
        <span className="tk-f">create</span>({'{'}
        {'\n'}  prompt: <span className="tk-s">"Zamonaviy qahvaxona sayti"</span>,
        {'\n'}  theme: <span className="tk-s">"dark"</span>,
        {'\n'}  deploy: <span className="tk-n">true</span>
        {'\n'}
        {'})'}
        {'\n\n'}
        <span className="tk-c">// ✓ 2.4s ichida tayyor</span>
      </code>
    </pre>
  )
}

export function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section__head" data-reveal>
          <span className="eyebrow">Imkoniyatlar</span>
          <h2>Kerak bo'lgan hamma narsa — bir joyda</h2>
          <p>Dizayndan tortib ishga tushirishgacha. NOVA har bir bosqichni siz uchun avtomatlashtiradi.</p>
        </div>
        <div className="bento">
          <SpotlightCard className="bento__a">
            <div className="card__icon"><Icon name="spark" /></div>
            <h3>AI dizayner</h3>
            <p>Bir jumla yozing — NOVA to'liq, moslashuvchan dizaynni soniyalar ichida yaratadi.</p>
            <CodeBlock />
          </SpotlightCard>
          <SpotlightCard className="bento__b" style={{ '--d': '80ms' }}>
            <div className="card__icon"><Icon name="bolt" /></div>
            <h3>Chaqmoqdek tez</h3>
            <p>Global CDN va edge-rendering: sahifalar 100 ms dan tez yuklanadi.</p>
            <div className="speed">
              <div className="speed__ring"><span>98</span></div>
              <small>Lighthouse ball</small>
            </div>
          </SpotlightCard>
          <SpotlightCard className="bento__c" style={{ '--d': '160ms' }}>
            <div className="card__icon"><Icon name="chart" /></div>
            <h3>Jonli analitika</h3>
            <p>Tashrif, konversiya va daromadni real vaqtda kuzating.</p>
            <MiniChart />
          </SpotlightCard>
          <SpotlightCard className="bento__d" style={{ '--d': '80ms' }}>
            <div className="card__icon"><Icon name="shield" /></div>
            <h3>Bank darajasidagi xavfsizlik</h3>
            <p>SSL, DDoS himoya va kunlik zaxira nusxalar — standart sifatida.</p>
          </SpotlightCard>
          <SpotlightCard className="bento__e" style={{ '--d': '160ms' }}>
            <div className="card__icon"><Icon name="globe" /></div>
            <h3>40+ til</h3>
            <p>Bir tugma bilan saytingizni butun dunyo tillariga tarjima qiling.</p>
          </SpotlightCard>
          <SpotlightCard className="bento__f" style={{ '--d': '240ms' }}>
            <div className="card__icon"><Icon name="layers" /></div>
            <h3>500+ integratsiya</h3>
            <p>Telegram, Click, Payme, Stripe, Notion va boshqa sevimli vositalaringiz.</p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}

/* ---------------- PROCESS (TABS) ---------------- */
const steps = [
  {
    title: "G'oyani yozing",
    text: "Nimani xohlayotganingizni oddiy so'zlar bilan tushuntiring. NOVA maqsadingiz, auditoriyangiz va uslubingizni tahlil qiladi.",
    visual: ['💡', 'Qahvaxona uchun minimalistik sayt, onlayn buyurtma bilan…'],
  },
  {
    title: 'AI loyihalaydi',
    text: "Bir necha soniyada tuzilma, matnlar, ranglar va rasmlar tayyorlanadi. Har bir elementni xohlaganingizcha o'zgartiring.",
    visual: ['🎨', 'Tuzilma ✓  Ranglar ✓  Matnlar ✓  Rasmlar ✓'],
  },
  {
    title: 'Sozlang va jilolang',
    text: "Vizual muharrir yoki to'g'ridan-to'g'ri kod orqali har bir pikselni nazorat qiling. Jamoangiz bilan real vaqtda ishlang.",
    visual: ['🛠️', 'Drag & drop  •  Kod rejimi  •  Jamoaviy tahrir'],
  },
  {
    title: 'Ishga tushiring',
    text: "Bitta tugma — va saytingiz o'z domeningizda, SSL bilan, butun dunyo bo'ylab tez ishlaydi.",
    visual: ['🚀', 'mening-saytim.uz  —  Jonli efirda!'],
  },
]

export function Process() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setActive((a) => (a + 1) % steps.length), 4500)
    return () => clearInterval(t)
  }, [paused, active])

  return (
    <section className="section section--alt" id="process">
      <div className="container">
        <div className="section__head" data-reveal>
          <span className="eyebrow">Jarayon</span>
          <h2>To'rt qadamda g'oyadan natijagacha</h2>
          <p>Murakkab jarayonlarni unuting. NOVA bilan hammasi oddiy va tushunarli.</p>
        </div>
        <div
          className="process"
          data-reveal
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="process__list" role="tablist">
            {steps.map((s, i) => (
              <button
                key={s.title}
                role="tab"
                aria-selected={active === i}
                className={`step ${active === i ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="step__num">0{i + 1}</span>
                <span className="step__body">
                  <strong>{s.title}</strong>
                  <span className="step__text"><span>{s.text}</span></span>
                </span>
                {active === i && !paused && <span className="step__progress" />}
              </button>
            ))}
          </div>
          <div className="process__visual">
            <div className="window">
              <div className="window__bar">
                <i /><i /><i />
                <span>nova.app / loyiha</span>
              </div>
              <div className="window__body" key={active}>
                <div className="window__emoji">{steps[active].visual[0]}</div>
                <div className="window__line">{steps[active].visual[1]}</div>
                <div className="skeleton">
                  <span style={{ width: '90%' }} />
                  <span style={{ width: '70%' }} />
                  <span style={{ width: '80%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- PRICING ---------------- */
const plans = [
  {
    name: "Boshlang'ich",
    price: 0,
    desc: "Shaxsiy loyihalar va sinab ko'rish uchun.",
    features: ['1 ta sayt', 'NOVA subdomeni', 'Asosiy AI dizayner', 'Hamjamiyat yordami'],
  },
  {
    name: 'Pro',
    price: 19,
    desc: "Freelancerlar va o'sayotgan bizneslar uchun.",
    features: ['10 ta sayt', "O'z domeningiz", 'Cheksiz AI generatsiya', 'Analitika paneli', 'Ustuvor yordam 24/7'],
    popular: true,
  },
  {
    name: 'Jamoa',
    price: 49,
    desc: 'Katta jamoalar va agentliklar uchun.',
    features: ['Cheksiz saytlar', 'Jamoaviy tahrir', 'API va SDK', 'SSO va rollar', 'Shaxsiy menejer'],
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section__head" data-reveal>
          <span className="eyebrow">Narxlar</span>
          <h2>Har qanday hajm uchun oddiy narxlar</h2>
          <p>Yashirin to'lovlar yo'q. Istalgan vaqtda bekor qilishingiz mumkin.</p>
        </div>
        <div className="toggle" data-reveal>
          <span className={!yearly ? 'is-on' : ''}>Oylik</span>
          <button
            className={`switch ${yearly ? 'switch--on' : ''}`}
            onClick={() => setYearly(!yearly)}
            aria-label="Yillik to'lovni yoqish"
            aria-pressed={yearly}
          >
            <span />
          </button>
          <span className={yearly ? 'is-on' : ''}>
            Yillik <em className="badge">-20%</em>
          </span>
        </div>
        <div className="pricing">
          {plans.map((p, i) => {
            const price = yearly ? Math.round(p.price * 0.8) : p.price
            return (
              <div
                key={p.name}
                className={`plan ${p.popular ? 'plan--popular' : ''}`}
                data-reveal
                style={{ '--d': `${i * 90}ms` }}
              >
                {p.popular && <span className="plan__tag">Eng mashhur</span>}
                <h3>{p.name}</h3>
                <p className="plan__desc">{p.desc}</p>
                <div className="plan__price">
                  <span className="plan__currency">$</span>
                  <span className="plan__amount" key={price}>{price}</span>
                  <span className="plan__per">/oy</span>
                </div>
                <a href="#cta" className={`btn ${p.popular ? 'btn--primary' : 'btn--ghost'} btn--block`}>
                  {p.price === 0 ? 'Bepul boshlash' : 'Tanlash'}
                </a>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>
                      <Icon name="check" size={16} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- TESTIMONIALS ---------------- */
const reviews = [
  { name: 'Aziza Karimova', role: 'Asoschi, Lumora', text: "NOVA bilan online do'konimizni 2 kunda ishga tushirdik. Ilgari bunga 2 oy ketardi. Sotuvlar birinchi oyda 3 barobar oshdi!", color: '#8b5cf6' },
  { name: 'Jasur Toshmatov', role: 'Frontend dasturchi', text: 'Kod rejimi juda qulay — AI asosiy ishni qiladi, men esa detallarni sayqallayman. Ish tezligim ikki baravar oshdi.', color: '#0891b2' },
  { name: 'Malika Yusupova', role: 'Marketing direktori, Zephyra', text: "Analitika paneli ajoyib. Qaysi sahifa konversiya berayotganini real vaqtda ko'ramiz va darhol qaror qabul qilamiz.", color: '#db2777' },
  { name: 'Bekzod Rahimov', role: 'Agentlik rahbari, Kairo', text: "Jamoa tarifi bizning agentlik uchun topilma bo'ldi. 30 dan ortiq mijoz saytini bitta joydan boshqaramiz.", color: '#059669' },
  { name: 'Dilnoza Ergasheva', role: 'Dizayner', text: "Dizayn sifati meni hayratda qoldirdi. Har bir element o'ylab qilingan, mobil versiyasi ham mukammal.", color: '#d97706' },
]

export function Testimonials() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % reviews.length), 5500)
    return () => clearInterval(t)
  }, [i])
  const r = reviews[i]
  return (
    <section className="section section--alt" id="reviews">
      <div className="container">
        <div className="section__head" data-reveal>
          <span className="eyebrow">Fikrlar</span>
          <h2>Foydalanuvchilarimiz nima deydi</h2>
        </div>
        <div className="testimonial" data-reveal>
          <div className="stars">
            {Array.from({ length: 5 }).map((_, k) => (
              <Icon key={k} name="star" size={18} fill />
            ))}
          </div>
          <blockquote key={i}>“{r.text}”</blockquote>
          <div className="author" key={`a${i}`}>
            <span className="avatar" style={{ background: r.color }}>
              {r.name.split(' ').map((s) => s[0]).join('')}
            </span>
            <div>
              <strong>{r.name}</strong>
              <small>{r.role}</small>
            </div>
          </div>
          <div className="dots">
            {reviews.map((_, k) => (
              <button
                key={k}
                className={k === i ? 'is-active' : ''}
                onClick={() => setI(k)}
                aria-label={`${k + 1}-fikr`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const faqs = [
  ['NOVA dan foydalanish uchun dasturlashni bilishim kerakmi?', "Yo'q. NOVA ni hech qanday texnik bilimsiz ishlatish mumkin. Lekin dasturchilar uchun to'liq kod rejimi va API ham mavjud."],
  ['Bepul tarifning cheklovlari bormi?', "Bepul tarifda 1 ta sayt va NOVA subdomeni beriladi. Bu sinab ko'rish va shaxsiy loyihalar uchun yetarli. Istalgan vaqtda yuqori tarifga o'tishingiz mumkin."],
  ["O'zbekiston to'lov tizimlari qo'llab-quvvatlanadimi?", "Ha! Click, Payme va Uzum orqali to'lov qabul qilishingiz mumkin. Shuningdek, Stripe va PayPal ham mavjud."],
  ["Saytimni boshqa joyga ko'chira olamanmi?", "Albatta. Saytingizni toza HTML/CSS/JS ko'rinishida eksport qilishingiz va istalgan hostingga joylashingiz mumkin."],
  ["Ma'lumotlarim xavfsizmi?", "Barcha ma'lumotlar shifrlangan holda saqlanadi, kunlik zaxira nusxalar olinadi va infratuzilmamiz xalqaro xavfsizlik standartlariga mos keladi."],
]

export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq">
      <div className="container container--narrow">
        <div className="section__head" data-reveal>
          <span className="eyebrow">FAQ</span>
          <h2>Ko'p beriladigan savollar</h2>
        </div>
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <div key={q} className={`faq__item ${open === i ? 'is-open' : ''}`} data-reveal style={{ '--d': `${i * 60}ms` }}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {q}
                <span className="faq__icon"><Icon name="plus" size={18} /></span>
              </button>
              <div className="faq__answer">
                <div><p>{a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- CTA ---------------- */
export function CTA({ onToast }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Iltimos, to'g'ri email manzil kiriting")
      return
    }
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setEmail('')
      onToast('🎉 Rahmat! Taklifnoma emailingizga yuborildi.')
    }, 1200)
  }

  return (
    <section className="section" id="cta">
      <div className="container">
        <div className="cta" data-reveal>
          <div className="cta__glow" />
          <h2>Kelajakni bugun qurishni boshlang</h2>
          <p>14 kunlik bepul sinov. Karta talab qilinmaydi.</p>
          <form className="cta__form" onSubmit={submit} noValidate>
            <input
              type="email"
              placeholder="email@manzil.uz"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email"
              aria-invalid={!!error}
            />
            <button className="btn btn--primary" disabled={loading}>
              {loading ? <span className="spinner" /> : <>Boshlash <Icon name="arrow" size={16} /></>}
            </button>
          </form>
          {error && <small className="cta__error">{error}</small>}
        </div>
      </div>
    </section>
  )
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  const cols = {
    Mahsulot: [['Imkoniyatlar', '/#features'], ['Jarayon', '/#process'], ['Narxlar', '/#pricing'], ['FAQ', '/#faq']],
    Kompaniya: [['Biz haqimizda', '/about'], ['Jamoa', '/about'], ['Blog', '/blog'], ['Aloqa', '/contact']],
    Resurslar: [['Hujjatlar', '/blog'], ['Darsliklar', '/blog'], ['Yordam markazi', '/contact'], ['Hamkorlik', '/contact']],
  }
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link to="/" className="logo"><span className="logo__mark">N</span>NOVA</Link>
          <p className="footer__about">G'oyalaringizni raqamli mahsulotga aylantiruvchi AI platforma. Toshkentda ❤️ bilan yaratilgan.</p>
          <div className="socials">
            {['Telegram', 'Instagram', 'GitHub', 'LinkedIn'].map((s) => (
              <a key={s} href="#top" aria-label={s} title={s}>{s[0]}</a>
            ))}
          </div>
        </div>
        {Object.entries(cols).map(([title, items]) => (
          <div key={title}>
            <h4>{title}</h4>
            <ul>
              {items.map(([label, to]) => (
                <li key={label}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container footer__bottom">
        <span>© 2026 NOVA. Barcha huquqlar himoyalangan.</span>
        <span>Maxfiylik siyosati · Foydalanish shartlari</span>
      </div>
    </footer>
  )
}
