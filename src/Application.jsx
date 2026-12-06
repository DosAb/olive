import Nav from './sections/Nav'
import Hero from './sections/Hero'
import Story from './sections/Story'
import Quality from './sections/Quality'
import Sizes from './sections/Sizes'
import Uses from './sections/Uses'
import Faq from './sections/Faq'
import Trade from './sections/Trade'
import Footer from './sections/Footer'

export default function Application() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <Story />
        <Quality />
        <Sizes />
        <Uses />
        <Faq />
        <Trade />
      </main>
      <Footer />
    </div>
  )
}
