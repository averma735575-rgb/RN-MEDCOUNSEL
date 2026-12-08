# RN MedCounsel - Logo & Branding Setup

## 🎨 Adding Your Logo

### Step 1: Save Logo Image
1. Save your RN MedCounsel logo as: `logo.png` or `logo.svg`
2. Place it in: `frontend/src/assets/`

### Step 2: Update Navbar Component
Edit `frontend/src/components/Navbar.jsx` and replace:

```jsx
<Link to="/" className="flex items-center gap-2">
  <div className="text-2xl font-bold">
    <span className="text-blue">RN</span>
    <span className="text-gold">Med</span>
    <span className="text-blue">Counsel</span>
  </div>
</Link>
```

With:

```jsx
import logo from '../assets/logo.png';

<Link to="/" className="flex items-center gap-2">
  <img src={logo} alt="RN MedCounsel" className="h-10" />
</Link>
```

### Step 3: Update Footer Component
Edit `frontend/src/components/Footer.jsx` and add after the import statements:

```jsx
import logo from '../assets/logo.png';
```

Then replace:

```jsx
<h3 className="text-xl font-bold mb-4">
  <span className="text-blue">RN</span>
  <span className="text-gold">MedCounsel</span>
</h3>
```

With:

```jsx
<img src={logo} alt="RN MedCounsel" className="h-12 mb-4" />
<h3 className="text-xl font-bold mb-4 text-gold">RN MedCounsel</h3>
```

### Step 4: Update Page Title
Edit `frontend/index.html`:

```html
<title>RN MedCounsel - NEET Counselling & Medical College Guidance</title>
```

## ✅ Branding Already Updated:

- ✅ Website name: **RN MedCounsel**
- ✅ Tagline: **"Right Guidance. Right College. Right Future."**
- ✅ Brand colors: Navy Blue & Gold with Orange accents
- ✅ Contact information integrated
- ✅ Business address added

## 📸 Logo Size Recommendations:

- **Navbar**: 40-50px height
- **Footer**: 60-80px height
- **Hero Section**: 100-150px height
- **Format**: PNG (transparent background) or SVG

## 🚀 To Apply Changes:

1. Copy your logo to `frontend/src/assets/logo.png`
2. Follow the steps above to update components
3. Refresh browser at `http://localhost:5173`

---

**Your RN MedCounsel platform is ready to shine!** 🌟
