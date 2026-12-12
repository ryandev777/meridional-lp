import Header from '@/components/layout/Header/Header'
import Footer from '@/components/layout/Footer/Footer'
import Hero from '@/components/sections/Hero/Hero'
import RoomShowcase from '@/components/sections/RoomShowcase/RoomShowcase'
import About from '@/components/sections/About/About'
import ValueProposition from '@/components/sections/ValueProposition/ValueProposition'
import EventFormats from '@/components/sections/EventFormats/EventFormats'
import Structure from '@/components/sections/Structure/Structure'
import Challenges from '@/components/sections/Challenges/Challenges'
import ProposalForm from '@/components/sections/ProposalForm/ProposalForm'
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
        <RoomShowcase />
        <About />
        <ValueProposition />
        <EventFormats />
        <Structure />
        <Challenges />
        <ProposalForm />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
