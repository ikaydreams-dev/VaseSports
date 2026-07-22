# 🚀 Deployment Guide - Vase Sports

## Quick Deploy to Render

### 1. **Prepare Repository**

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Vase Sports React app"

# Push to GitHub
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

### 2. **Deploy on Render**

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Static Site"**
3. Connect your GitHub repository
4. Configure:
   - **Name:** `vase-sports`
   - **Branch:** `main`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Click **"Create Static Site"**

### 3. **Environment Variables (Optional)**

If you want to use environment variables:

1. In Render Dashboard, go to your site
2. Click **"Environment"** tab
3. Add:
   - `VITE_FORMSPREE_ID` = `your_formspree_id`

### 4. **Custom Domain (Optional)**

1. In Render, go to **"Settings"** → **"Custom Domain"**
2. Add your domain
3. Update DNS records as instructed

## 📋 Pre-Deployment Checklist

- [ ] Test build locally: `npm run build`
- [ ] Test preview: `npm run preview`
- [ ] All images load correctly
- [ ] All routes work
- [ ] Mobile menu works
- [ ] Form works (or placeholder text is clear)
- [ ] Update Formspree ID
- [ ] Remove console.logs
- [ ] Test on mobile

## 🔧 Build Commands

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure (Clean)

```
TheVaseSports/
├── public/
│   └── images/             # All images
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollReveal.jsx
│   ├── pages/             # Page components
│   │   ├── Home.jsx & Home.css
│   │   ├── About.jsx & About.css
│   │   ├── CEO.jsx & CEO.css
│   │   ├── Projects.jsx & Projects.css
│   │   └── Contact.jsx & Contact.css
│   ├── App.jsx            # Main app with routing
│   ├── App.css            # Global styles
│   └── main.jsx           # Entry point
├── archive/               # Old HTML files (not deployed)
├── .env.example           # Environment template
├── .gitignore            # Git ignore rules
├── index.html            # HTML template
├── package.json          # Dependencies
├── vite.config.js        # Vite config
└── README.md             # Documentation
```

## 🌐 Routes

- `/` - Home page
- `/about` - About page
- `/ceo` - CEO biography
- `/projects` - Projects showcase
- `/contact` - Contact form

## 🔑 Environment Variables

Create `.env.local` file (don't commit this):

```env
VITE_FORMSPREE_ID=your_actual_formspree_id
```

## 📧 Setup Formspree

1. Go to [Formspree.io](https://formspree.io)
2. Sign up (free plan available)
3. Create new form
4. Copy the form ID (e.g., `xpzabcde`)
5. Add to `.env.local` or Render environment variables
6. Form will send to: `thevasesports@gmail.com`

## 🐛 Troubleshooting

### Build fails on Render
- Check build logs
- Verify `npm run build` works locally
- Check node version (should be 18+)

### Images not loading
- Check `/public/images/` folder exists
- Verify image paths start with `/images/`
- Check image names match exactly

### Routes show 404
- Render should handle this automatically for SPAs
- Verify `dist/_redirects` or similar is created

### Form not working
- Check Formspree ID is set
- Test in production (Formspree might block localhost)
- Check browser console for errors

## 📱 Testing

Before deploying:

```bash
# Build locally
npm run build

# Preview the build
npm run preview

# Open http://localhost:4173
```

Test all:
- ✅ Pages load
- ✅ Navigation works
- ✅ Images show
- ✅ Mobile menu works
- ✅ Form submits
- ✅ Animations work

## 🎉 Post-Deployment

After successful deployment:

1. ✅ Test live site on desktop
2. ✅ Test on mobile devices
3. ✅ Test all forms
4. ✅ Check Google PageSpeed Insights
5. ✅ Setup Google Analytics (optional)
6. ✅ Submit to Google Search Console
7. ✅ Test all social media link sharing

## 🔄 Updates

To update the site:

```bash
# Make changes
git add .
git commit -m "Your update message"
git push

# Render will auto-deploy
```

## 📞 Support

- **Email:** thevasesports@gmail.com
- **Phone:** +233 27 598 7137
- **Location:** Accra, Ghana

---

Built with ❤️ using React + Vite
