# TollyB Crunches

Premium ecommerce storefront for TollyB Crunches: Nigerian plantain chips, bottled groundnuts and foodstuff hampers.

**Stack:** React 18 · Vite · Tailwind CSS · React Router 6 · Lucide React · Context API · localStorage

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

> Don't open `index.html` or `dist/index.html` by double-clicking: browsers block the app's scripts from `file://`, so you get a blank page. Always use `npm run dev` or `npm run preview`.

## Deploying

Run `npm run build` and upload the `dist` folder (or connect the repo to Netlify or Vercel with build command `npm run build` and output folder `dist`). `public/_redirects` (Netlify) and `vercel.json` (Vercel) send every URL to `index.html`, so refreshing a page such as `/shop` works instead of showing a 404.

## Features

- Home, Shop, Plantain Chips, Groundnuts, Food Hampers, Product Details, Cart, Checkout, About, Contact, Wishlist, Build a Hamper, Privacy/Terms, 404
- Cart: add, remove, quantity, live count, subtotal/total, promo codes (`CRUNCH10`, `HAMPER5K`), delivery zones, saved in localStorage
- Wishlist saved in localStorage
- Live search; shop filters (category, price presets and custom range) and sorting, kept in the URL so they can be shared
- Size, flavour and packaging selection with a live packaging preview; product image gallery
- **Build Your Own Hamper**: pick items and quantities, packaging and a gift note; the total updates live
- Checkout with validation (Nigerian phone numbers), delivery fee from the chosen state, payment options and an order confirmation screen

## Project structure

```
src/
  components/
    layout/    AnnouncementBar, Navbar, SearchPanel, MobileMenu, CartDrawer, Footer, Layout
    home/      homepage sections
    product/   ProductMedia, ProductCard, HamperCard, ChipsConfigurator, GroundnutSizes…
    cart/      PromoCodeForm, TotalsTable
    ui/        Button, Container, SectionHeading, PageHeader, Rating, QuantityStepper, Logo…
  context/     CartContext, WishlistContext, ToastContext
  data/        products, hamperBuilder, content (brand info, delivery zones, promos), images, navigation
  services/    api.js: the data-access layer
  utils/       format (₦ formatting, validation, storage), pricing (totals, promos, delivery)
  pages/
```

## Connecting a backend

All product reads and order submissions go through `src/services/api.js`. Set `VITE_API_URL` to switch from the demo data to your API (`GET /products`, `GET /products/:slug`, `GET /categories`, `POST /orders`), keeping the same response shapes as `src/data/products.js`.

## Images details 

- All photos are from Unsplash (free licence). Product shots are in `public/images/products`; ingredient, lifestyle and hamper photos are in `public/images`.
- Every image path is listed once in `src/data/images.js`. Each product's main photo is its `media.photo` in `src/data/products.js`.
- **To use your own product photos**, save them over the files in `public/images/products` with the same names, or add new files and update the paths in `images.js`.

