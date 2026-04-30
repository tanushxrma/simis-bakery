import { CheckCircle } from 'lucide-react'

const WhyChooseUs = () => {
  const reasons = [
    {
      title: 'Premium Ingredients',
      description: 'Only the finest ingredients imported and sourced locally',
      emoji: '✨',
      icon: '🌟'
    },
    {
      title: 'Expert Bakers',
      description: 'Certified bakers with decades of combined experience',
      emoji: '👨‍🍳',
      icon: '👨‍🍳'
    },
    {
      title: 'Fast Delivery',
      description: 'Same-day delivery available in Indore city',
      emoji: '🚚',
      icon: '🚚'
    },
    {
      title: 'Custom Orders',
      description: 'Design your dream cake just the way you want',
      emoji: '🎨',
      icon: '🎨'
    },
    {
      title: 'Affordable Pricing',
      description: 'Premium quality at reasonable prices',
      emoji: '💰',
      icon: '💰'
    },
    {
      title: 'Hygiene & Quality',
      description: 'Certified kitchen with strict quality standards',
      emoji: '🏥',
      icon: '✅'
    },
  ]

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1/3 h-full bg-bakery-pink/5 skew-x-12 transform origin-top hidden lg:block blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <p className="text-bakery-pink font-medium tracking-wider text-sm uppercase mb-4 drop-shadow-[0_0_10px_rgba(255,107,158,0.5)]">Our Promise</p>
          <h2 className="text-4xl md:text-6xl font-serif text-white animate-fadeInUp drop-shadow-[0_0_15px_rgba(226,184,135,0.3)]">Why Choose SIMIS?</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="flex gap-6 p-8 glass-card rounded-2xl hover:shadow-[0_0_20px_rgba(255,107,158,0.15)] hover:border-bakery-pink/30 hover:-translate-y-2 transition-all duration-500 group"
              style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both` }}
            >
              <div className="text-4xl flex-shrink-0 bg-white/5 w-16 h-16 rounded-full flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                <span className="drop-shadow-lg">{reason.icon}</span>
              </div>
              <div>
                <h3 className="text-xl font-serif text-white mb-2 group-hover:text-bakery-pink transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <h3 className="text-2xl md:text-3xl font-serif text-white mb-8">
            Ready to taste the difference?
          </h3>
          <a
            href="https://wa.me/918358004747?text=Hi%20SIMIS%20Bakery,%20I%20would%20like%20to%20place%20an%20order"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block text-base"
          >
            Order Your Favorite Now
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
