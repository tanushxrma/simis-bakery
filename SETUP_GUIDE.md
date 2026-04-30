# 🍰 SIMIS Bakery Website - Setup Guide

## Quick Start (5 Minutes)

### What You Need
- Computer with Windows, Mac, or Linux
- Internet connection
- About 5-10 minutes of time

### Step-by-Step Setup

#### 1. Install Node.js
1. Go to: https://nodejs.org/
2. Download the "LTS" version (Long Term Support)
3. Run the installer and follow the instructions
4. Restart your computer after installation
5. Open Command Prompt/Terminal and type:
   ```
   node --version
   ```
   You should see a version number like `v18.x.x`

#### 2. Open Project Folder
1. Extract the `simis-bakery` folder on your computer
2. Open Command Prompt/Terminal
3. Navigate to the folder:
   ```
   cd path/to/simis-bakery
   ```

#### 3. Install Dependencies
Run this command:
```
npm install
```
This will download all required packages (takes 2-3 minutes).

#### 4. Start Development Server
Run this command:
```
npm run dev
```

You'll see:
```
VITE v4.3.9  ready in 123 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

#### 5. Open in Browser
Click the link or open your browser and go to:
```
http://localhost:5173
```

**🎉 Your website is now live!**

---

## ⚙️ Customization Guide

### Update WhatsApp Number

**For all components**, replace `919876543210` with your actual WhatsApp number (including country code).

**Files to update:**
- `src/components/Navbar.jsx` (line 30)
- `src/components/Hero.jsx` (line 20)
- `src/components/Contact.jsx` (line 77)
- `src/components/FloatingWhatsApp.jsx` (line 7)
- Other component files with WhatsApp links

### Update Contact Information

Edit `src/components/Contact.jsx`:

```javascript
// Line 19 - Phone numbers
<p className="text-gray-700">+91 YOUR_PHONE_1</p>
<p className="text-gray-700">+91 YOUR_PHONE_2</p>

// Line 28 - Address
<p className="text-gray-700">
  YOUR_ADDRESS_LINE_1<br />
  YOUR_ADDRESS_LINE_2
</p>

// Line 40 - Hours
Mon - Sat: YOUR_HOURS<br />
Sunday: YOUR_HOURS

// Line 50 - Email
<p className="text-gray-700">your.email@bakery.com</p>
```

### Add Your Logo

Replace the emoji logo in `src/components/Navbar.jsx`:

```javascript
// Current (line 18):
<div className="text-2xl font-bold text-bakery-brown">🍰</div>

// Replace with:
<img src="/logo.png" alt="Logo" className="h-10 w-10" />
```

Then place your logo image in the `public/` folder.

### Update Menu Items

Edit `src/components/Menu.jsx` - Around line 13:

```javascript
const menuItems = [
  { id: 1, name: 'Your Cake Name', price: 690, category: 'Cakes', emoji: '🍰' },
  { id: 2, name: 'Your Item', price: 100, category: 'Cakes', emoji: '🎂' },
  // Add more items...
]
```

**Available emojis for categories:**
- Cakes: 🍰, 🎂, 🧁
- Pastries: 🥐, 🥯
- Desserts: 🍪, 🍮, 🍫, 🍓

### Change Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      bakery: {
        cream: '#FFF8F0',      // Light background
        brown: '#8B6F47',      // Main color
        pink: '#F5D5E3',       // Accent
        darkBrown: '#5C4033',  // Dark text
      }
    }
  }
}
```

**Color suggestions:**
- Modern Bakery: cream, brown, pink
- Professional: cream, gold, white
- Playful: cream, pink, coral

### Add Real Images

1. Create a `public/images/` folder
2. Add your images there
3. Update components:

```javascript
// In Gallery.jsx or Menu.jsx:
<img 
  src="/images/cake1.jpg" 
  alt="Cake Name" 
  className="w-full h-full object-cover"
/>
```

### Update Social Links

Edit `src/components/Footer.jsx` around line 100:

```javascript
<a href="https://facebook.com/yourpage" ...>
<a href="https://instagram.com/yourprofile" ...>
<a href="https://twitter.com/yourprofile" ...>
```

### Update Google Maps Location

Edit `src/components/Contact.jsx` around line 60:

Replace the `src` URL with your location. You can get the embed code from Google Maps:

1. Go to: https://maps.google.com
2. Search for your bakery address
3. Click "Share" → "Embed a map"
4. Copy the iframe URL and replace it

---

## 🚀 Deploy Your Website

### Option 1: Vercel (Easiest)

1. Go to: https://vercel.com
2. Sign up with GitHub / GitLab / Bitbucket
3. Click "New Project"
4. Select your repository
5. Click "Deploy"

**Done!** Your site will be live at: `yourname.vercel.app`

### Option 2: Netlify

1. Go to: https://netlify.com
2. Sign up
3. Click "Deploy Manually"
4. Drag & drop the `dist/` folder (after running `npm run build`)

### Option 3: Your Own Server

1. Run: `npm run build`
2. Copy the `dist/` folder to your web server
3. Configure your domain to point to your server

---

## 📝 Building for Production

When ready to go live:

```
npm run build
```

This creates an optimized `dist/` folder with your website ready for deployment.

---

## ❓ Troubleshooting

### Port Already in Use

If you see "Port 5173 is already in use":

```
npm run dev -- --port 3000
```

Or open: `http://localhost:3000`

### Dependencies Installation Issues

Try clearing cache:

```
npm cache clean --force
rm -rf node_modules
npm install
```

### Images Not Loading

- Check file path: `/images/filename.jpg`
- Ensure files are in `public/` folder
- Check file names are correct (case-sensitive)

### WhatsApp Links Not Working

- Verify phone number format: Country code + number (e.g., 919876543210)
- Test link: `https://wa.me/919876543210`
- Make sure it opens WhatsApp when clicked

---

## 📞 Quick Reference

**Start development:**
```
npm run dev
```

**Build for production:**
```
npm run build
```

**Preview production build:**
```
npm run preview
```

**Stop development server:**
Press `Ctrl + C` in terminal

---

## 🎨 File Locations

```
Component Files: src/components/
├── Navbar.jsx              → Header & navigation
├── Hero.jsx                → Welcome banner
├── About.jsx               → About section
├── Menu.jsx                → Menu & filtering
├── Gallery.jsx             → Image gallery
├── Testimonials.jsx        → Customer reviews
├── WhyChooseUs.jsx         → Benefits section
├── Contact.jsx             → Contact form & info
├── Footer.jsx              → Footer
└── FloatingWhatsApp.jsx    → WhatsApp button

Configuration Files:
├── package.json            → Project info & dependencies
├── vite.config.js          → Build configuration
├── tailwind.config.js      → Color & style config
└── postcss.config.js       → CSS processing
```

---

## 📚 Further Help

- **Tailwind CSS Docs:** https://tailwindcss.com/docs
- **React Docs:** https://react.dev
- **Vite Docs:** https://vitejs.dev
- **Lucide Icons:** https://lucide.dev

---

## ✅ Checklist Before Launch

- [ ] Updated all phone numbers
- [ ] Updated business address
- [ ] Updated contact email
- [ ] Tested WhatsApp button
- [ ] Updated menu items with real prices
- [ ] Added business logo
- [ ] Updated social media links
- [ ] Tested on mobile
- [ ] Tested in different browsers
- [ ] Built for production (`npm run build`)
- [ ] Deployed to hosting

---

## 🎉 You're All Set!

Your premium bakery website is ready to serve your customers!

For questions or customizations, refer to the main README.md file.

**Happy Baking! 🍰**
