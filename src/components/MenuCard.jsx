import { ShoppingBag } from 'lucide-react'

const MenuCard = ({ name, price, category, description, image }) => {
  const handleOrder = () => {
    const message = `I would like to order ${name} (₹${price})`
    const whatsappLink = `https://wa.me/918358004747?text=${encodeURIComponent(message)}`
    window.open(whatsappLink, '_blank')
  }

  return (
    <div className="group glass-card flex flex-col h-full overflow-hidden hover:shadow-[0_0_25px_rgba(255,107,158,0.2)] transition-all duration-500 rounded-2xl hover:-translate-y-2">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-black/50">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bakery-darkBrown/80 via-transparent to-transparent"></div>
        <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 text-xs uppercase tracking-wider font-medium text-bakery-pink rounded-full">
          {category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow relative z-10 -mt-8">
        <div className="flex-grow">
          <h3 className="text-2xl font-serif text-white mb-2 group-hover:text-bakery-pink transition-colors duration-300 drop-shadow-lg">{name}</h3>
          <p className="text-sm text-gray-400 font-light mb-6 line-clamp-2">{description}</p>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
          <span className="text-2xl font-serif text-bakery-brown drop-shadow-[0_0_10px_rgba(226,184,135,0.4)]">₹{price}</span>
          <button
            onClick={handleOrder}
            className="flex items-center justify-center w-12 h-12 bg-white/5 backdrop-blur-sm border border-white/10 text-bakery-pink hover:bg-bakery-pink hover:text-white transition-all duration-300 rounded-full shadow-[0_0_15px_rgba(255,107,158,0)] hover:shadow-[0_0_20px_rgba(255,107,158,0.5)] hover:border-bakery-pink"
            title="Order Now"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default MenuCard
