import { Award, Heart, Sparkles } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Award,
      title: '20+ Years',
      description: 'Serving Indore with premium baked goods',
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every item crafted with passion and care',
    },
    {
      icon: Sparkles,
      title: 'Premium Quality',
      description: 'Only finest ingredients, no compromises',
    },
  ]

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-bakery-pink/5 -skew-x-12 transform origin-top hidden lg:block blur-3xl"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image */}
          <div className="animate-fadeInUp relative">
            <div className="absolute inset-0 border border-bakery-pink/30 translate-x-6 translate-y-6 rounded-3xl -z-10 shadow-[0_0_30px_rgba(255,107,158,0.15)]"></div>
            <div className="glass-card rounded-3xl overflow-hidden shadow-xl aspect-[4/5] w-full p-2">
              <img src="/images/shop.jpg" alt="Simi's Bakery Interior" className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-700 opacity-90 hover:opacity-100" />
            </div>
          </div>

          {/* Text */}
          <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <p className="text-bakery-pink font-medium tracking-wider text-sm uppercase mb-4 drop-shadow-[0_0_10px_rgba(255,107,158,0.5)]">Our Heritage</p>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8 leading-tight">
              A Sweet Legacy <br/><span className="italic text-bakery-brown">Since 2003</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-300 font-light leading-relaxed">
              <p>
                SIMIS Bakery began as a small family business with a dream to bring joy through exceptional baked goods. 
                For over 20 years, we've been Indore's trusted name for premium cakes, pastries, and desserts.
              </p>
              <p>
                We believe in using only the finest ingredients, traditional baking methods combined with modern innovation, 
                and treating every customer like family. From birthdays to celebrations, we're there to make your moments sweeter.
              </p>
            </div>
            <div className="mt-10">
              <a href="#menu" className="btn-primary inline-block">
                Discover Our Menu
              </a>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 border-t border-white/10 pt-16">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="group p-8 text-center hover:-translate-y-2 transition-transform duration-500 glass-card rounded-2xl"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover:bg-bakery-pink/20 group-hover:border-bakery-pink/50 transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(255,107,158,0.3)]">
                  <Icon className="w-8 h-8 text-bakery-brown group-hover:text-bakery-pink transition-colors duration-500" />
                </div>
                <h4 className="text-xl font-serif font-semibold text-white mb-3">
                  {feature.title}
                </h4>
                <p className="text-gray-400 font-light">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
