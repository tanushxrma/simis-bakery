import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ]

  const toggleMenu = () => setIsOpen(!isOpen)

  return (
    <nav className="fixed w-full top-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-bakery-pink/20 border border-bakery-pink/50 flex items-center justify-center shadow-[0_0_10px_rgba(255,107,158,0.2)]">
              <span className="font-serif text-xl text-white font-bold">S</span>
            </div>
            <div>
              <p className="text-xl font-serif text-white tracking-wider drop-shadow-sm">SIMIS</p>
              <p className="text-[10px] text-bakery-pink uppercase tracking-widest font-medium">Artisan Bakery</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white font-medium transition-colors uppercase tracking-widest text-xs relative group"
              >
                {link.name}
                <span className="absolute -bottom-2 left-1/2 w-0 h-px bg-bakery-pink group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Order Button */}
          <div className="hidden md:block">
            <a
              href="https://wa.me/918358004747?text=Hi%20SIMIS%20Bakery,%20I%20would%20like%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-transparent text-white border border-white/20 hover:border-bakery-pink hover:bg-bakery-pink/10 transition-all duration-300 uppercase tracking-widest text-xs font-semibold rounded-full shadow-sm"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden text-white hover:text-bakery-pink transition-colors">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 animate-slideIn">
            <div className="flex flex-col space-y-4 pt-4 border-t border-white/10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray-300 hover:text-white hover:pl-2 font-medium transition-all uppercase tracking-widest text-xs"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="https://wa.me/918358004747?text=Hi%20SIMIS%20Bakery,%20I%20would%20like%20to%20place%20an%20order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-bakery-pink text-white w-full block text-center uppercase tracking-widest text-xs font-semibold rounded-full shadow-sm"
                >
                  Order Now
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
