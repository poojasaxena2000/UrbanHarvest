# UrbanHarvest 🛒

UrbanHarvest is a responsive grocery ordering web application built using React, Vite, and Tailwind CSS.

The application allows users to browse grocery products, filter items by category, add products to cart, manage quantities, and place orders.

---

#  Features

- Product listing section
- Category filter
- Add to cart functionality
- Increase/decrease quantity
- Remove item from cart
- Order summary calculation
- Delivery charge calculation
- Place order button
- Order success message
- Out-of-stock handling
- Responsive UI using Tailwind CSS

---

#  Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript

---

#  Folder Structure

```bash
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── CategoryFilter.jsx
│   ├── ProductCard.jsx
│   ├── ProductList.jsx
│   ├── Cart.jsx
│   ├── CartItem.jsx
│   └── OrderSummary.jsx
│
├── data/
│   └── products.js
│
├── App.jsx
├── main.jsx
└── index.css

--- Project Setup

npm create vite@latest

React
JavaScript



npm install


npm install -D tailwindcss@3 postcss autoprefixer

npx tailwindcss init -p


tailwind.config.js 

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],


Add Tailwind Directives

@tailwind base;
@tailwind components;
@tailwind utilities;

npm run dev


Project Structure Explanation


Components
Navbar

Displays application title and cart item count.

CategoryFilter

Handles product category filtering.

ProductList

Renders all grocery products.

ProductCard

Displays individual product details.

Cart

Displays cart items.

CartItem

Handles quantity increase/decrease and item removal.

OrderSummary

Calculates subtotal, delivery charges, and total price


Product Features
Users can filter products by category.
Out-of-stock products are disabled.
Adding the same item increases quantity.
Cart updates dynamically.
Delivery charge is fixed at ₹40.
Order button is disabled when cart is empty.
Successful order clears cart and shows confirmation message.