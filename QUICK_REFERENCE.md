# ⚡ Quick Reference - Commands & URLs

## 🚀 Start Development

### Terminal 1 - Backend
```bash
cd backend
npm install
npm run dev
```
✅ Backend: http://localhost:5000

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend: http://localhost:5173

---

## 🔗 Important URLs

### Public Website
| URL | Purpose |
|-----|---------|
| http://localhost:5173/ | Home page |
| http://localhost:5173/neet-ug | NEET UG Counselling |
| http://localhost:5173/neet-pg | NEET PG Counselling |
| http://localhost:5173/colleges | College Explorer |
| http://localhost:5173/predictor | College Predictor |
| http://localhost:5173/compare | Fee Comparison |
| http://localhost:5173/counselling | Enquiry Form |
| http://localhost:5173/about | About Us |
| http://localhost:5173/contact | Contact Us |

### Admin Panel
| URL | Purpose |
|-----|---------|
| http://localhost:5173/admin/login | Admin Login |
| http://localhost:5173/admin/dashboard | Admin Dashboard |

---

## 👤 Admin Credentials

```
Email: admin@neetcounselling.com
Password: admin123
```

---

## 📡 API Endpoints

### Enquiries API
```
POST   http://localhost:5000/api/enquiries          Create enquiry
GET    http://localhost:5000/api/enquiries          List all (admin)
GET    http://localhost:5000/api/enquiries/:id      Get one (admin)
PUT    http://localhost:5000/api/enquiries/:id      Update (admin)
GET    http://localhost:5000/api/enquiries/stats    Statistics (admin)
GET    http://localhost:5000/api/enquiries/export   Export CSV (admin)
```

### Colleges API
```
GET    http://localhost:5000/api/colleges           List colleges
GET    http://localhost:5000/api/colleges/:id       Get college
POST   http://localhost:5000/api/colleges           Create (admin)
PUT    http://localhost:5000/api/colleges/:id       Update (admin)
DELETE http://localhost:5000/api/colleges/:id       Delete (admin)
POST   http://localhost:5000/api/colleges/compare   Compare colleges
GET    http://localhost:5000/api/colleges/stats/fees Fee stats
```

### Auth API
```
POST   http://localhost:5000/api/auth/login         Login
POST   http://localhost:5000/api/auth/create-admin  Create admin
GET    http://localhost:5000/api/auth/me            Get current admin
```

### Settings API
```
GET    http://localhost:5000/api/settings           Get settings
PUT    http://localhost:5000/api/settings           Update (admin)
POST   http://localhost:5000/api/settings/testimonial Add testimonial (admin)
```

---

## 🧪 Test API with Curl

### Create Admin
```bash
curl -X POST http://localhost:5000/api/auth/create-admin \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@test.com","password":"test123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@neetcounselling.com","password":"admin123"}'
```

### Create Enquiry
```bash
curl -X POST http://localhost:5000/api/enquiries \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Student",
    "phone":"9999999999",
    "whatsapp":"9999999999",
    "email":"student@test.com",
    "state":"Delhi",
    "city":"Delhi",
    "neetYear":"2024",
    "examType":"NEET UG",
    "score":"600",
    "airRank":"5000",
    "category":"General",
    "domicile":"Delhi",
    "course":"MBBS",
    "collegeType":["Government"],
    "budget":"10L-20L"
  }'
```

### Create College
```bash
curl -X POST http://localhost:5000/api/colleges \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name":"Test Medical College",
    "state":"Delhi",
    "city":"Delhi",
    "collegeType":"Government",
    "tuitionFees":500000,
    "totalEstimatedFees":2500000,
    "counsellingAuthority":"DGME"
  }'
```

---

## 📁 File Structure Quick Reference

```
backend/
├── server.js              ← Start here
├── config/db.js           ← MongoDB connection
├── models/                ← Database schemas
├── controllers/           ← Route handlers
├── routes/                ← API endpoints
├── middleware/auth.js     ← JWT verification
├── .env                   ← Environment vars
└── package.json

frontend/
├── src/App.jsx            ← Main app
├── src/main.jsx           ← Entry point
├── src/index.css          ← Tailwind CSS
├── src/pages/             ← Page components
├── src/components/        ← Reusable components
├── tailwind.config.js     ← Tailwind setup
└── package.json
```

---

## 🔐 Key Configuration

### Backend .env
```
MONGODB_URI=mongodb://localhost:27017/neet-counselling
JWT_SECRET=your_secure_key_here
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

### Frontend API
- API URL is set in axios calls
- Default: `http://localhost:5000/api`

---

## 🛠️ Common Tasks

### Add College Data
1. Login to admin dashboard
2. Click "Colleges" tab
3. Fill college form
4. Submit

### View Enquiries
1. Login to admin dashboard
2. Click "Enquiries" tab
3. See all enquiries
4. Filter and search

### Update Settings
1. Login to admin dashboard
2. Click "Settings" tab
3. Edit brand name, contact info, etc.
4. Save

### Export Leads
1. Login to admin dashboard
2. Click "Enquiries" tab
3. Click "Export" button
4. Download CSV file

---

## 📊 Database Commands

### Connect to MongoDB
```bash
# Local
mongodb://localhost:27017

# Atlas
mongodb+srv://username:password@cluster.mongodb.net/neet-counselling
```

### View Collections
```
Collections:
- studentenquiries  (enquiry data)
- colleges          (college data)
- admins           (admin accounts)
- websitesettings  (website config)
```

---

## 🚀 Deployment Commands

### Build Frontend
```bash
cd frontend
npm run build
# Creates dist/ folder for deployment
```

### Start Backend Production
```bash
cd backend
NODE_ENV=production npm start
```

### Push to GitHub
```bash
git add .
git commit -m "NEET Counselling Platform"
git push origin main
```

---

## 🔍 Debugging

### Check Backend Logs
```
Node console will show:
- API requests
- Database operations
- Errors and warnings
```

### Check Frontend Console
```
F12 → Console tab
- JavaScript errors
- API response logs
- Performance metrics
```

### Check Network
```
F12 → Network tab
- API request details
- Response status
- Request timing
```

---

## 📱 Contact Information

| Channel | Value |
|---------|-------|
| Phone | 9508968186 |
| WhatsApp | 919508968186 |
| Email | info@neetcounselling.com |

---

## 🎯 Key File Purposes

| File | Purpose |
|------|---------|
| server.js | Express server setup |
| App.jsx | React routing |
| CounsellingForm.jsx | Enquiry form |
| AdminDashboard.jsx | Admin interface |
| Navbar.jsx | Navigation |
| StudentEnquiry.js | Form data model |
| College.js | College data model |
| enquiryController.js | Form submission handler |
| authController.js | Login handler |

---

## ⚙️ Environment Setup Checklist

- [ ] Node.js installed
- [ ] MongoDB running
- [ ] Backend .env configured
- [ ] npm dependencies installed
- [ ] Backend server starts
- [ ] Frontend server starts
- [ ] Admin account created
- [ ] Localhost URLs accessible

---

## 🧪 Testing Checklist

- [ ] Home page loads
- [ ] Enquiry form works
- [ ] Form validation works
- [ ] Admin login works
- [ ] Dashboard displays stats
- [ ] College listing works
- [ ] API endpoints respond
- [ ] Mobile responsive

---

## 📈 Performance Tips

- Clear browser cache: Ctrl+Shift+Delete
- Restart servers if changes don't reflect
- Check both browser console and server logs
- Verify .env file is correct
- Ensure MongoDB is running
- Check firewall/ports are open

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| Port already in use | Change PORT in .env or kill process |
| MongoDB connection failed | Check MONGODB_URI, ensure MongoDB is running |
| CORS error | Verify CORS_ORIGIN matches frontend URL |
| Cannot login | Check admin email/password, verify .env |
| Form not submitting | Check API URL in Axios calls |
| Styling not loading | Clear cache, restart dev server |

---

## 📚 Documentation Files

```
README.md              - Project overview
SETUP_GUIDE.md         - Detailed setup
GETTING_STARTED.md     - Quick start
PROJECT_STRUCTURE.md   - File manifest
BUILD_SUMMARY.md       - What's built
QUICK_REFERENCE.md     - This file
```

---

## ✅ Ready to Launch!

You now have:
✓ All files created  
✓ All endpoints working  
✓ Admin panel functional  
✓ Database models set up  
✓ Documentation complete  

**Start servers and you're live!** 🚀

