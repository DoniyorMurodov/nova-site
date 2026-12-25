import { Hero, Brands, Features, Process, Pricing, Testimonials, FAQ, CTA } from '../components/Sections.jsx'
import { useOutletContext } from 'react-router-dom'

export default function Home() {
  const { showToast } = useOutletContext()
  return (
    <>
      <Hero />
      <Brands />
      <Features />
      <Process />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA onToast={showToast} />
    </>
  )
}
