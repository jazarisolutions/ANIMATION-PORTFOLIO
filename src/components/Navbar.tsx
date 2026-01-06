import { useState, useEffect } from 'react'
import { scrollToSection as scrollTo } from '../utils/scroll'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (id: string) => {
    scrollTo(id)
    setIsMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-8 py-6 transition-all duration-300 ${
      scrolled ? 'bg-bg-dark/95 shadow-neon' : 'bg-bg-dark/70'
    } backdrop-blur-glass border-b border-neon/20`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="font-orbitron text-2xl font-bold text-neon text-shadow-neon tracking-wider">
          JAZARI SOLUTION
        </div>
        
        <ul className={`hidden md:flex gap-10 list-none ${
          isMenuOpen ? 'flex flex-col absolute top-full left-0 w-full bg-bg-dark/98 p-8' : ''
        }`}>
          {['Home', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.toLowerCase())
                }}
                className="text-text-secondary font-medium hover:text-neon transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className={`w-6 h-0.5 bg-neon transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-neon transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-neon transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar

