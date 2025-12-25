import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const require = createRequire(import.meta.url);
const sqlite3 = require('sqlite3').verbose();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Database setup
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Promisify helper function for db.all and db.get
function promisify(fn) {
    return function (...args) {
        return new Promise((resolve, reject) => {
            fn(...args, (err, result) => {
                if (err) reject(err);
                else resolve(result);
            });
        });
    };
}

// Custom promisify for db.run to capture lastID
const dbRun = function (...args) {
    return new Promise((resolve, reject) => {
        db.run(...args, function(err) {
            if (err) reject(err);
            else resolve({ lastID: this.lastID, changes: this.changes });
        });
    });
};

// Promisify database methods
const dbAll = promisify(db.all.bind(db));
const dbGet = promisify(db.get.bind(db));

// Middleware
app.use(cors());
app.use(express.json());

// Auth middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid or expired token' });
        req.user = user;
        next();
    });
};

// Helper to get user ID from request
const getUserId = (req) => {
    return req.user?.userId || null;
};

// ==================== AUTH ROUTES ====================

// Register
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, name, password } = req.body;

        if (!email || !name || !password) {
            return res.status(400).json({ error: 'Email, name, and password are required' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Check if user already exists
        const existingUser = await dbGet('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        const role = email.toLowerCase().includes('admin') ? 'admin' : 'user';

        // Insert user
        const result = await dbRun(
            'INSERT INTO users (email, name, password, role) VALUES (?, ?, ?, ?)',
            [email, name, hashedPassword, role]
        );

        // Check if insert was successful
        if (!result || !result.lastID) {
            console.error('Failed to insert user - no lastID returned');
            return res.status(500).json({ error: 'Failed to create user account' });
        }

        // Get the created user
        const user = await dbGet('SELECT id, email, name, role, avatar FROM users WHERE id = ?', [result.lastID]);
        
        if (!user) {
            console.error('User created but not found in database');
            return res.status(500).json({ error: 'Failed to retrieve created user' });
        }

        // Generate JWT token
        const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET);

        res.json({ user, token });
    } catch (error) {
        console.error('Register error:', error);
        // Provide more specific error messages
        if (error.message && error.message.includes('UNIQUE constraint')) {
            return res.status(400).json({ error: 'Email already registered' });
        }
        res.status(500).json({ error: 'Internal server error', details: process.env.NODE_ENV === 'development' ? error.message : undefined });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = await dbGet('SELECT * FROM users WHERE email = ?', [email]);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // For demo purposes, allow login without password check if password is not set
        if (user.password) {
            const validPassword = await bcrypt.compare(password, user.password);
            if (!validPassword) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email, role: user.role },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        const { password: _, ...userWithoutPassword } = user;
        res.json({ user: userWithoutPassword, token });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get current user
app.get('/api/auth/me', authenticateToken, async (req, res) => {
    try {
        const user = await dbGet('SELECT id, email, name, role, avatar, created_at FROM users WHERE id = ?', [req.user.userId]);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ==================== PRODUCT ROUTES ====================

// Get all products
app.get('/api/products', async (req, res) => {
    try {
        const { category, search, featured } = req.query;
        let query = 'SELECT * FROM products WHERE 1=1';
        const params = [];

        if (category) {
            query += ' AND category = ?';
            params.push(category);
        }
        if (search) {
            query += ' AND (name LIKE ? OR description LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }
        if (featured === 'true') {
            query += ' AND featured = 1';
        }

        query += ' ORDER BY created_at DESC';
        const products = await dbAll(query, params);
        res.json(products);
    } catch (error) {
        console.error('Get products error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get product by ID
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await dbGet('SELECT * FROM products WHERE id = ?', [req.params.id]);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        console.error('Get product error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Create product (Admin only)
app.post('/api/products', authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        const {
            name, description, price, originalPrice, discount, category,
            image, images, stock, freeShipping, featured
        } = req.body;

        const result = await dbRun(
            `INSERT INTO products (name, description, price, original_price, discount, category, image, images, stock, free_shipping, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, description, price, originalPrice, discount || 0, category, image, JSON.stringify(images || []), stock || 0, freeShipping ? 1 : 0, featured ? 1 : 0]
        );

        const product = await dbGet('SELECT * FROM products WHERE id = ?', [result.lastID]);
        res.status(201).json(product);
    } catch (error) {
        console.error('Create product error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update product (Admin only)
app.put('/api/products/:id', authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        const {
            name, description, price, originalPrice, discount, category,
            image, images, stock, freeShipping, featured
        } = req.body;

        await dbRun(
            `UPDATE products SET name = ?, description = ?, price = ?, original_price = ?, discount = ?, category = ?,
       image = ?, images = ?, stock = ?, free_shipping = ?, featured = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
            [name, description, price, originalPrice, discount || 0, category, image, JSON.stringify(images || []), stock || 0, freeShipping ? 1 : 0, featured ? 1 : 0, req.params.id]
        );

        const product = await dbGet('SELECT * FROM products WHERE id = ?', [req.params.id]);
        res.json(product);
    } catch (error) {
        console.error('Update product error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Delete product (Admin only)
app.delete('/api/products/:id', authenticateToken, async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }

        await dbRun('DELETE FROM products WHERE id = ?', [req.params.id]);
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Delete product error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ==================== CART ROUTES ====================

// Get user cart
app.get('/api/cart', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const cartItems = await dbAll(
            `SELECT c.*, p.name, p.image, p.price, p.stock
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
            [userId]
        );
        res.json(cartItems);
    } catch (error) {
        console.error('Get cart error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Add to cart
app.post('/api/cart', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const { productId, quantity = 1 } = req.body;

        const existing = await dbGet('SELECT * FROM cart WHERE user_id = ? AND product_id = ?', [userId, productId]);

        if (existing) {
            await dbRun(
                'UPDATE cart SET quantity = quantity + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
                [quantity, existing.id]
            );
        } else {
            await dbRun('INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)', [userId, productId, quantity]);
        }

        const cartItem = await dbGet(
            `SELECT c.*, p.name, p.image, p.price, p.stock
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ? AND c.product_id = ?`,
            [userId, productId]
        );
        res.json(cartItem);
    } catch (error) {
        console.error('Add to cart error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Update cart item
app.put('/api/cart/:id', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const { quantity } = req.body;

        if (quantity <= 0) {
            await dbRun('DELETE FROM cart WHERE id = ? AND user_id = ?', [req.params.id, userId]);
            return res.json({ message: 'Item removed from cart' });
        }

        await dbRun(
            'UPDATE cart SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?',
            [quantity, req.params.id, userId]
        );

        const cartItem = await dbGet(
            `SELECT c.*, p.name, p.image, p.price, p.stock
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.id = ?`,
            [req.params.id]
        );
        res.json(cartItem);
    } catch (error) {
        console.error('Update cart error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Remove from cart
app.delete('/api/cart/:id', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        await dbRun('DELETE FROM cart WHERE id = ? AND user_id = ?', [req.params.id, userId]);
        res.json({ message: 'Item removed from cart' });
    } catch (error) {
        console.error('Remove from cart error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Clear cart
app.delete('/api/cart', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        await dbRun('DELETE FROM cart WHERE user_id = ?', [userId]);
        res.json({ message: 'Cart cleared' });
    } catch (error) {
        console.error('Clear cart error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ==================== WISHLIST ROUTES ====================

// Get user wishlist
app.get('/api/wishlist', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const wishlist = await dbAll(
            `SELECT p.* FROM wishlist w
       JOIN products p ON w.product_id = p.id
       WHERE w.user_id = ?`,
            [userId]
        );
        res.json(wishlist);
    } catch (error) {
        console.error('Get wishlist error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Add to wishlist
app.post('/api/wishlist', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const { productId } = req.body;

        const existing = await dbGet('SELECT * FROM wishlist WHERE user_id = ? AND product_id = ?', [userId, productId]);
        if (existing) {
            return res.json({ message: 'Already in wishlist' });
        }

        await dbRun('INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)', [userId, productId]);
        const product = await dbGet('SELECT * FROM products WHERE id = ?', [productId]);
        res.json(product);
    } catch (error) {
        console.error('Add to wishlist error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Remove from wishlist
app.delete('/api/wishlist/:productId', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        await dbRun('DELETE FROM wishlist WHERE user_id = ? AND product_id = ?', [userId, req.params.productId]);
        res.json({ message: 'Removed from wishlist' });
    } catch (error) {
        console.error('Remove from wishlist error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ==================== ORDER ROUTES ====================

// Get user orders
app.get('/api/orders', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const orders = await dbAll(
            `SELECT o.*, 
       (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as items_count
       FROM orders o
       WHERE o.user_id = ?
       ORDER BY o.created_at DESC`,
            [userId]
        );

        // Get order items for each order
        for (let order of orders) {
            order.items = await dbAll('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
            if (order.shipping_info) {
                order.shippingInfo = JSON.parse(order.shipping_info);
            }
        }

        res.json(orders);
    } catch (error) {
        console.error('Get orders error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get order by ID
app.get('/api/orders/:id', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const order = await dbGet('SELECT * FROM orders WHERE id = ? AND user_id = ?', [req.params.id, userId]);

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        order.items = await dbAll('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
        if (order.shipping_info) {
            order.shippingInfo = JSON.parse(order.shipping_info);
        }

        res.json(order);
    } catch (error) {
        console.error('Get order error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Create order
app.post('/api/orders', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const { items, shippingInfo, total, subtotal, tax, shipping, discount, couponCode } = req.body;

        const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        const trackingNumber = `TRK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

        const result = await dbRun(
            `INSERT INTO orders (user_id, order_number, status, total, subtotal, tax, shipping, discount, coupon_code, tracking_number, shipping_info)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [userId, orderNumber, 'processing', total, subtotal, tax || 0, shipping || 0, discount || 0, couponCode || null, trackingNumber, JSON.stringify(shippingInfo)]
        );

        // Insert order items
        for (const item of items) {
            await dbRun(
                `INSERT INTO order_items (order_id, product_id, product_name, product_image, price, quantity)
         VALUES (?, ?, ?, ?, ?, ?)`,
                [result.lastID, item.id, item.name, item.image, item.price, item.quantity]
            );
        }

        // Clear cart
        await dbRun('DELETE FROM cart WHERE user_id = ?', [userId]);

        const order = await dbGet('SELECT * FROM orders WHERE id = ?', [result.lastID]);
        order.items = await dbAll('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
        if (order.shipping_info) {
            order.shippingInfo = JSON.parse(order.shipping_info);
        }

        res.status(201).json(order);
    } catch (error) {
        console.error('Create order error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// ==================== REVIEW ROUTES ====================

// Get reviews for a product
app.get('/api/products/:id/reviews', async (req, res) => {
    try {
        const reviews = await dbAll(
            `SELECT * FROM reviews WHERE product_id = ? AND approved = 1 ORDER BY created_at DESC`,
            [req.params.id]
        );
        res.json(reviews);
    } catch (error) {
        console.error('Get reviews error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Add review
app.post('/api/products/:id/reviews', authenticateToken, async (req, res) => {
    try {
        const userId = getUserId(req);
        const { rating, comment } = req.body;
        const user = await dbGet('SELECT name FROM users WHERE id = ?', [userId]);

        await dbRun(
            `INSERT INTO reviews (product_id, user_id, user_name, rating, comment, approved)
       VALUES (?, ?, ?, ?, ?, ?)`,
            [req.params.id, userId, user.name, rating, comment, 0]
        );

        // Update product rating
        const reviews = await dbAll('SELECT rating FROM reviews WHERE product_id = ? AND approved = 1', [req.params.id]);
        const avgRating = reviews.length > 0
            ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
            : 0;

        await dbRun(
            'UPDATE products SET rating = ?, reviews_count = ? WHERE id = ?',
            [avgRating, reviews.length, req.params.id]
        );

        res.json({ message: 'Review submitted for approval' });
    } catch (error) {
        console.error('Add review error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Initialize database tables
async function initializeDatabase() {
    try {
        // Users table
        await dbRun(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                password TEXT,
                role TEXT DEFAULT 'user',
                avatar TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Products table
        await dbRun(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                description TEXT,
                price REAL NOT NULL,
                original_price REAL,
                discount INTEGER DEFAULT 0,
                category TEXT NOT NULL,
                image TEXT,
                images TEXT,
                stock INTEGER DEFAULT 0,
                rating REAL DEFAULT 0,
                reviews_count INTEGER DEFAULT 0,
                free_shipping BOOLEAN DEFAULT 0,
                featured BOOLEAN DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Cart table
        await dbRun(`
            CREATE TABLE IF NOT EXISTS cart (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                product_id INTEGER NOT NULL,
                quantity INTEGER DEFAULT 1,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
            )
        `);

        // Wishlist table
        await dbRun(`
            CREATE TABLE IF NOT EXISTS wishlist (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                product_id INTEGER NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
                UNIQUE(user_id, product_id)
            )
        `);

        // Orders table
        await dbRun(`
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                order_number TEXT UNIQUE NOT NULL,
                status TEXT DEFAULT 'processing',
                total REAL NOT NULL,
                subtotal REAL NOT NULL,
                tax REAL DEFAULT 0,
                shipping REAL DEFAULT 0,
                discount REAL DEFAULT 0,
                coupon_code TEXT,
                tracking_number TEXT,
                shipping_info TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
            )
        `);

        // Order items table
        await dbRun(`
            CREATE TABLE IF NOT EXISTS order_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id INTEGER NOT NULL,
                product_id INTEGER NOT NULL,
                product_name TEXT NOT NULL,
                product_image TEXT,
                price REAL NOT NULL,
                quantity INTEGER NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
                FOREIGN KEY (product_id) REFERENCES products(id)
            )
        `);

        // Reviews table
        await dbRun(`
            CREATE TABLE IF NOT EXISTS reviews (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                product_id INTEGER NOT NULL,
                user_id INTEGER NOT NULL,
                user_name TEXT NOT NULL,
                rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
                comment TEXT,
                approved BOOLEAN DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        console.log('Database tables initialized successfully!');
    } catch (error) {
        console.error('Database initialization error:', error);
    }
}

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// Initialize database and start server
initializeDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log(`Health check: http://localhost:${PORT}/api/health`);
    });
}).catch((error) => {
    console.error('Failed to initialize database:', error);
    process.exit(1);
});

