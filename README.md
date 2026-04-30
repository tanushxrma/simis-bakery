# 🍰 SIMIS Bakery Indore - Modern Responsive Website

A premium, modern, and fully responsive bakery website built with React.js and Tailwind CSS for "SIMIS Bakery Indore" - your trusted bakery with 20+ years of excellence.

## 🌟 Features

### Pages & Sections
- ✅ **Hero Section** - Eye-catching landing with tagline "Freshly Baked Happiness"
- ✅ **About Us** - Story of the bakery with 20+ years experience
- ✅ **Menu Section** - Cards layout with categories (Cakes, Pastries, Desserts)
- ✅ **Gallery** - Beautiful showcase of bakery items
- ✅ **Testimonials** - Customer reviews and ratings
- ✅ **Why Choose Us** - Key selling points
- ✅ **Contact Section** - Phone, address, Google Maps embed
- ✅ **Order CTA** - WhatsApp order button (floating & sticky nav)

### Design Features
- 🎨 **Warm Bakery Colors** - Cream (#FFF8F0), Brown (#8B6F47), Pastel Pink (#F5D5E3)
- ✨ **Smooth Animations** - Fade-in effects, hover animations, scroll animations
- 📱 **Fully Responsive** - Mobile, tablet, and desktop optimized
- 🎯 **Modern Card UI** - Beautiful menu cards with hover effects
- 🌐 **Sticky Navbar** - Always accessible navigation
- 💬 **WhatsApp Integration** - Direct ordering via WhatsApp

### Technical Features
- ⚛️ **React Functional Components** - Modern React patterns
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🚀 **Vite** - Lightning-fast build tool
- 📦 **Reusable Components** - MenuCard, Navbar, Footer, etc.
- 🔄 **Category Filter** - Filter menu by category
- 📍 **Google Maps Embed** - Location map integration
- 🎭 **Custom Animations** - Tailored animations for premium feel

## 📦 Project Structure

```
simis-bakery/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Sticky navigation bar
│   │   ├── Hero.jsx             # Hero section
│   │   ├── About.jsx            # About us section
│   │   ├── Menu.jsx             # Menu with category filter
│   │   ├── MenuCard.jsx         # Individual menu card
│   │   ├── Gallery.jsx          # Gallery section
│   │   ├── Testimonials.jsx     # Customer testimonials
│   │   ├── WhyChooseUs.jsx      # Why choose us section
│   │   ├── Contact.jsx          # Contact section
│   │   ├── Footer.jsx           # Footer
│   │   └── FloatingWhatsApp.jsx # Floating WhatsApp button
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
├── package.json                # Dependencies
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## 📋 Menu Data Included

### Cakes (₹690-₹750)
- Pineapple Cake - ₹690
- Strawberry Cake - ₹730
- Chocolate Truffle Cake - ₹690
- Black Forest Cake - ₹690
- Choco Chips Cake - ₹750

### Pastries (₹95-₹110)
- Pineapple Pastry - ₹95
- Blackforest Pastry - ₹110

### Desserts (₹45-₹80)
- Chocolate Brownie - ₹45
- Butterscotch Pudding - ₹80
- Blueberry Pudding - ₹80

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download this project**
   ```bash
   cd simis-bakery
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
# or
yarn build
```

The optimized files will be in the `dist/` folder.

## 🎨 Color Palette

The bakery uses a warm, inviting color scheme:

- **Primary Brown** - #8B6F47 (Bakery brown)
- **Dark Brown** - #5C4033 (For text)
- **Cream** - #FFF8F0 (Background)
- **Pastel Pink** - #F5D5E3 (Accent)
- **Green** - For WhatsApp button

## 🔧 Customization

### Update Contact Information
Edit `src/components/Navbar.jsx` and `src/components/Contact.jsx`:
- Phone numbers: Replace `919876543210` with actual number
- Address: Update address in Contact section
- Email: Update `info@simisbakery.com` and `orders@simisbakery.com`
- WhatsApp link: Replace phone number in all WhatsApp links

### Modify Menu Items
Edit `src/components/Menu.jsx` - Update the `menuItems` array:
```javascript
const menuItems = [
  { id: 1, name: 'Item Name', price: 100, category: 'Cakes', emoji: '🍰' },
  // Add more items...
]
```

### Change Colors
Edit `tailwind.config.js` - Modify the bakery color scheme:
```javascript
bakery: {
  cream: '#FFF8F0',
  brown: '#8B6F47',
  pink: '#F5D5E3',
  darkBrown: '#5C4033',
}
```

### Add Real Images
Replace emoji placeholders with actual images:
```javascript
// In component files, replace:
<div className="text-9xl">🍰</div>
// With:
<img src="/images/cake.jpg" alt="Cake" className="w-full h-full object-cover" />
```

## 📱 Key Sections Explained

### Hero Section
- Eye-catching headline with CTA buttons
- Animated scroll indicator
- Gradient background

### Menu Section
- Category filtering (All, Cakes, Pastries, Desserts)
- Direct WhatsApp ordering from each item
- Responsive grid layout

### Gallery
- Visual showcase of products
- Hover effects revealing product names
- Custom cake order CTA

### Testimonials
- 5-star ratings
- Customer quotes
- Customer avatars

### Contact Section
- Phone numbers
- Address with map
- Working hours
- Email
- Social media links

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Google Maps** - Location embed

## 📞 WhatsApp Integration

All order buttons link to WhatsApp with pre-filled messages:
```
https://wa.me/919876543210?text=Message
```

Replace `919876543210` with your actual WhatsApp number (with country code).

## 📈 Performance

- ⚡ Lightning-fast with Vite
- 📦 Optimized bundle size
- 🎯 Good SEO structure
- 📱 Mobile-first responsive design

## 🎁 Bonus Features Included

- ✅ Testimonials section with ratings
- ✅ Why Choose Us section
- ✅ Floating WhatsApp button
- ✅ Smooth scroll navigation
- ✅ Newsletter subscription form
- ✅ Social media links
- ✅ Footer with quick links

## 🚀 Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag & drop dist/ folder to Netlify
```

### GitHub Pages
1. Update `vite.config.js` with your repo name
2. `npm run build`
3. Deploy `dist/` folder

## 📝 License

This project is open source and free to use for your bakery.

## 🤝 Support

For customization or integration help, refer to the component files. Each component is well-documented and easy to modify.

## 📸 Features at a Glance

- 📍 10 menu items with real prices
- 🎨 Premium design suitable for business
- 🔄 Category filtering
- 💬 WhatsApp integration
- 🗺️ Google Maps embed
- ⭐ Testimonials & reviews
- 🎯 Why choose us section
- 📱 100% responsive
- ✨ Smooth animations
- 🚀 Fast performance

---

**Freshly Baked Happiness** 🍰

Made with ❤️ for SIMIS Bakery Indore
