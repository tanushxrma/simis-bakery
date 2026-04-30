import { ChevronDown } from 'lucide-react'

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen pt-24 pb-12 flex items-center relative overflow-hidden"
    >
      {/* Decorative Blurs */}
      <div className="absolute top-20 right-20 w-[400px] h-[400px] bg-bakery-pink/20 rounded-full blur-[120px] -z-10 animate-blob"></div>
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-bakery-brown/10 rounded-full blur-[150px] -z-10 animate-blob" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid md:grid-cols-2 gap-12 items-center z-10 relative">
        {/* Hero Content */}
        <div className="space-y-8 animate-fadeInUp z-10">
          <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
            <p className="text-bakery-pink font-medium tracking-wider text-sm uppercase">Est. 2003</p>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight">
            Artisan<br />
            <span className="italic text-bakery-brown drop-shadow-[0_0_15px_rgba(226,184,135,0.4)]">Baking</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light max-w-lg leading-relaxed">
            Premium crafted cakes and desserts in Indore. Where every bite is a masterpiece of taste and design.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 pt-4">
            <a
              href="https://wa.me/918358004747?text=Hi%20SIMIS%20Bakery,%20I%20would%20like%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Order Now
            </a>
            <a href="#menu" className="btn-secondary inline-flex items-center justify-center">
              View Menu
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
          <div className="absolute inset-0 bg-bakery-pink/20 translate-x-6 translate-y-6 rounded-t-full rounded-b-3xl blur-2xl"></div>
          <div className="relative h-[600px] w-full rounded-t-full rounded-b-3xl overflow-hidden shadow-[0_0_30px_rgba(255,107,158,0.2)] border border-white/10">
            <img 
              src="/images/cake1.jpg" 
              alt="Premium Custom Cake" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 opacity-90 hover:opacity-100" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bakery-darkBrown/60 to-transparent"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block z-10">
        <a href="#about" className="text-bakery-pink hover:text-white transition-colors drop-shadow-[0_0_10px_rgba(255,107,158,0.5)]">
          <ChevronDown size={32} />
        </a>
      </div>
    </section>
  )
}

export default Hero
