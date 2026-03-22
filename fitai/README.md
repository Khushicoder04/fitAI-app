# FitAI – AI-Powered Fitness & Diet Recommendation App

A full-stack production-ready web application providing personalized fitness, diet, and health recommendations powered by a rule-based AI engine.

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, CSS Variables (dark/light), Framer Motion, Recharts |
| Backend | Node.js, Express |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| Payment | Stripe (test mode) |
| Voice | Web Speech API |

---

## 📁 Folder Structure

```
fitai/
├── backend/
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Auth, error, validation
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── utils/           # Recommendation engine
│   ├── server.js        # Entry point
│   └── .env.example
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── context/     # Auth + Theme context
│       ├── hooks/       # Voice hooks
│       ├── pages/       # All page components
│       ├── utils/       # Axios API client
│       ├── App.js
│       └── index.css
├── package.json
└── README.md
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- MongoDB (local) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A free [Stripe account](https://dashboard.stripe.com/register) for test payments

### 1. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
```

Then open `backend/.env` and fill in:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/fitai
JWT_SECRET=any_long_random_string_here
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxx
```

> **Where to get STRIPE_SECRET_KEY:**
> Log in → [Stripe Dashboard → Developers → API Keys](https://dashboard.stripe.com/test/apikeys) → copy the **Secret key** (starts with `sk_test_`)

### 3. Run the app

```bash
# Terminal 1 — Backend (runs on :5000)
cd backend && npm run dev

# Terminal 2 — Frontend (runs on :3000)
cd frontend && npm start
```

Open **http://localhost:3000**

---

## 🔑 Environment Variables Explained

### `backend/.env`

| Variable | Required | Description |
|---|---|---|
| `PORT` | ✅ | Port for Express server (default 5000) |
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Any secret string for signing JWTs |
| `JWT_EXPIRES_IN` | ✅ | Token expiry e.g. `7d` |
| `FRONTEND_URL` | ✅ | Used for CORS and Stripe redirect URLs |
| `STRIPE_SECRET_KEY` | ✅ | From Stripe Dashboard → API Keys |
| `STRIPE_WEBHOOK_SECRET` | ❌ Optional | Only needed for local Stripe CLI testing |

> **Note:** `STRIPE_WEBHOOK_SECRET` is **not required** to run the app. Payment verification happens via `/api/payment/verify-session` (called when Stripe redirects back after payment). Webhooks are an optional bonus for production redundancy.

### `frontend/.env`

| Variable | Required | Description |
|---|---|---|
| `REACT_APP_API_URL` | ✅ | Backend API base URL |

---

## 💳 Testing Stripe Payments

1. On the Pricing page, click **Upgrade to Pro**
2. You'll be redirected to Stripe's hosted checkout page
3. Use this test card:

| Field | Value |
|---|---|
| Card number | `4242 4242 4242 4242` |
| Expiry | Any future date (e.g. `12/28`) |
| CVC | Any 3 digits (e.g. `123`) |
| ZIP | Any 5 digits (e.g. `10001`) |

4. After payment, you'll be redirected back and your account is automatically upgraded to Pro.

---

## 📋 API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | None | Register new user |
| POST | `/api/auth/login` | None | Login + get JWT |
| POST | `/api/recommend` | Optional | Get BMI + recommendations |
| GET | `/api/user/profile` | JWT | Get user profile |
| PUT | `/api/user/profile` | JWT | Update profile |
| POST | `/api/progress` | JWT | Log weight/progress |
| GET | `/api/progress` | JWT | Get progress history |
| POST | `/api/payment/create-checkout-session` | JWT | Start Stripe checkout |
| POST | `/api/payment/verify-session` | JWT | Verify payment & upgrade to Pro |
| POST | `/api/payment/webhook` | Stripe | (Optional) Handle Stripe webhook events |

---

## ⚡ Free vs Pro Features

| Feature | Free | Pro |
|---|---|---|
| BMI Calculator | ✅ | ✅ |
| Basic diet tips | ✅ | ✅ |
| Basic workout overview | ✅ | ✅ |
| Guest access (no login) | ✅ | ✅ |
| 7-day detailed meal plans | ❌ | ✅ |
| Weekly workout schedules | ❌ | ✅ |
| Progress tracking & charts | ❌ | ✅ |
| Voice coach | ❌ | ✅ |
| Advanced recommendations | ❌ | ✅ |
| Supplement suggestions | ❌ | ✅ |

---

## 🌐 Deployment

### Frontend → Vercel

1. Push `frontend/` folder contents to a GitHub repo
2. Import on [vercel.com](https://vercel.com) → New Project
3. Add environment variable: `REACT_APP_API_URL` = `https://your-backend.onrender.com/api`
4. Deploy

### Backend → Render

1. Push `backend/` folder contents to a GitHub repo
2. Create **Web Service** on [render.com](https://render.com)
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add all environment variables from `.env`
6. Deploy

---

## 🏗 Architecture Notes

- **Recommendation Engine** (`backend/utils/recommendationEngine.js`) is fully rule-based and structured so an ML model can be swapped in later — just replace the rule functions with `model.predict()` calls.
- **Pro feature gating** is enforced on both frontend (UI locks) and backend (`requirePro` middleware).
- **Payment flow**: Stripe Checkout → redirect to `/payment/success?session_id=xxx` → backend verifies session → upgrades user.
