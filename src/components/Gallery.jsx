const Gallery = () => {
  const galleryItems = [
    { id: 1, title: 'Princess Castle Cake', image: '/images/cake3.png', span: 'col-span-1 md:col-span-2 row-span-2' },
    { id: 2, title: 'MAC Cosmetics Theme', image: '/images/cake2.jpg', span: 'col-span-1' },
    { id: 3, title: 'Golden Pink Anniversary', image: '/images/cake1.jpg', span: 'col-span-1' },
    { id: 4, title: 'Circus Carnival Cake', image: '/images/cake4.jpg', span: 'col-span-1 md:col-span-2' },
    { id: 5, title: 'Inside Our Bakery', image: '/images/shop.jpg', span: 'col-span-1 md:col-span-2' },
  ]

  return (
    <section id="gallery" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-bakery-brown/5 rounded-full blur-[150px] -z-10 animate-blob"></div>
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <p className="text-bakery-pink font-medium tracking-wider text-sm uppercase mb-4 drop-shadow-[0_0_10px_rgba(255,107,158,0.5)]">Portfolio</p>
          <h2 className="text-4xl md:text-6xl font-serif text-white animate-fadeInUp drop-shadow-[0_0_15px_rgba(226,184,135,0.3)]">Our Masterpieces</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
          {galleryItems.map((item, idx) => (
            <div
              key={item.id}
              className={`group overflow-hidden relative cursor-pointer rounded-2xl border border-white/5 shadow-[0_0_15px_rgba(0,0,0,0.5)] ${item.span}`}
              style={{ animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s both` }}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end">
                <div className="p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-2xl font-serif text-white drop-shadow-md">{item.title}</h3>
                  <div className="w-12 h-1 bg-bakery-pink mt-3 shadow-[0_0_10px_rgba(255,107,158,0.8)]"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center glass-card max-w-4xl mx-auto p-12 rounded-3xl">
          <p className="text-xl text-gray-300 font-light mb-8">
            Every celebration deserves a unique centerpiece. Let us create a custom masterpiece for your special day.
          </p>
          <a
            href="https://wa.me/918358004747?text=Hi%20SIMIS%20Bakery,%20I%20would%20like%20to%20order%20a%20custom%20cake"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            Request Custom Order
          </a>
        </div>
      </div>
    </section>
  )
}

export default Gallery
