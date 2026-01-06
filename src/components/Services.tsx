import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: '🌐',
    title: 'Website Creation',
    description: 'Professional business websites using Wix and WordPress, designed to showcase your business online clearly and effectively.'
  },
  {
    icon: '📱',
    title: 'Instagram Page Handling',
    description: 'Complete Instagram business page setup and basic management to improve online visibility.'
  },
  {
    icon: '🎨',
    title: 'Poster Design (Canva)',
    description: 'Attractive posters for offers, promotions, and festivals to engage customers.'
  },
  {
    icon: '✍️',
    title: 'Content Writing',
    description: 'Simple and clear content including captions, poster text, and business descriptions.'
  },
  {
    icon: '🎬',
    title: 'Reels & Short Video Editing',
    description: 'Basic Instagram reels and short promotional videos for better reach.'
  },
  {
    icon: '📍',
    title: 'Google My Business Setup',
    description: 'Google Map listing setup to help local customers find your business easily.'
  },
  {
    icon: '💬',
    title: 'WhatsApp Business Setup',
    description: 'Professional WhatsApp Business profile with auto-reply and catalog setup.'
  },
  {
    icon: '📇',
    title: 'Visiting Card & Flyer Design',
    description: 'Clean and professional visiting cards and flyers (digital & print-ready).'
  },
  {
    icon: '📊',
    title: 'Simple Data Entry & Excel Work',
    description: 'Accurate data entry and basic Excel work for office and business records.'
  }
]

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)
  const servicesHeaderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animate about section
    if (aboutRef.current) {
      gsap.fromTo(aboutRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }

    // Animate services header
    if (servicesHeaderRef.current) {
      gsap.fromTo(servicesHeaderRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: servicesHeaderRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }

    // Animate service cards
    const cards = document.querySelectorAll('.service-card')
    cards.forEach((card, index) => {
      gsap.fromTo(card,
        { opacity: 0, y: 50, rotationY: -15 },
        {
          opacity: 1,
          y: 0,
          rotationY: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          },
          delay: index * 0.1
        }
      )
    })
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-24 px-8 bg-gradient-to-b from-bg-dark to-bg-dark/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl lg:text-5xl font-extrabold text-neon text-shadow-neon mb-4 tracking-wider">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-neon to-transparent mx-auto shadow-neon"></div>
        </div>

        <div ref={aboutRef} className="max-w-4xl mx-auto mb-12 p-8 glass-effect rounded-3xl shadow-glass opacity-0">
          <p className="text-lg text-text-secondary leading-relaxed">
            <strong className="text-neon text-xl block mb-4">About Jazari Solutions</strong>
            Jazari Solutions is a modern digital service company focused on helping small and growing businesses build a strong online presence.
            We deliver simple, affordable, and reliable solutions that help businesses grow digitally and manage their work efficiently.
            Our goal is to provide smart digital support with clear communication and quality service.
          </p>
        </div>

        <div ref={servicesHeaderRef} className="text-center mb-12 opacity-0">
          <h3 className="font-orbitron text-2xl lg:text-4xl font-bold text-neon text-shadow-neon tracking-wider">
            JAZARI SOLUTIONS – OUR SERVICES
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card glass-effect rounded-3xl p-8 transition-all duration-400 cursor-pointer opacity-0 hover:-translate-y-2 hover:scale-105 hover:shadow-neon-intense hover:border-neon group"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-neon mb-3 font-orbitron">{service.title}</h3>
              <p className="text-text-secondary leading-relaxed">{service.description}</p>
              <div className="absolute inset-0 bg-gradient-to-br from-neon/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

