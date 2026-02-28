# Turkish Crossword — Privacy & Support Website

A minimal, Apple-style privacy policy and support page for the **Turkish Crossword** iOS app. Built with vanilla HTML, CSS, and JavaScript. Designed for GitHub Pages hosting.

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
2. Name it (e.g., `cengel-bulmaca-web`)
3. Set to **Public**
4. Do **NOT** initialize with README (we already have one)

### Step 2: Push the Code

```bash
cd /path/to/this/folder
git init
git add .
git commit -m "Initial commit: Privacy Policy & Support page"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/REPO_NAME.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Under "Source", select **Deploy from a branch**
3. Branch: `main`, Folder: `/ (root)`
4. Click **Save**
5. Wait 1–2 minutes, your site will be live at:

```
https://YOUR_GITHUB_USERNAME.github.io/REPO_NAME/
```

### Step 4: Use the URLs in App Store Connect

- **Privacy Policy URL:** `https://YOUR_GITHUB_USERNAME.github.io/REPO_NAME/#privacy`
- **Support URL:** `https://YOUR_GITHUB_USERNAME.github.io/REPO_NAME/#support`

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

### Change App Name

Search for "Turkish Crossword" in `index.html` and replace.

---

## 🌐 Custom Domain (Optional)

1. Buy a domain (e.g., from Namecheap, Cloudflare)
2. In your repo, create a file called `CNAME` with your domain:
   ```
   yourdomain.com
   ```
3. In your domain registrar, add a CNAME record:
   - **Name:** `@` or `www`
   - **Value:** `YOUR_GITHUB_USERNAME.github.io`
4. In GitHub repo → Settings → Pages → Custom domain, enter your domain

---

## 📋 Quick Git Commands

```bash
# Initialize and push
git init
git add .
git commit -m "Initial commit: Privacy Policy & Support page"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/REPO_NAME.git
git push -u origin main

# After making changes
git add .
git commit -m "Update privacy policy"
git push
```
