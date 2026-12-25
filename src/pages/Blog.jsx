import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'

const posts = [
  { id: 1, cat: 'AI', title: "Sun'iy intellekt veb-dizaynni qanday o'zgartirmoqda", excerpt: "AI endi faqat yordamchi emas — u to'liq ijodiy hamkor. 2026-yildagi asosiy tendensiyalarni ko'rib chiqamiz.", date: '2 Noy 2026', read: 7, emoji: '🤖', grad: ['#7c3aed', '#06b6d4'], featured: true },
  { id: 2, cat: 'Dizayn', title: "Rang tanlash: brendingiz uchun 7 ta oltin qoida", excerpt: "To'g'ri rang palitrasi konversiyani 30% gacha oshirishi mumkin. Mana qanday tanlash kerak.", date: '28 Okt 2026', read: 5, emoji: '🎨', grad: ['#db2777', '#f59e0b'] },
  { id: 3, cat: 'Biznes', title: "Online do'konni 1 kunda ishga tushirish", excerpt: "Click va Payme integratsiyasi bilan to'liq ishlaydigan do'konni qadamma-qadam yaratamiz.", date: '21 Okt 2026', read: 9, emoji: '🛍️', grad: ['#059669', '#0891b2'] },
  { id: 4, cat: 'Dasturlash', title: 'React 19 va NOVA SDK: yangi imkoniyatlar', excerpt: "Server komponentlari va yangi hooklar bilan NOVA SDK ni qanday ishlatish mumkin.", date: '15 Okt 2026', read: 11, emoji: '⚛️', grad: ['#0ea5e9', '#6366f1'] },
  { id: 5, cat: 'Dizayn', title: 'Mobil-birinchi dizayn: nega bu muhim', excerpt: "Foydalanuvchilarning 78% saytlarni telefondan ochadi. Mobil tajribani qanday mukammal qilish mumkin.", date: '9 Okt 2026', read: 6, emoji: '📱', grad: ['#8b5cf6', '#ec4899'] },
  { id: 6, cat: 'AI', title: "Prompt yozish san'ati: AI dan eng yaxshi natija olish", excerpt: "To'g'ri yozilgan bitta jumla soatlab vaqtni tejaydi. Amaliy misollar bilan o'rganamiz.", date: '2 Okt 2026', read: 8, emoji: '✍️', grad: ['#f97316', '#ef4444'] },
  { id: 7, cat: 'Biznes', title: 'SEO asoslari: Google da birinchi sahifaga chiqish', excerpt: "Texnik SEO, kontent va havolalar — NOVA bularning ko'pini avtomatik qiladi, qolganini esa siz.", date: '25 Sen 2026', read: 10, emoji: '📈', grad: ['#14b8a6', '#84cc16'] },
  { id: 8, cat: 'Dasturlash', title: 'Sayt tezligini 2 barobar oshirishning 10 usuli', excerpt: "Rasmlar, shriftlar, kesh va lazy-loading. Lighthouse 100 ballga erishish yo'li.", date: '18 Sen 2026', read: 12, emoji: '⚡', grad: ['#eab308', '#f97316'] },
]

const cats = ['Barchasi', 'AI', 'Dizayn', 'Biznes', 'Dasturlash']

export default function Blog() {
  const [cat, setCat] = useState('Barchasi')
  const [q, setQ] = useState('')

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return posts.filter(
      (p) =>
        (cat === 'Barchasi' || p.cat === cat) &&
        (!term || p.title.toLowerCase().includes(term) || p.excerpt.toLowerCase().includes(term)),
    )
  }, [cat, q])

  const showFeatured = cat === 'Barchasi' && !q
  const featured = posts.find((p) => p.featured)
  const list = showFeatured ? filtered.filter((p) => !p.featured) : filtered

  return (
    <>
      <PageHero eyebrow="Blog" title="G'oyalar, maslahatlar va yangiliklar" crumb="Blog">
        Dizayn, AI, biznes va dasturlash haqida jamoamizdan foydali maqolalar.
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <div className="blog-tools" data-reveal>
            <div className="chips" role="tablist">
              {cats.map((c) => (
                <button key={c} role="tab" aria-selected={cat === c} className={`chip ${cat === c ? 'is-active' : ''}`} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
            <label className="search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" />
              </svg>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Maqola qidirish…" aria-label="Qidirish" />
            </label>
          </div>

          {showFeatured && featured && (
            <article className="featured" data-reveal>
              <div className="featured__cover" style={{ '--g1': featured.grad[0], '--g2': featured.grad[1] }}>
                <span>{featured.emoji}</span>
              </div>
              <div className="featured__body">
                <span className="tag">⭐ Tanlangan · {featured.cat}</span>
                <h2>{featured.title}</h2>
                <p>{featured.excerpt}</p>
                <div className="meta">{featured.date} · {featured.read} daqiqa o'qish</div>
                <span className="readmore">O'qish <Icon name="arrow" size={16} /></span>
              </div>
            </article>
          )}

          {list.length > 0 ? (
            <div className="posts">
              {list.map((p) => (
                <article className="post" key={`${p.id}-${cat}-${q}`}>
                  <div className="post__cover" style={{ '--g1': p.grad[0], '--g2': p.grad[1] }}>
                    <span>{p.emoji}</span>
                  </div>
                  <div className="post__body">
                    <span className="tag">{p.cat}</span>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <div className="meta">{p.date} · {p.read} daqiqa</div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">
              <span>🔍</span>
              <h3>Hech narsa topilmadi</h3>
              <p>Boshqa so'z bilan qidirib ko'ring yoki kategoriyani o'zgartiring.</p>
              <button className="btn btn--ghost" onClick={() => { setQ(''); setCat('Barchasi') }}>Filtrni tozalash</button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
