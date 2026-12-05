import Navbar from './components/Navbar'
import Hero from './components/Hero'

function App() {
  return (
    <div className="bg-gray-900 text-white">
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  )
}

export default App