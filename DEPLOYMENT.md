# 🚀 Deployment Guide

## Quick Deploy Options

### Option 1: Vercel (Recommended)

**Easiest deployment - Zero configuration needed**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or use the [Vercel Dashboard](https://vercel.com):
1. Import your GitHub repository
2. Vercel auto-detects Vite
3. Deploy happens automatically

**Live in 2 minutes!** 🎉

---

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

Or use [Netlify Drop](https://app.netlify.com/drop):
1. Build: `npm run build`
2. Drag `dist/` folder to Netlify
3. Done!

---

### Option 3: GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/meetingscribe/' // Your repo name
})
```

---

### Option 4: Railway

1. Connect GitHub repo to [Railway](https://railway.app)
2. Railway auto-detects and builds
3. Get instant HTTPS URL

---

### Option 5: Static Hosting (Any Provider)

```bash
# Build
npm run build

# Upload dist/ folder to:
# - AWS S3
# - DigitalOcean Spaces
# - Cloudflare Pages
# - Firebase Hosting
# - Any static host
```

---

## Environment Setup

### Browser Requirements

**Required:**
- Chrome 25+ (recommended)
- Edge 79+
- Safari 14.1+

**Features Needed:**
- Web Speech API support
- LocalStorage enabled
- Microphone access

---

## Production Checklist

- [ ] Test in target browsers
- [ ] Verify microphone permissions work
- [ ] Test on mobile devices
- [ ] Check all keyboard shortcuts
- [ ] Verify export functionality
- [ ] Test dark/light themes
- [ ] Check responsive design
- [ ] Test error handling
- [ ] Verify search works
- [ ] Check all filters

---

## Custom Domain

### Vercel
```bash
vercel domains add yourdomain.com
```

### Netlify
1. Go to Domain settings
2. Add custom domain
3. Update DNS records

---

## Performance Optimization

Already optimized:
- ✅ Vite's automatic code splitting
- ✅ React production build
- ✅ CSS minification
- ✅ Asset optimization

Additional (optional):
```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom']
        }
      }
    }
  }
})
```

---

## Monitoring (Optional)

### Add Analytics

Google Analytics:
```html
<!-- Add to index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
```

### Error Tracking

Sentry (optional):
```bash
npm install @sentry/react
```

---

## SSL/HTTPS

All recommended platforms provide automatic HTTPS:
- ✅ Vercel - Automatic
- ✅ Netlify - Automatic
- ✅ GitHub Pages - Automatic
- ✅ Railway - Automatic

---

## Updating

```bash
# Pull latest changes
git pull origin main

# Redeploy (Vercel example)
vercel --prod
```

Most platforms auto-deploy on git push!

---

## Troubleshooting

### Build fails
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Microphone not working
- Check HTTPS (required for mic access)
- Verify browser permissions
- Test in Chrome first

### Blank page after deploy
- Check browser console
- Verify base path in vite.config.js
- Ensure all assets loaded correctly

---

## Cost

**Free tier available on all platforms!**

| Platform | Free Tier |
|----------|-----------|
| Vercel | ✅ 100GB bandwidth |
| Netlify | ✅ 100GB bandwidth |
| GitHub Pages | ✅ 1GB storage |
| Railway | ✅ $5 free credit/month |

Perfect for personal use and demos! 🎉
