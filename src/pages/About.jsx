import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'
import { useCountUp } from '../hooks/useCountUp.js'

const values = [
  ['spark', 'Jasorat', "Biz odatiy yechimlar bilan cheklanmaymiz. Har bir muammoga yangi ko'z bilan qaraymiz."],
  ['shield', 'Ishonch', "Foydalanuvchilar ma'lumotlari va vaqti — biz uchun eng qimmatli boylik."],
  ['bolt', 'Tezlik', "Tez o'rganamiz, tez ishlaymiz, tez yaxshilaymiz. Har hafta yangi imkoniyat."],
  ['globe', 'Ochiqlik', "Butun dunyo uchun quramiz, lekin ildizimiz — O'zbekistonda."],
]

const timeline = [
  ['2021', "G'oya tug'ildi", "Toshkentdagi kichik ofisda 3 do'st birinchi prototipni yaratdi."],
  ['2022', 'Birinchi 1 000 foydalanuvchi', "Beta versiya ishga tushdi va 3 oyda 1 000 ta sayt yaratildi."],
  ['2023', 'Investitsiya', "Xalqaro fondlardan $4M seed investitsiya jalb qilindi."],
  ['2024', 'NOVA 2.0', "AI dizayner va 40+ til qo'llab-quvvatlovi qo'shildi."],
  ['2025', 'Global kengayish', "45 davlatda 120 000 dan ortiq faol foydalanuvchi."],
  ['2026', 'NOVA 3.0', "Jamoaviy tahrir, API va yangi avlod AI modeli."],
]

const team = [
  ['Sardor Aliyev', 'Bosh direktor, asoschi', '#7c3aed'],
  ['Nilufar Qodirova', 'Texnik direktor', '#0891b2'],
  ['Otabek Saidov', 'Dizayn rahbari', '#db2777'],
  ['Kamola Nurmatova', 'Mahsulot menejeri', '#059669'],
  ['Rustam Hakimov', 'AI tadqiqotchi', '#d97706'],
  ['Madina Islomova', 'Marketing rahbari', '#4f46e5'],
  ['Javohir Komilov', 'Backend muhandis', '#0d9488'],
  ['Shahnoza Tursunova', 'Mijozlar bilan ishlash', '#c026d3'],
]

function BigStat({ value, suffix, label }) {
  const [ref, v] = useCountUp(value)
  return (
    <div className="bigstat" ref={ref} data-reveal>
      <strong className="gradient-text">{Math.round(v)}{suffix}</strong>
      <span>{label}</span>
    </div>
  )
}

export default function About() {
  return (
    <>
      <PageHero eyebrow="Biz haqimizda" title="Har kim uchun texnologiya yaratamiz" crumb="Biz haqimizda">
        NOVA — g'oyasi bor har bir inson o'z raqamli mahsulotini yarata olishi kerak, degan ishonch bilan tug'ilgan.
      </PageHero>

      <section className="section">
        <div className="container split">
          <div data-reveal>
            <span className="eyebrow">Missiyamiz</span>
            <h2 className="h2">Texnologiyani hammaga ochiq qilish</h2>
            <p className="lead">
              Bundan 5 yil oldin sayt yaratish uchun dasturchilar jamoasi, oylab vaqt va katta byudjet kerak edi.
              Biz buni o'zgartirishga qaror qildik.
            </p>
            <p className="lead">
              Bugun NOVA yordamida talaba, tadbirkor yoki rassom — har kim bir necha daqiqada professional
              darajadagi sayt yarata oladi. Bizning maqsadimiz — g'oya va natija o'rtasidagi masofani nolga tushirish.
            </p>
            <Link to="/contact" className="btn btn--primary" style={{ marginTop: 12 }}>
              Biz bilan bog'laning <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className="mosaic" data-reveal style={{ '--d': '120ms' }}>
            <div className="mosaic__a"><span>🚀</span><strong>2021</strong><small>Tashkil topgan</small></div>
            <div className="mosaic__b"><span>🌍</span><strong>45</strong><small>Davlat</small></div>
            <div className="mosaic__c"><span>👩‍💻</span><strong>60+</strong><small>Jamoa a'zosi</small></div>
            <div className="mosaic__d"><span>⚡</span><strong>2.4s</strong><small>O'rtacha yaratish vaqti</small></div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="bigstats">
            <BigStat value={120} suffix="K+" label="Foydalanuvchi" />
            <BigStat value={350} suffix="K" label="Yaratilgan sayt" />
            <BigStat value={45} suffix="+" label="Davlat" />
            <BigStat value={60} suffix="+" label="Jamoa a'zosi" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head" data-reveal>
            <span className="eyebrow">Qadriyatlar</span>
            <h2>Bizni nima birlashtiradi</h2>
          </div>
          <div className="values">
            {values.map(([icon, title, text], i) => (
              <div className="card spotlight" key={title} data-reveal style={{ '--d': `${i * 80}ms` }}>
                <div className="card__icon"><Icon name={icon} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container container--narrow">
          <div className="section__head" data-reveal>
            <span className="eyebrow">Tarix</span>
            <h2>Bizning yo'limiz</h2>
          </div>
          <ol className="timeline">
            {timeline.map(([year, title, text]) => (
              <li key={year} data-reveal>
                <span className="timeline__year">{year}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head" data-reveal>
            <span className="eyebrow">Jamoa</span>
            <h2>NOVA ortidagi insonlar</h2>
            <p>Dizaynerlar, muhandislar va orzu qiluvchilar — bir maqsad sari.</p>
          </div>
          <div className="team">
            {team.map(([name, role, color], i) => (
              <div className="member" key={name} data-reveal style={{ '--d': `${(i % 4) * 70}ms` }}>
                <div className="member__photo" style={{ '--c': color }}>
                  {name.split(' ').map((s) => s[0]).join('')}
                </div>
                <h3>{name}</h3>
                <small>{role}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
