import { MessageCircle } from 'lucide-react'

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/918358004747?text=Hi%20SIMIS%20Bakery,%20I%20would%20like%20to%20place%20an%20order"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 hover:shadow-xl transition-all duration-300 hover:scale-110 animate-bounce"
      title="Order on WhatsApp"
    >
      <MessageCircle size={32} />
    </a>
  )
}

export default FloatingWhatsApp
