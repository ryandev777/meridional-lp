import Header from '@/components/layout/Header/Header'
import Footer from '@/components/layout/Footer/Footer'
import Hero from '@/components/sections/Hero/Hero'
import EventMarquee from '@/components/sections/EventMarquee/EventMarquee'
import RoomFinder from '@/components/sections/RoomFinder/RoomFinder'
import Features from '@/components/sections/Features/Features'
import About from '@/components/sections/About/About'
import Testimonials from '@/components/sections/Testimonials/Testimonials'
import Contact from '@/components/sections/Contact/Contact'
import WhatsAppFab from '@/components/ui/WhatsAppFab/WhatsAppFab'

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <EventMarquee />
        <RoomFinder />
        <Features />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
