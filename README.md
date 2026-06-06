# JK Spicy Dosa Cafe — Full Stack Website

## 🌶️ Project Structure

```
spicy-dosa-cafe/
├── server/                  ← Express.js backend (Node.js)
│   ├── index.js             ← Main server entry point
│   ├── models/
│   │   ├── Feedback.js      ← Feedback MongoDB schema
│   │   └── Inquiry.js       ← Inquiry MongoDB schema
│   └── routes/
│       ├── feedback.js      ← GET/POST feedback API
│       └── inquiry.js       ← GET/POST inquiry API
├── client/                  ← React.js frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js           ← Routing
│       ├── components/
│       │   ├── Navbar.js + .css
│       │   └── Footer.js + .css
│       └── pages/
│           ├── Home.js + .css      ← Landing page
│           ├── Menu.js + .css      ← Full menu
│           ├── Gallery.js + .css   ← Photo gallery
│           ├── Feedback.js + .css  ← Customer reviews form
│           ├── Contact.js + .css   ← Inquiry / reservation form
│           └── About.js + .css     ← About us
├── Dockerfile               ← For Google Cloud Run
├── .env.example             ← Environment variables template
└── package.json             ← Root scripts
```

---

## 🚀 LOCAL DEVELOPMENT SETUP

### Step 1 — Install Dependencies
```bash
cd spicy-dosa-cafe
npm run install-all
```

### Step 2 — Configure Environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and other settings
```

### Step 3 — Start Development Servers
```bash
npm run dev
# Backend runs on http://localhost:5000
# Frontend runs on http://localhost:3000
```

---

## ☁️ DEPLOY TO GOOGLE CLOUD (Recommended)

### Prerequisites
- Google Cloud account (free tier available)
- Google Cloud CLI installed: https://cloud.google.com/sdk/docs/install
- MongoDB Atlas account (free tier): https://www.mongodb.com/atlas

### Step 1 — MongoDB Atlas Setup
1. Go to https://www.mongodb.com/atlas and create a free account
2. Create a free cluster (M0 tier)
3. Create a database user (username + password)
4. Whitelist IP: 0.0.0.0/0 (allow all — for Cloud Run)
5. Copy your connection string: `mongodb+srv://user:pass@cluster.mongodb.net/spicydosacafe`

### Step 2 — Google Cloud Project
```bash
# Login to Google Cloud
gcloud auth login

# Create a new project
gcloud projects create jk-spicy-dosa-cafe --name="JK Spicy Dosa Cafe"

# Set the project
gcloud config set project jk-spicy-dosa-cafe

# Enable required APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable containerregistry.googleapis.com
```

### Step 3 — Deploy to Cloud Run
```bash
# From the spicy-dosa-cafe folder:
gcloud run deploy jk-spicy-dosa-cafe \
  --source . \
  --region asia-south1 \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars MONGODB_URI="your_mongodb_uri_here",NODE_ENV=production \
  --memory 512Mi \
  --port 8080
```

### Step 4 — Get Your URL
After deployment, Google will give you a URL like:
```
https://jk-spicy-dosa-cafe-xxxx-em.a.run.app
```

### Step 5 — Custom Domain (Optional)
1. Go to Google Cloud Console → Cloud Run → your service
2. Click "Manage Custom Domains"
3. Add your domain (e.g., jkspicydosacafe.com)
4. Update your domain's DNS records as instructed

---

## 🌍 API ENDPOINTS

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/feedback | Submit customer feedback |
| GET | /api/feedback | Get public testimonials (4-5 stars) |
| GET | /api/feedback/admin/all | Get all feedback (admin) |
| POST | /api/inquiry | Submit inquiry/reservation |
| GET | /api/inquiry/admin/all | Get all inquiries (admin) |
| PATCH | /api/inquiry/:id/status | Update inquiry status |
| GET | /api/health | Server health check |

---

## 📝 IMPORTANT NOTES

1. **Replace placeholder info** in the code:
   - Phone: +91 99999 99999 → Your actual number
   - Email: jkspicydosacafe@gmail.com → Your actual email
   - WhatsApp link: wa.me/919999999999 → Your WhatsApp number
   - Google Maps: Update coordinates in Footer.js and Contact.js

2. **Add real photos**: Replace emoji placeholders in Gallery.js with actual restaurant images

3. **Google Maps**: Get your actual embed URL from Google Maps → Share → Embed a map

4. **Instagram**: Update @jkspicydosacafe with your actual handle

---

## 🔧 TECH STACK
- **Frontend**: React.js, React Router, Framer Motion, React Hot Toast, React Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (via Mongoose)
- **Deployment**: Google Cloud Run (Docker container)
- **Styling**: Custom CSS with CSS Variables
