# 🍰 SIMIS Bakery - Quick Start (5 Minutes)

## First Time Setup

### Step 1: Install Node.js (2 minutes)
If you don't have Node.js installed:
1. Go to: https://nodejs.org/
2. Download **LTS version** (recommended)
3. Install it
4. **Restart your computer**

Verify installation:
```bash
node --version
npm --version
```

### Step 2: Open Project Folder
```bash
# Navigate to project directory
cd "path\to\simis bakery"
```

### Step 3: Install Dependencies (2 minutes)
```bash
npm install
```

### Step 4: Start Development Server (1 minute)
```bash
npm run dev
```

You should see:
```
  VITE v4.3.9  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 5: Open in Browser
Click the link or open:
```
http://localhost:5173
```

**✅ Done! Your website is running!**

---

## 🛑 Stop the Server

Press `Ctrl + C` in the terminal.

---

## ⚡ Making Changes

The website will **automatically update** when you save files:

1. Edit any `.jsx` or `.css` file
2. Save the file (Ctrl + S)
3. Website updates in browser instantly

---

## 📱 Test on Mobile

While dev server is running:
1. Find your computer's IP address
2. Open on phone: `http://YOUR_IP:5173`
3. Test responsiveness

---

## 🚀 Build for Production

When ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimized files.

---

## ❌ Common Issues

### "Port 5173 already in use"
```bash
npm run dev -- --port 3000
```
Then visit: `http://localhost:3000`

### "npm command not found"
- Node.js not installed properly
- Try restarting computer
- Or reinstall Node.js

### Website looks broken
- Clear browser cache (Ctrl + Shift + Delete)
- Hard refresh (Ctrl + Shift + R)
- Restart dev server

---

## 📝 Next Steps

1. **Customize** business information
2. **Update** WhatsApp number
3. **Add** real images
4. **Deploy** to production

See `SETUP_GUIDE.md` for detailed customization.

---

## 📞 Project Info

- **Framework:** React with Tailwind CSS
- **Build Tool:** Vite
- **Node Version:** v14+
- **Port:** 5173 (default)

---

**Start coding your bakery website now! 🍰**
