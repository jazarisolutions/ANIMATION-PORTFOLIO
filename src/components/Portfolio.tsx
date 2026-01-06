import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    category: 'EVENTS',
    title: 'College Event Management System',
    badge: 'Full-stack Web App',
    description: 'Full-stack web application for event listing, student registration, and admin management.',
    features: [
      'Event listing',
      'Student registration',
      'Admin management'
    ]
  },
  {
    category: 'FOOD',
    title: 'Biriyani Shop Management System',
    badge: 'Restaurant Solution',
    description: 'Full-stack application for menu display, order management, billing, and customer handling.',
    features: [
      'Menu display',
      'Order management',
      'Billing & customer handling'
    ]
  },
  {
    category: 'APPLICATION',
    title: 'Quiz Game Application',
    badge: 'Interactive System',
    description: 'Full-stack interactive quiz system with questions, scoring, timer, and result tracking.',
    features: [
      'Interactive quiz system',
      'Timer & scoring',
      'Results tracking'
    ]
  }
]

const Portfolio = () => {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards = document.querySelectorAll('.portfolio-card')
    cards.forEach((card, index) => {
      gsap.fromTo(card,
        { opacity: 0, y: 80, rotationX: -20 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          },
          delay: index * 0.15
        }
      )
    })
  }, [])

  return (
    <section id="portfolio" ref={sectionRef} className="py-24 px-8 bg-gradient-to-b from-bg-dark/80 to-bg-dark">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl lg:text-5xl font-extrabold text-neon text-shadow-neon mb-4 tracking-wider">
            Our Portfolio
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-neon to-transparent mx-auto shadow-neon"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {projects.map((project, index) => (
            <div
              key={index}
              className="portfolio-card h-96 relative opacity-0"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="card-inner w-full h-full relative" style={{ transformStyle: 'preserve-3d', transition: 'transform 0.6s' }}>
                {/* Front */}
                <div className="card-front absolute inset-0 glass-effect rounded-3xl p-8 flex flex-col justify-center backface-hidden">
                  <div className="font-orbitron text-sm font-semibold text-neon uppercase tracking-wider mb-4 opacity-80">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold text-text-primary mb-4 leading-tight">{project.title}</h3>
                  <span className="inline-block px-4 py-2 bg-neon/20 border border-neon/20 rounded-full text-neon text-sm font-semibold mt-4">
                    {project.badge}
                  </span>
                </div>

                {/* Back */}
                <div
                  className="card-back absolute inset-0 bg-gradient-to-br from-neon/15 to-neon/5 rounded-3xl p-8 flex flex-col justify-center backface-hidden"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <h4 className="text-xl font-bold text-neon mb-3 font-orbitron">{project.title}</h4>
                  <p className="text-text-secondary mb-6 leading-relaxed">{project.description}</p>
                  <ul className="list-none space-y-3">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="text-text-secondary relative pl-6 before:content-['▸'] before:absolute before:left-0 before:text-neon">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .portfolio-card:hover .card-inner {
          transform: rotateY(180deg);
        }
      `}</style>
    </section>
  )
}

export default Portfolio

