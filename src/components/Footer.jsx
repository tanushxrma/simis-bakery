const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#050505] text-white border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-bakery-pink/5 rounded-full blur-[100px] -z-10 animate-blob"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 relative z-10">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 rounded-full bg-bakery-pink/20 border border-bakery-pink/50 flex items-center justify-center shadow-[0_0_15px_rgba(255,107,158,0.2)]">
                <span className="font-serif text-2xl text-white font-bold">S</span>
              </div>
              <div>
                <p className="text-2xl font-serif tracking-wider">SIMIS</p>
                <p className="text-xs text-bakery-pink uppercase tracking-widest font-medium">Artisan Bakery</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Crafting exquisite cakes and desserts in Indore for over two decades. Where every bite is a celebration.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3 text-gray-400 font-light text-sm">
              <li>
                <a href="#home" className="hover:text-bakery-pink transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-px bg-bakery-pink group-hover:w-4 transition-all duration-300"></span>
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-bakery-pink transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-px bg-bakery-pink group-hover:w-4 transition-all duration-300"></span>
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-bakery-pink transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-px bg-bakery-pink group-hover:w-4 transition-all duration-300"></span>
                  About Us
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-bakery-pink transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-px bg-bakery-pink group-hover:w-4 transition-all duration-300"></span>
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 font-light text-sm">
              <li>
                <a href="tel:+918358004747" className="hover:text-bakery-pink transition-colors block">
                  +91 8358004747
                </a>
              </li>
              <li>
                <a href="mailto:hello@simisbakery.com" className="hover:text-bakery-pink transition-colors block">
                  hello@simisbakery.com
                </a>
              </li>
              <li className="leading-relaxed">
                295 Vijay Nagar, B.G, Scheme No 54,<br />
                Indore, MP 452010
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-white">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6 font-light leading-relaxed">
              Subscribe to receive updates on our latest creations and seasonal specials.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="px-5 py-3 rounded-md bg-white/5 border border-white/10 text-white focus:outline-none focus:border-bakery-pink transition-colors font-light text-sm"
              />
              <button className="px-5 py-3 bg-bakery-pink text-white rounded-md hover:bg-white hover:text-bakery-pink transition-colors font-semibold tracking-wider uppercase text-xs">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs font-light tracking-wide uppercase">
          <p>© {currentYear} SIMIS Bakery. Designed with precision.</p>
          <div className="flex gap-6 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
