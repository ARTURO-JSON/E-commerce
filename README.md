# E-Commerce Store

A modern, responsive e-commerce website built with React, Vite, and Tailwind CSS. Inspired by the design and user experience of Amazon, Temu, and Shopify.

## Features

- 🛍️ **Product Catalog** - Browse products with filtering and sorting
- 🛒 **Shopping Cart** - Add, remove, and update items with persistent storage
- 🔍 **Search Functionality** - Search bar in header (UI ready)
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✨ **Modern UI/UX** - Smooth animations, hover effects, and transitions
- 🎨 **Tailwind CSS** - Beautiful, customizable styling
- ⚡ **Vite** - Lightning-fast development and build

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **Context API** - State management for cart

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/       # Reusable components
│   │   ├── Header.jsx    # Navigation and search
│   │   ├── Footer.jsx    # Footer with links
│   │   └── ProductCard.jsx # Product display card
│   ├── pages/            # Page components
│   │   ├── Home.jsx      # Homepage with hero
│   │   ├── Products.jsx  # Product listing
│   │   ├── ProductDetail.jsx # Product details
│   │   └── Cart.jsx      # Shopping cart
│   ├── context/          # React Context
│   │   └── CartContext.jsx # Cart state management
│   ├── data/             # Mock data
│   │   └── products.js   # Product data
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── index.html            # HTML template
├── package.json          # Dependencies
├── vite.config.js        # Vite configuration
└── tailwind.config.js    # Tailwind configuration
```

## Features in Detail

### Homepage
- Hero section with call-to-action
- Feature highlights (Free Shipping, Returns, etc.)
- Featured products grid
- Category showcase
- Newsletter subscription

### Product Listing
- Grid and list view modes
- Filter by category and price range
- Sort by price, rating, or featured
- Responsive product cards with hover effects

### Product Details
- Large product images
- Rating and reviews display
- Quantity selector
- Add to cart and wishlist
- Related products section

### Shopping Cart
- Persistent cart (localStorage)
- Quantity management
- Order summary with tax calculation
- Empty cart state

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme. The primary color is set to blue, but you can change it to match your brand.

### Products
Add or modify products in `src/data/products.js`. Each product should have:
- id, name, price, image, category, rating, reviews
- Optional: originalPrice, discount, freeShipping, description

### Styling
All styles use Tailwind CSS utility classes. You can customize:
- Colors in `tailwind.config.js`
- Global styles in `src/index.css`
- Component-specific styles inline

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

