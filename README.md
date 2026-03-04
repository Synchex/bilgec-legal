# Bilgeç — Privacy & Support Website

A minimal, Apple-style privacy policy and support page for the **Bilgeç** iOS app. Built with vanilla HTML, CSS, and JavaScript. Designed for GitHub Pages hosting.

## Features

- 🇹🇷 / 🇬🇧 Turkish / English language toggle
- 🌗 Automatic dark mode support
- 📱 Mobile-first responsive design
- ♿ Accessible and semantic HTML
- 🔍 SEO + OpenGraph meta tags
- ⚡ Zero dependencies, instant load

---

## 📁 File Structure

```
/
├── index.html    ← Main page (Privacy Policy + Support)
├── styles.css    ← Stylesheet
├── script.js     ← Language toggle logic
├── README.md     ← This file
└── LICENSE       ← MIT License
```

---

## 🚀 Deploy to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name it (e.g., `bilgec-legal`)
3. Set to **Public**
4. Do **NOT** initialize with README (we already have one)

### Step 2: Push the Code

```bash
cd /path/to/this/folder
git init
git add .
git commit -m "Initial commit: Privacy Policy & Support page"
git branch -M main
git remote add origin https://github.com/Synchex/bilgec-legal.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Under "Source", select **Deploy from a branch**
3. Branch: `main`, Folder: `/ (root)`
4. Click **Save**
5. Wait 1–2 minutes, your site will be live at:

```
https://synchex.github.io/bilgec-legal/
```

### Step 4: Use the URLs in App Store Connect

- **Privacy Policy URL:** `https://synchex.github.io/bilgec-legal/#privacy`
- **Support URL:** `https://synchex.github.io/bilgec-legal/#support`

---

## ✏️ Customization

### Change Contact Email

In `index.html`, search for `mehmetcanbuyuklu@gmail.com` and replace all occurrences.

### Edit Legal Text

All text in `index.html` uses `data-tr` and `data-en` attributes:

```html
<p data-tr="Türkçe metin" data-en="English text">Türkçe metin</p>
```

Edit both attributes to change the content in both languages.

---

## 🌐 Custom Domain (Optional)

1. Buy a domain (e.g., from Namecheap, Cloudflare)
2. In your repo, create a file called `CNAME` with your domain:
   ```
   yourdomain.com
   ```
3. In your domain registrar, add a CNAME record:
   - **Name:** `@` or `www`
   - **Value:** `synchex.github.io`
4. In GitHub repo → Settings → Pages → Custom domain, enter your domain
