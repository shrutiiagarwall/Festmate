# 🎉 FestMate — Event Planning Marketplace

FestMate is a full-stack event planning platform where users can browse vendors, manage bookings, save wishlists, and leave reviews — all in one place.

🌐 **Live Site:** [festmate.vercel.app](https://festmate.vercel.app)
&nbsp;&nbsp; \
⚙️ **API Health:** [festmate-backend.onrender.com/api/health](https://festmate-backend.onrender.com/api/health)
&nbsp;&nbsp; \
💻 **GitHub:** [github.com/shrutiiagarwall/Festmate](https://github.com/shrutiiagarwall/Festmate)

---

## ✨ Features

- 🔐 JWT-based user authentication (register / login)
- 🛍️ Browse 68+ vendors across 16 event categories
- 🛒 Add to cart and manage bookings
- ❤️ Wishlist to save favourite vendors
- ⭐ Leave reviews on vendors
- 📱 Responsive UI built with React

## 🗂️ Vendor Categories

Invitation Cards · Tent Vendors · Event Decorators · Caterers · Photographers & Videographers · Security Guards · Sweet Vendors · Flower Vendors · Singers & Bands · Attire Renting · Attire Buying · Event Locations · Makeup Artists · Priest & Rituals · Gold Jewellery · Artificial Jewellery

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT (JSON Web Tokens) |
| Deployment | Vercel (frontend), Render (backend) |

---

## 🚀 Running Locally

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repo
```bash
git clone https://github.com/shrutiiagarwall/Festmate.git
cd Festmate
```

### 2. Setup Backend
```bash
cd backend
cp .env.example .env
# Fill in your MONGO_URI and JWT_SECRET in .env
npm install
npm start
```

### 3. Setup Frontend
```bash
cd ..
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000/api in .env
npm install
npm run dev
```

### 4. Seed the Database (optional)
```bash
cd backend
npm run seed
# Seeds 68 vendors across 16 categories
```

---

## 📁 Project Structure

```
Festmate/
├── src/                  # React frontend
│   ├── api/              # Axios config
│   ├── components/       # Reusable UI components
│   └── pages/            # Route-level pages
├── backend/
│   ├── config/           # Database connection
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express API routes
│   ├── middleware/        # Auth middleware
│   └── seeds/            # Vendor seed data
├── vercel.json           # Vercel SPA routing config
└── .env.example          # Frontend env template
```

---

## 👩‍💻 Author

**Shruti Agarwal**
[github.com/shrutiiagarwall](https://github.com/shrutiiagarwall)

> ⚠️ **Note:** Backend is hosted on Render's free tier — first request may take ~30 seconds to wake up after inactivity.
