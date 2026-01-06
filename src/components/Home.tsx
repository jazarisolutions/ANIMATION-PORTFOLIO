import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ThreeJSText from './ThreeJSText'
import { scrollToSection } from '../utils/scroll'

gsap.registerPlugin(ScrollTrigger)

const Home = () => {
  const heroLeftRef = useRef<HTMLDivElement>(null)
  const heroSubtextRef = useRef<HTMLParagraphElement>(null)
  const ctaButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (heroLeftRef.current) {
      gsap.fromTo(heroLeftRef.current, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.3 }
      )
    }

    if (heroSubtextRef.current) {
      gsap.fromTo(heroSubtextRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.8 }
      )
    }

    if (ctaButtonRef.current) {
      gsap.fromTo(ctaButtonRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1.2 }
      )
    }

    // Kinetic typography on scroll
    ScrollTrigger.create({
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress
        if (progress > 0.3) {
          gsap.to('.hero-title', {
            scale: 1 + progress * 0.1,
            y: progress * 50,
            duration: 0.3
          })
        }
      }
    })
  }, [])

  const scrollToServices = () => {
    scrollToSection('services')
  }

  return (
    <section id="home" className="hero-section min-h-screen flex items-center justify-center relative px-8 py-32 overflow-hidden">
      {/* Background with blurred text */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-dark to-bg-darker">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-orbitron font-black text-neon/5 blur-[40px] opacity-60 tracking-[0.5em] pointer-events-none whitespace-nowrap">
          JAZARI SOLUTION
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-orbitron font-black text-neon/8 blur-[20px] opacity-40 tracking-[0.3em] pointer-events-none whitespace-nowrap">
          JAZARI SOLUTION
        </div>
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left Side */}
        <div ref={heroLeftRef} className="opacity-0">
          <h1 className="hero-title font-orbitron text-6xl lg:text-8xl font-black text-neon text-shadow-neon tracking-wider mb-6 leading-tight">
            <span className="block">JAZARI</span>
            <span className="block">SOLUTION</span>
          </h1>
          <p ref={heroSubtextRef} className="text-xl text-text-secondary mb-10 leading-relaxed opacity-0">
            Digital solutions for marketing, data, design, and full-stack web development
          </p>
          <button
            ref={ctaButtonRef}
            onClick={scrollToServices}
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-neon/20 to-neon/5 border-2 border-neon/20 rounded-full text-neon text-lg font-semibold cursor-pointer transition-all duration-400 backdrop-blur-sm relative overflow-hidden group opacity-0 hover:border-neon hover:shadow-neon-intense hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-neon/30 hover:to-neon/10"
          >
            <span>Explore Services</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="group-hover:translate-x-1 transition-transform">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-neon/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></span>
          </button>
        </div>

        {/* Right Side - 3D Animation */}
        <div className="h-[500px] relative opacity-0">
          <ThreeJSText />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-8 h-12 border-2 border-neon rounded-full relative shadow-neon">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-3 bg-neon rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  )
}

export default Home

