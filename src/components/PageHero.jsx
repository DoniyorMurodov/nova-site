import { Link } from 'react-router-dom'

// Shared header for inner pages: breadcrumb, eyebrow, title, subtitle.
export default function PageHero({ eyebrow, title, children, crumb }) {
  return (
    <section className="page-hero">
      <div className="hero__glow hero__glow--a" />
      <div className="hero__glow hero__glow--b" />
      <div className="container page-hero__inner">
        <nav className="crumbs" aria-label="Breadcrumb" data-reveal>
          <Link to="/">Bosh sahifa</Link>
          <span>/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <span className="eyebrow" data-reveal style={{ '--d': '60ms' }}>{eyebrow}</span>
        <h1 data-reveal style={{ '--d': '120ms' }}>{title}</h1>
        {children && (
          <p data-reveal style={{ '--d': '180ms' }}>
            {children}
          </p>
        )}
      </div>
    </section>
  )
}
