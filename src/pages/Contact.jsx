import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import Icon from '../components/Icon.jsx'

const info = [
  ['📍', 'Manzil', "Toshkent sh., Amir Temur ko'chasi 108, IT Park"],
  ['📞', 'Telefon', '+998 71 200 00 00'],
  ['✉️', 'Email', 'salom@nova.uz'],
  ['🕘', 'Ish vaqti', 'Du–Ju, 09:00 – 18:00'],
]

const topics = ['Umumiy savol', 'Narxlar', 'Texnik yordam', 'Hamkorlik']
const empty = { name: '', email: '', phone: '', topic: topics[0], message: '' }

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Ismingizni kiriting'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "To'g'ri email kiriting"
  if (f.phone && !/^[+\d\s()-]{7,}$/.test(f.phone)) e.phone = "Telefon raqam noto'g'ri"
  if (f.message.trim().length < 10) e.message = 'Xabar kamida 10 ta belgidan iborat bo\'lsin'
  return e
}

export default function Contact() {
  const { showToast } = useOutletContext()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    if (errors[k]) setErrors({ ...errors, [k]: undefined })
  }

  const submit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setForm(empty)
      showToast(`✅ Rahmat, ${form.name.split(' ')[0]}! Tez orada javob beramiz.`)
    }, 1300)
  }

  const field = (k, label, props = {}) => (
    <label className={`field ${errors[k] ? 'has-error' : ''}`}>
      <span>{label}</span>
      <input value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <small>{errors[k]}</small>}
    </label>
  )

  return (
    <>
      <PageHero eyebrow="Aloqa" title="Keling, gaplashamiz" crumb="Aloqa">
        Savolingiz, taklifingiz yoki g'oyangiz bormi? Jamoamiz odatda 2 soat ichida javob beradi.
      </PageHero>

      <section className="section section--tight">
        <div className="container contact">
          <form className="contact__form card" onSubmit={submit} noValidate data-reveal>
            <h2>Xabar yuboring</h2>
            <div className="field-row">
              {field('name', 'Ismingiz *', { placeholder: 'Ali Valiyev', autoComplete: 'name' })}
              {field('email', 'Email *', { type: 'email', placeholder: 'ali@mail.uz', autoComplete: 'email' })}
            </div>
            {field('phone', 'Telefon', { type: 'tel', placeholder: '+998 90 123 45 67', autoComplete: 'tel' })}
            <div className="field">
              <span>Mavzu</span>
              <div className="chips">
                {topics.map((t) => (
                  <button type="button" key={t} className={`chip ${form.topic === t ? 'is-active' : ''}`} onClick={() => setForm({ ...form, topic: t })}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <label className={`field ${errors.message ? 'has-error' : ''}`}>
              <span>Xabar *</span>
              <textarea rows="5" maxLength={500} value={form.message} onChange={set('message')} placeholder="Loyihangiz haqida yozing…" aria-invalid={!!errors.message} />
              <em className="counter">{form.message.length}/500</em>
              {errors.message && <small>{errors.message}</small>}
            </label>
            <button className="btn btn--primary btn--lg btn--block" disabled={sending}>
              {sending ? <span className="spinner" /> : <>Yuborish <Icon name="arrow" size={18} /></>}
            </button>
          </form>

          <aside className="contact__side">
            {info.map(([emoji, label, value], i) => (
              <div className="info card" key={label} data-reveal style={{ '--d': `${i * 70}ms` }}>
                <span className="info__icon">{emoji}</span>
                <div>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
              </div>
            ))}
            <div className="map card" data-reveal style={{ '--d': '280ms' }} aria-label="Xarita">
              <div className="map__grid" />
              <div className="map__pin">
                <span />
              </div>
              <div className="map__label">NOVA HQ · IT Park</div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
