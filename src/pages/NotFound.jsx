import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="hero__glow hero__glow--a" />
      <div className="container">
        <h1 className="gradient-text">404</h1>
        <h2>Bu sahifa koinotda adashib qoldi 🪐</h2>
        <p>Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.</p>
        <Link to="/" className="btn btn--primary btn--lg">
          Bosh sahifaga qaytish <Icon name="arrow" size={18} />
        </Link>
      </div>
    </section>
  )
}
