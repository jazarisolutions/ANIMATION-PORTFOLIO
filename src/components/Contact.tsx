import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' })
  const infoItemsRef = useRef<HTMLDivElement[]>([])
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animate info items
    infoItemsRef.current.forEach((item, index) => {
      if (item) {
        gsap.fromTo(item,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            },
            delay: index * 0.1
          }
        )
      }
    })

    // Animate form
    if (formRef.current) {
      gsap.fromTo(formRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', phone: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-24 px-8 bg-gradient-to-b from-bg-dark to-bg-darker">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl lg:text-5xl font-extrabold text-neon text-shadow-neon mb-4 tracking-wider">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-neon to-transparent mx-auto shadow-neon"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Side - Contact Info */}
          <div className="flex flex-col gap-8">
            <div
              ref={(el) => { if (el) infoItemsRef.current[0] = el }}
              className="glass-effect rounded-3xl p-8 flex gap-6 transition-all duration-300 hover:translate-x-2 hover:shadow-neon hover:border-neon opacity-0"
            >
              <div className="text-4xl">📍</div>
              <div>
                <h4 className="text-xl font-bold text-neon mb-2 font-orbitron">Location</h4>
                <p className="text-text-secondary">Available Worldwide</p>
              </div>
            </div>

            <div
              ref={(el) => { if (el) infoItemsRef.current[1] = el }}
              className="glass-effect rounded-3xl p-8 flex gap-6 transition-all duration-300 hover:translate-x-2 hover:shadow-neon hover:border-neon opacity-0"
            >
              <div className="text-4xl">📧</div>
              <div>
                <h4 className="text-xl font-bold text-neon mb-2 font-orbitron">Email</h4>
                <p className="text-text-secondary">contact@jazarisolution.com</p>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div ref={formRef} className="glass-effect rounded-3xl p-10 opacity-0">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className="w-full px-5 py-4 bg-neon/5 border-2 border-neon/20 rounded-xl text-text-primary text-base font-inter outline-none transition-all duration-300 focus:border-neon focus:shadow-neon focus:bg-neon/10"
                />
                <label
                  htmlFor="name"
                  className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                    formData.name
                      ? 'top-2 text-sm text-neon bg-glass px-2'
                      : 'top-4 text-text-muted'
                  }`}
                >
                  Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  required
                  className="w-full px-5 py-4 bg-neon/5 border-2 border-neon/20 rounded-xl text-text-primary text-base font-inter outline-none transition-all duration-300 focus:border-neon focus:shadow-neon focus:bg-neon/10"
                />
                <label
                  htmlFor="phone"
                  className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                    formData.phone
                      ? 'top-2 text-sm text-neon bg-glass px-2'
                      : 'top-4 text-text-muted'
                  }`}
                >
                  Phone
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows={5}
                  required
                  className="w-full px-5 py-4 bg-neon/5 border-2 border-neon/20 rounded-xl text-text-primary text-base font-inter outline-none transition-all duration-300 focus:border-neon focus:shadow-neon focus:bg-neon/10 resize-y min-h-[120px]"
                />
                <label
                  htmlFor="message"
                  className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                    formData.message
                      ? 'top-2 text-sm text-neon bg-glass px-2'
                      : 'top-4 text-text-muted'
                  }`}
                >
                  Message
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-neon/20 to-neon/5 border-2 border-neon/20 rounded-full text-neon text-lg font-semibold cursor-pointer transition-all duration-400 backdrop-blur-sm relative overflow-hidden group hover:border-neon hover:shadow-neon-intense hover:-translate-y-0.5 hover:bg-gradient-to-r hover:from-neon/30 hover:to-neon/10"
              >
                <span>Send Message</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="group-hover:translate-x-1 transition-transform">
                  <path d="M2.5 17.5L17.5 2.5M17.5 2.5H7.5M17.5 2.5V12.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-neon/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500"></span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

