# UtsavHub — Direct Celebration & Event Vendor Marketplace

UtsavHub is a production-grade full-stack MERN platform that connects event hosts and wedding planners directly with verified event specialists across India—including stage & floral decorators, gourmet caterers, cinematic photographers, sound/DJ artists, luxury banquet venues, and full-event managers. 

By removing middlemen and agency broker fees, UtsavHub establishes direct collaboration between clients and local vendors, backed by automated AI-powered identity authentication, dual-token JWT security, and verified client review ratings.

---

## 🌟 Key Architecture & Capabilities

- **AI-Assisted Credential Verification**: Integrates Google Gemini 1.5 Flash multimodal vision OCR to inspect and authenticate government identity cards (Aadhaar) with strict zero-hallucination validation schema.
- **Privacy-First Data Protection**: Raw 12-digit Aadhaar numbers are never stored in plaintext; sensitive identifiers are hashed via cryptographic SHA-256 before database insertion.
- **Dual-Token Authentication Architecture**: Short-lived access tokens stored strictly in client memory (mitigating XSS) paired with secure `HttpOnly`, `SameSite=None` refresh tokens rotated via MongoDB sessions (mitigating CSRF).
- **Automated Session Lifecycle**: MongoDB TTL indexes automatically purge expired user sessions from the database without requiring manual cleanup cron jobs.
- **Cloud Asset Pipeline**: High-resolution shop photos, business certificates, and portfolios are processed and securely stored on Cloudinary with remote asset optimization.
- **Defensive API Hardening**: Protected by Express rate-limiting, Helmet security headers, CORS origin isolation, and centralized error middleware.
- **Bespoke Responsive Interface**: Tailored dual-palette luxury design (Neutral Obsidian Noir & Alabaster) built with React, TypeScript, and Tailwind CSS—avoiding cookie-cutter AI templates.

---

## 📁 Project Directory Structure

```
UtsavHub/
├── UtsavHub_BackEnd/
│   ├── config/
│   │   ├── configCloud.js            # Cloudinary media storage setup
│   │   ├── gemini.js                 # Google Gemini 1.5 Vision OCR configuration
│   │   └── mongooseConnect.js        # MongoDB database connection
│   ├── controllers/
│   │   ├── ControllerCustomer.js     # Customer profile registration & OCR parsing
│   │   ├── ControllerFav.js          # Customer favorites & wishlist handlers
│   │   ├── ControllerRating.js       # Verified review and star-rating submissions
│   │   ├── ControllerSearch.js       # Dynamic multi-category & location search
│   │   ├── ControllerUser.js         # Signup, login, dual-token refresh & OTP handling
│   │   └── ControllerVendor.js       # Vendor profile onboarding, updates & fetch
│   ├── MiddleWare/
│   │   ├── rateLimiter.js            # Express brute-force & DDoS rate limiting
│   │   └── tokenValidate.js          # JWT access token verification middleware
│   ├── models/
│   │   ├── ModelCitizen.js           # Customer profile schema (with SHA-256 Aadhaar hash)
│   │   ├── ModelFav.js               # Saved vendor wishlists
│   │   ├── ModelRating.js            # Vendor review and rating schema
│   │   ├── ModelSearch.js            # Event category definitions
│   │   ├── ModelSession.js           # Refresh token sessions with MongoDB TTL auto-purge
│   │   ├── ModelSignup.js            # Core user authentication credentials
│   │   └── ModelVendor.js            # Vendor business portfolio & verification status
│   ├── routers/
│   │   ├── RouterCustomer.js         # /customer API routes
│   │   ├── RouterFav.js              # /fav wishlist API routes
│   │   ├── RouterRating.js           # /rating review API routes
│   │   ├── RouterSearch.js           # /search discovery API routes
│   │   ├── RouterUser.js             # /user auth API routes
│   │   └── RouterVendor.js           # /vendor business API routes
│   ├── uploads/                      # Temporary local upload buffer prior to Cloudinary
│   ├── events_collection.json        # Pre-seeded celebration event categories
│   ├── package.json
│   └── server.js                     # Express application entry point & middleware stack
│
└── UtsavHub_FrontEnd/
    ├── public/                       # Static public assets
    ├── src/
    │   ├── components/
    │   │   ├── CustomerDash/         # Host dashboard (profile, saved wishlist, activity)
    │   │   ├── CustomerRegistration/ # Customer onboarding & Aadhaar image upload
    │   │   ├── ForgotPassword/       # Password recovery & OTP verification flow
    │   │   ├── Home/                 # Editorial landing page & celebration categories
    │   │   ├── Login/                # Dual-token user login portal
    │   │   ├── Navbar/               # Responsive navigation, theme switch & auth state
    │   │   ├── Signup/               # Role-based host/vendor account registration
    │   │   ├── VendorDash/           # Vendor studio management, services & analytics
    │   │   ├── VendorRegistration/   # Vendor onboarding, Punjab cities & certificate upload
    │   │   ├── VendorSearch/         # Interactive marketplace search, category & city filters
    │   │   ├── fav.tsx               # Saved vendor modal & quick-access drawer
    │   │   └── tokenStore.ts         # In-memory JWT access token management
    │   ├── config/
    │   │   └── api.ts                # Dynamic API baseURL configuration (Dev / Prod)
    │   ├── types/
    │   │   ├── citizen.ts            # TypeScript interfaces for customer data
    │   │   ├── vendor.ts             # TypeScript interfaces for vendor registration
    │   │   └── vendorSearch.ts       # TypeScript interfaces for search and filtering
    │   ├── App.tsx                   # Main router configuration & layout outlet
    │   ├── index.css                 # Custom scrollbar, typography & Tailwind layers
    │   └── main.tsx                  # React DOM root entry point
    ├── index.html                    # HTML shell with Google Fonts preconnect
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js            # Custom color palette & typography setup
    ├── tsconfig.json
    ├── vercel.json                   # Single-Page-App client routing rewrites
    └── vite.config.ts                # Vite build system configuration
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS, Lucide React, Axios |
| **Backend** | Node.js, Express.js, Helmet, Express Rate Limit, Cookie Parser |
| **Database** | MongoDB Atlas, Mongoose ODM (TTL index expiration) |
| **Authentication** | Dual-Token JWT (In-memory Access Token + HttpOnly Refresh Token Rotation), Bcrypt |
| **Artificial Intelligence** | Google Gemini 1.5 Flash (Multimodal OCR Document Verification) |
| **Cloud Services** | Cloudinary (Image & Document Storage), Nodemailer (Password Reset OTP) |

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas cluster URI
- Cloudinary developer account
- Google Gemini API Key

### 2. Backend Setup
```bash
cd UtsavHub_BackEnd
npm install
```

Create a `.env` file in `UtsavHub_BackEnd/`:
```env
PORT=2010
MONGO_URI=your_mongodb_connection_string
JWT_ACCESS_SECRET=your_jwt_access_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
GEMINI_API_KEY=your_gemini_api_key
NODEMAILER_EMAIL=your_email@gmail.com
NODEMAILER_PASS=your_app_password
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../UtsavHub_FrontEnd
npm install
```

Create a `.env` file in `UtsavHub_FrontEnd/`:
```env
VITE_API_URL=http://localhost:2010
```

Start the Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔒 Security Best Practices Implemented

1. **Zero Plaintext Sensitive Storage**: Aadhaar numbers are converted to SHA-256 hashes upon upload, making it mathematically impossible to recover raw identity numbers from database breaches.
2. **Mitigated Token Hijacking**: Access tokens never enter `localStorage` or `sessionStorage` (preventing XSS theft). Refresh tokens are restricted to server-readable `HttpOnly` cookies.
3. **Automated Session Destruction**: Sessions expire via MongoDB TTL indexes after their set duration, preventing orphan database records.
4. **CORS & Rate Protection**: Cross-Origin requests are restricted strictly to authorized client domains with credentials enabled, accompanied by IP-based rate limiting on sensitive endpoints.

---

## 📄 License
This project is licensed under the MIT License.
