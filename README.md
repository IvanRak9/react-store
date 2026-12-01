# ShopLite — E-commerce Store (React + React Router + Tailwind CSS)

A small but complete online-store frontend: product catalog with search, filters, sorting and pagination, product pages and a persistent shopping cart. Product data comes from the free [DummyJSON API](https://dummyjson.com/docs/products).

🔗 **Live demo:** https://IvanRak9.github.io/react-store/

<!-- After deploying, add screenshots to /screenshots and uncomment:
![Catalog](screenshots/catalog.png)
-->

## Features

- 🛍️ **Catalog** — ~190 real products loaded from a REST API
- 🔎 **Search** with debounce (custom `useDebounce` hook)
- 🗂️ **Category filter, sorting** (price, rating, discount) and **pagination**
- 🔗 **Filters stored in the URL** (`?q=phone&category=laptops&sort=rating&page=2`) — shareable links, Back button works
- 📄 **Product page** — image gallery, discount, stock, quantity selector, reviews, breadcrumbs
- 🛒 **Cart** — `Context` + `useReducer`, quantity limits by stock, free-shipping progress bar, saved in `localStorage`
- 🔔 **Toast notifications** when adding to cart
- ⏳ **Loading skeletons, error state with retry, empty states, 404 page**
- 🚫 Request cancellation with `AbortController` (custom `useFetch` hook)
- 📱 Fully responsive
- 🚀 **Auto-deploy** to GitHub Pages via GitHub Actions

## Tech stack

React 19 · React Router 7 · Vite · Tailwind CSS v4 · DummyJSON REST API · GitHub Actions

## Project structure

```
src/
├── api/products.js        # all API requests in one place
├── components/            # Layout, ProductCard, Rating, QuantityControl, States (skeleton/error/empty)
├── context/               # CartContext (useReducer + localStorage), ToastContext
├── hooks/                 # useFetch, useDebounce
├── pages/                 # CatalogPage, ProductPage, CartPage
├── utils/format.js        # price formatting helpers
└── App.jsx                # routes
```

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build
npm run lint
```

## Deployment

`.github/workflows/deploy.yml` builds and publishes the app on every push to `main`.
One-time setup: **Settings → Pages → Source: GitHub Actions**.
`HashRouter` is used so routes like `/#/cart` work on GitHub Pages without server configuration.

---

*ShopLite is a demo project; no real orders are placed.*
