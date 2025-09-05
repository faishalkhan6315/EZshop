# React E‑Commerce Starter (Vite + Tailwind + Router + Context)

Ye template aapko e‑commerce project start karne ke liye ready structure deta hai:
- React + Vite
- Tailwind CSS
- React Router (pages: Home, Shop, ProductDetails, Cart, Auth, Profile, Checkout, OrderConfirmation)
- Context API based Cart & Auth
- json-server (mock API) with sample products
- Mobile responsive UI components (Navbar, ProductCard, FilterBar, Rating, Footer, ProtectedRoute)

## Quick Start
```bash
# 1) unzip aur folder me jayein
cd react-ecommerce-starter

# 2) packages install karein
npm install

# 3) Tailwind init (already configured): bas run karein
# 4) mock API chalu karein (naye terminal tab me)
npm run serve:api

# 5) app run karein
npm run dev
```

- App: http://localhost:5173
- Mock API: http://localhost:4000 (endpoints: /products, /categories, /orders)

 

## JSON Server
`mock-api/db.json` me sample `products`, `categories`, `orders` di gayi hain. Aap apna data add/modify kar sakte hain.

## Build & Deploy
```bash
npm run build
# Netlify/Vercel par dist/ ko deploy karein
```