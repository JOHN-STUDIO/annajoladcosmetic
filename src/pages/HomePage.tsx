import Seo from '../components/ui/Seo'
import Hero from '../components/home/Hero'
import CategoryShowcase from '../components/home/CategoryShowcase'
import HowItWorks from '../components/home/HowItWorks'
import TestimonialsSection from '../components/home/TestimonialsSection'
import FaceCareSection from '../components/home/FaceCareSection'
import PipelineAlumniLogos from '../components/layout/PipelineAlumniLogos'

export default function HomePage() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <CategoryShowcase />
      <HowItWorks />
      <TestimonialsSection />
      <FaceCareSection />
      <PipelineAlumniLogos />
    </>
  )
}
