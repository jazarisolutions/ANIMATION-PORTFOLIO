import Navbar from './components/Navbar'
import Home from './components/Home'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useBeastMode } from './hooks/useBeastMode'

function App() {
  const { beastMode } = useBeastMode()

  return (
    <div className={`min-h-screen bg-bg-dark ${beastMode ? 'beast-mode' : ''}`}>
      <Navbar />
      <Home />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

