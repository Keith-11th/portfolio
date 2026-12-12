import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import BackToTop from './components/BackToTop'

function App() {
  return (
    <div className="relative text-white">
      <Background />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Reveal><About /></Reveal>
          <Reveal><Skills /></Reveal>
          <Reveal><Projects /></Reveal>
          <Reveal><Contact /></Reveal>
        </main>
        <Footer />
      </div>
      <BackToTop />
    </div>
  )
}

export default App
