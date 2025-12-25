# E-commerce Backend Setup

This project now uses SQLite database with a Node.js/Express backend instead of localStorage.

## Setup Instructions

### 1. Install Backend Dependencies

Navigate to the `server` directory and install dependencies:

```bash
cd server
npm install
```

### 2. Initialize Database

Run the database initialization script:

```bash
npm run init-db
```

This will:
- Create the SQLite database file (`database.sqlite`)
- Create all necessary tables (users, products, cart, wishlist, orders, reviews)
- Create a default admin user:
  - Email: `admin@shophub.com`
  - Password: `admin123`

### 3. Start the Backend Server

```bash
npm run dev
```

The server will run on `http://localhost:3001`

### 4. Update Frontend Environment (Optional)

Create a `.env` file in the root directory if you want to change the API URL:

```
VITE_API_URL=http://localhost:3001/api
```

### 5. Start the Frontend

In the root directory:

```bash
npm run dev
```

## Database Schema

- **users**: User accounts with authentication
- **products**: Product catalog
- **cart**: Shopping cart items (linked to users)
- **wishlist**: Wishlist items (linked to users)
- **orders**: Order records
- **order_items**: Individual items in each order
- **reviews**: Product reviews (require admin approval)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Products
- `GET /api/products` - Get all products (supports ?category=, ?search=, ?featured=true)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user's cart (requires auth)
- `POST /api/cart` - Add item to cart (requires auth)
- `PUT /api/cart/:id` - Update cart item quantity (requires auth)
- `DELETE /api/cart/:id` - Remove item from cart (requires auth)
- `DELETE /api/cart` - Clear cart (requires auth)

### Wishlist
- `GET /api/wishlist` - Get user's wishlist (requires auth)
- `POST /api/wishlist` - Add to wishlist (requires auth)
- `DELETE /api/wishlist/:productId` - Remove from wishlist (requires auth)

### Orders
- `GET /api/orders` - Get user's orders (requires auth)
- `GET /api/orders/:id` - Get order by ID (requires auth)
- `POST /api/orders` - Create order (requires auth)

### Reviews
- `GET /api/products/:id/reviews` - Get reviews for a product
- `POST /api/products/:id/reviews` - Add review (requires auth)

## Authentication

The API uses JWT tokens for authentication. After login/register, the token is stored in localStorage and sent with each request in the `Authorization` header:

```
Authorization: Bearer <token>
```

## Notes

- All user-specific data (cart, wishlist, orders) requires authentication
- Product management endpoints require admin role
- Reviews require admin approval before being displayed
- The database file (`database.sqlite`) is created in the `server` directory

