import { useState } from 'react'
import MenuCard from './MenuCard'

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  const menuItems = [
    // Premium Custom Cakes
    { id: 1, name: 'Golden Pink Anniversary', price: 1200, category: 'Signature Cakes', description: 'Elegant pink buttercream with golden accents', image: '/images/cake1.jpg' },
    { id: 2, name: 'MAC Cosmetics Theme', price: 1500, category: 'Signature Cakes', description: 'For the makeup lover in your life', image: '/images/cake2.jpg' },
    { id: 3, name: 'Princess Castle', price: 2500, category: 'Signature Cakes', description: '3-tier dream castle for your little princess', image: '/images/cake3.png' },
    { id: 4, name: 'Circus Carnival', price: 1800, category: 'Signature Cakes', description: 'Fun and vibrant circus theme with fondant animals', image: '/images/cake4.jpg' },
    
    // Classic Cakes
    { id: 5, name: 'Black Forest Classic', price: 690, category: 'Classic Cakes', description: 'Traditional recipe with fresh cherries', image: '/images/black_forest_cake.png' },
    { id: 6, name: 'Chocolate Truffle', price: 750, category: 'Classic Cakes', description: 'Rich, dense chocolate decadence', image: '/images/chocolate_truffle_cake.png' },
    
    // Pastries
    { id: 7, name: 'Pineapple Pastry', price: 95, category: 'Pastries', description: 'Light and airy with fresh pineapple bits', image: '/images/pineapple_pastry.png' },
    { id: 8, name: 'Truffle Pastry', price: 110, category: 'Pastries', description: 'Bite-sized chocolate heaven', image: '/images/truffle_pastry.png' },
  ]

  const categories = ['all', 'Signature Cakes', 'Classic Cakes', 'Pastries']

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <section id="menu" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-bakery-pink font-medium tracking-wider text-sm uppercase mb-4 drop-shadow-[0_0_10px_rgba(255,107,158,0.5)]">Our Offerings</p>
          <h2 className="text-4xl md:text-6xl font-serif text-white animate-fadeInUp drop-shadow-[0_0_15px_rgba(226,184,135,0.3)]">Exquisite Menu</h2>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full uppercase tracking-widest text-xs font-medium transition-all duration-500 ${
                activeCategory === cat
                  ? 'bg-bakery-pink text-white shadow-[0_0_15px_rgba(255,107,158,0.4)] border border-transparent'
                  : 'bg-white/5 backdrop-blur-sm text-gray-300 border border-white/10 hover:border-bakery-pink hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both` }}
            >
              <MenuCard
                name={item.name}
                price={item.price}
                category={item.category}
                description={item.description}
                image={item.image}
              />
            </div>
          ))}
        </div>

        {/* No items message */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-400 font-serif">No items in this category</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Menu
