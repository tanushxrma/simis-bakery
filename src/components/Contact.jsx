import { Phone, MapPin, Clock, Mail } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="section-padding overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-bakery-pink/20 rounded-full blur-[100px] -translate-y-1/2 -z-10 animate-blob" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-bakery-brown/10 rounded-full blur-[120px] -z-10 animate-blob" style={{ animationDelay: '3s' }}></div>

      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <p className="text-bakery-pink font-medium tracking-wider text-sm uppercase mb-4 drop-shadow-[0_0_10px_rgba(255,107,158,0.5)]">Reach Out</p>
          <h2 className="section-title mb-0">Get in Touch</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Contact Info */}
          <div className="space-y-10 animate-fadeInUp">
            <div className="flex gap-6 items-start group">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-bakery-pink/20 group-hover:border-bakery-pink/50 transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(255,107,158,0.3)]">
                <Phone className="text-bakery-brown group-hover:text-bakery-pink transition-colors duration-500" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-white text-2xl mb-2">
                  Phone
                </h3>
                <p className="text-gray-400 font-light text-lg">+91 8358004747</p>
                <p className="text-gray-400 font-light text-lg">+91 8358004747</p>
              </div>
            </div>

            <div className="flex gap-6 items-start group">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-bakery-pink/20 group-hover:border-bakery-pink/50 transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(255,107,158,0.3)]">
                <MapPin className="text-bakery-brown group-hover:text-bakery-pink transition-colors duration-500" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-white text-2xl mb-2">
                  Location
                </h3>
                <p className="text-gray-400 font-light text-lg leading-relaxed mb-3">
                  295 Vijay Nagar, B.G, Scheme No 54,<br />
                  Indore, Madhya Pradesh 452010
                </p>
                <a 
                  href="https://maps.app.goo.gl/rvUkqeakzFjNpQnY7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-bakery-pink hover:text-white transition-colors duration-300 font-medium text-sm tracking-wider uppercase"
                >
                  View on Google Maps <span className="ml-2">→</span>
                </a>
              </div>
            </div>

            <div className="flex gap-6 items-start group">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-bakery-pink/20 group-hover:border-bakery-pink/50 transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(255,107,158,0.3)]">
                <Clock className="text-bakery-brown group-hover:text-bakery-pink transition-colors duration-500" size={24} />
              </div>
              <div>
                <h3 className="font-serif text-white text-2xl mb-2">
                  Working Hours
                </h3>
                <p className="text-gray-400 font-light text-lg leading-relaxed">
                  Mon - Sat: 9:00 AM - 9:00 PM<br />
                  Sunday: 10:00 AM - 8:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Aesthetic Map / CTA Card */}
          <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('/images/shop.jpg')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-700 mix-blend-luminosity"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-bakery-darkBrown via-bakery-darkBrown/80 to-transparent"></div>
              
              <div className="relative z-10 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                <MapPin className="text-bakery-pink w-16 h-16 mb-6 drop-shadow-[0_0_15px_rgba(255,107,158,0.5)]" />
                <h3 className="text-3xl font-serif text-white mb-4">Visit Our Bakery</h3>
                <p className="text-gray-300 font-light mb-8 max-w-sm">
                  Experience the aroma of freshly baked goods and pick up your favorite treats in person.
                </p>
                <a
                  href="https://maps.app.goo.gl/rvUkqeakzFjNpQnY7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Order CTA */}
            <div className="mt-8 text-center">
              <a
                href="https://wa.me/918358004747?text=Hi%20SIMIS%20Bakery,%20I%20would%20like%20to%20place%20an%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full block"
              >
                Or Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
