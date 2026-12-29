import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { Navbar, Footer } from './components/Sections.jsx'
import Icon from './components/Icon.jsx'
import { useReveal } from './hooks/useReveal.js'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

const titles = {
  '/': 'NOVA — Kelajakni bugun yarating',
  '/about': 'Biz haqimizda — NOVA',
  '/blog': 'Blog — NOVA',
  '/contact': 'Aloqa — NOVA',
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('nova-theme')
    if (saved) return saved
  } catch { /* storage unavailable */ }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function Layout() {
  const { pathname, hash } = useLocation()
  const [theme, setTheme] = useState(getInitialTheme)
  const [progress, setProgress] = useState(0)
  const [toast, setToast] = useState('')
  const toastTimer = useRef()

  useReveal(pathname)

  // Title + scroll position on route change (supports /#section links)
  useEffect(() => {
    document.title = titles[pathname] || 'Sahifa topilmadi — NOVA'
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('nova-theme', theme) } catch { /* ignore */ }
  }, [theme])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    const onMove = (e) => {
      document.documentElement.style.setProperty('--cx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--cy', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const showToast = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 3500)
  }, [])

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="cursor-glow" aria-hidden="true" />
      <Navbar theme={theme} onTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main key={pathname} className="page">
        <Outlet context={{ showToast }} />
      </main>
      <Footer />
      <button
        className={`to-top ${progress > 0.15 ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Yuqoriga"
      >
        <Icon name="up" />
      </button>
      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status">{toast}</div>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="blog" element={<Blog />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
