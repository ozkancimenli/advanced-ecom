# Advanced React E-Commerce (FakeStoreAPI)

A demo shop built with **React + TypeScript + Vite**, **Redux Toolkit** (cart + sessionStorage),
and **React Query** (products/categories) using **FakeStoreAPI**.

## ✨ Features
- Product list (title, price, category, description, rating, image)
- Dynamic category dropdown (from API)
- Image fallback for broken URLs
- Add to Cart from listing
- Cart page: quantity update, remove, totals (count & price)
- Session persistence via sessionStorage
- Checkout simulation (clears Redux + storage)

## 🧱 Tech Stack
- React, TypeScript, Vite
- Redux Toolkit, React-Redux
- @tanstack/react-query (+ Devtools)
- axios
- react-router-dom

## ▶️ Run Locally
```bash
npm i
npm run dev
```

🧠 Architecture

/api/fakestore.ts → React Query fetchers & keys

/features/cart/cartSlice.ts → cart state + sessionStorage

/pages/Home.tsx → categories + products (React Query)

/pages/Cart.tsx → cart operations + totals

/components/ProductCard.tsx → fallback image + add to cart

🔎 Notes

API: https://fakestoreapi.com/

Fallback image: https://via.placeholder.com/
