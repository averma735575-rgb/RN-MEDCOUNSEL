# NEET Counselling Platform - Complete Setup Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 16+ (download from https://nodejs.org/)
- MongoDB (local or MongoDB Atlas https://www.mongodb.com/cloud/atlas)
- Git

### Step 1: Clone & Setup Backend

```bash
cd backend
npm install
```

Create `.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/neet-counselling
JWT_SECRET=your_secure_secret_key_here
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

Start backend:
```bash
npm run dev
```

Backend runs at `http://localhost:5000`

### Step 2: Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

### Step 3: Create First Admin Account

**Option A: Using Curl/Postman**

POST to `http://localhost:5000/api/auth/create-admin`

```json
{
  "name": "Admin User",
  "email": "admin@neetcounselling.com",
  "password": "admin123"
}
```

**Option B: Programmatically**

Create a file `backend/createAdmin.js`:
```javascript
import axios from 'axios';

axios.post('http://localhost:5000/api/auth/create-admin', {
  name: 'Admin User',
  email: 'admin@neetcounselling.com',
  password: 'admin123'
}).then(res => console.log('Admin created:', res.data))
  .catch(err => console.error('Error:', err.response.data));
```

Then run: `node backend/createAdmin.js`

### Step 4: Access the Platform

- **Website:** http://localhost:5173
- **Admin Dashboard:** http://localhost:5173/admin/login
- **Admin Email:** admin@neetcounselling.com
- **Admin Password:** admin123

---

## 📦 Database Setup

### MongoDB Local Setup

**Windows:**
1. Download MongoDB Community Edition
2. Install with default settings
3. MongoDB runs on `mongodb://localhost:27017`

**Using MongoDB Atlas (Cloud):**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster (free tier available)
3. Get connection string
4. Update `MONGODB_URI` in `.env`

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/neet-counselling
```

### Sample Data Import

Add sample colleges to test the system:

**POST** `/api/colleges` (requires admin token)
```json
{
  "name": "Delhi Medical College",
  "state": "Delhi",
  "city": "Delhi",
  "collegeType": "Government",
  "courses": [{"name": "MBBS", "seats": 100}],
  "tuitionFees": 500000,
  "hostelFees": 100000,
  "totalEstimatedFees": 2500000,
  "counsellingAuthority": "DGME"
}
```

---

## 🔧 Configuration & Customization

### Website Settings (Admin Panel)

All content is editable from admin dashboard:
- Brand name and logo
- Contact information
- Social media links
- Hero section content
- FAQs
- Testimonials (verified only)

### Email Notifications

Currently using WhatsApp and phone call links. To add email notifications:

1. Install `nodemailer`:
```bash
npm install nodemailer
```

2. Add to `backend/server.js`:
```javascript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Send email on enquiry submission
```

### WhatsApp Integration

Currently pre-filled message links. For automated messages:

1. Consider WhatsApp Business API or Twilio
2. Add environment variables
3. Send messages on enquiry submission

### SMS Notifications

Install `twilio`:
```bash
npm install twilio
```

Add to environment and implement SMS on enquiry submission.

---

## 🧪 Testing

### Manual Testing Checklist

**Frontend:**
- [ ] Homepage loads and responsive
- [ ] All navigation links work
- [ ] Multi-step form submits successfully
- [ ] Admin login works
- [ ] College listing displays
- [ ] Responsive on mobile

**Backend:**
- [ ] Server starts without errors
- [ ] MongoDB connection successful
- [ ] All API endpoints respond
- [ ] Admin authentication works
- [ ] Enquiry creation succeeds
- [ ] College CRUD operations work

### API Testing with Postman

1. Create Postman collection
2. Test all endpoints at:
   - `http://localhost:5000/api/enquiries`
   - `http://localhost:5000/api/colleges`
   - `http://localhost:5000/api/auth/login`
   - `http://localhost:5000/api/settings`

---

## 🚀 Deployment

### Deploy Frontend to Vercel

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Set build command: `npm run build`
4. Set output: `dist`
5. Add environment variable:
   ```
   VITE_API_URL=https://your-backend.render.com
   ```

### Deploy Backend to Render

1. Push code to GitHub
2. Connect GitHub repo to Render
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables:
   ```
   MONGODB_URI=your_mongodb_atlas_url
   JWT_SECRET=strong_random_key
   CORS_ORIGIN=https://your-frontend-vercel-url
   ```

### Post-Deployment

1. Test all functionality
2. Create admin account on production
3. Add verified college data
4. Test enquiry submissions
5. Monitor error logs

---

## 🔒 Security Checklist

- [ ] Change default admin password
- [ ] Use strong JWT_SECRET (min 32 characters)
- [ ] Enable CORS for specific domains only
- [ ] Use HTTPS in production
- [ ] Implement rate limiting
- [ ] Add input validation
- [ ] Sanitize all user inputs
- [ ] Never commit .env to git
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB authentication

---

## 📱 Mobile Optimization

The website is fully responsive with:
- Mobile-first design
- Touch-friendly buttons
- Optimized forms
- Mobile hamburger menu
- Floating action buttons
- One-tap WhatsApp messaging

Test on:
- iPhone (various sizes)
- Android devices
- Tablet devices
- Different browsers

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# If in use, kill process or change PORT in .env
```

### MongoDB connection fails
```bash
# Check if MongoDB is running
# Local: net start MongoDB

# Atlas: Verify connection string in .env
# Check IP whitelist in MongoDB Atlas
```

### CORS errors
```bash
# Ensure CORS_ORIGIN matches frontend URL
# Check localhost vs 127.0.0.1 consistency
```

### Frontend won't load
```bash
# Clear cache: Ctrl+Shift+Delete
# Check if backend is running
# Verify API_URL in frontend code
```

---

## 📊 Monitoring & Analytics

Consider adding:
- Google Analytics
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Uptime monitoring (StatusCake)

---

## 📞 Support & Resources

- **Backend Docs:** Express.js, MongoDB
- **Frontend Docs:** React, Tailwind CSS
- **Deployment:** Vercel, Render

---

## 📝 Next Steps

1. **Add Real Data:** Replace demo data with verified college information
2. **Email Notifications:** Implement email alerts for enquiries
3. **SMS Alerts:** Add SMS notifications for follow-ups
4. **Analytics:** Track enquiry sources and conversions
5. **CRM Integration:** Connect to CRM system if needed
6. **Multi-language:** Add language support if needed
7. **Payment Gateway:** If charging for services
8. **SEO:** Add meta tags and structured data

---

Good luck with your NEET Counselling platform! 🎓
