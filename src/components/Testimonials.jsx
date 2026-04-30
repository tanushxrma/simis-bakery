import { Star } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Singh',
      role: 'Customer',
      text: 'SIMIS Bakery made my wedding day even sweeter! The custom cake was absolutely divine.',
      rating: 5,
      emoji: '👩‍🦰',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      name: 'Rajesh Patel',
      role: 'Regular Customer',
      text: 'Best pastries in Indore! Fresh, delicious, and reasonably priced. I visit every weekend.',
      rating: 5,
      emoji: '👨‍💼',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      name: 'Anjali Verma',
      role: 'Customer',
      text: 'The chocolate truffle cake is to die for. Their attention to detail is incredible!',
      rating: 5,
      emoji: '👩‍🦱',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    },
  ]

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-bakery-brown/10 rounded-full blur-[150px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <p className="text-bakery-pink font-medium tracking-wider text-sm uppercase mb-4 drop-shadow-[0_0_10px_rgba(255,107,158,0.5)]">Reviews</p>
          <h2 className="text-4xl md:text-6xl font-serif text-white animate-fadeInUp drop-shadow-[0_0_15px_rgba(226,184,135,0.3)]">What Customers Love</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-8 hover:shadow-[0_0_20px_rgba(255,107,158,0.15)] transition-all duration-500 hover:-translate-y-2 group"
              style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.15}s both` }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-bakery-brown fill-bakery-brown drop-shadow-[0_0_5px_rgba(226,184,135,0.8)]" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 mb-8 italic leading-relaxed font-light">"{testimonial.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-4 border-t border-white/10 pt-4 mt-auto">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-bakery-pink/30 group-hover:border-bakery-pink transition-colors">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-serif text-lg text-white group-hover:text-bakery-pink transition-colors drop-shadow-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
