const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Initialize SQLite database
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  // Products table
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    image TEXT,
    category TEXT
  )`, (err) => {
    if (err) {
      console.error('Error creating products table:', err.message);
    } else {
      seedProducts();
    }
  });

  // Cart items table (for mock user persistence)
  db.run(`CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    user_id TEXT DEFAULT 'default_user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id)
  )`, (err) => {
    if (err) {
      console.error('Error creating cart_items table:', err.message);
    }
  });
}

// Seed products with mock data
function seedProducts() {
  db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
    if (err) {
      console.error('Error checking products:', err.message);
      return;
    }
    
    if (row.count === 0) {
      const products = [
        { name: 'Wireless Headphones', price: 79.99, description: 'Premium noise-cancelling headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', category: 'Electronics' },
        { name: 'Smart Watch', price: 249.99, description: 'Fitness tracking smartwatch with heart rate monitor', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', category: 'Electronics' },
        { name: 'Laptop Stand', price: 34.99, description: 'Ergonomic aluminum laptop stand', image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', category: 'Accessories' },
        { name: 'Mechanical Keyboard', price: 129.99, description: 'RGB mechanical gaming keyboard', image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400', category: 'Electronics' },
        { name: 'USB-C Hub', price: 49.99, description: '7-in-1 USB-C hub with HDMI and SD card reader', image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400', category: 'Accessories' },
        { name: 'Wireless Mouse', price: 29.99, description: 'Ergonomic wireless mouse with long battery life', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400', category: 'Accessories' },
        { name: 'Monitor Stand', price: 24.99, description: 'Adjustable dual monitor stand', image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400', category: 'Accessories' },
        { name: 'Webcam HD', price: 89.99, description: '1080p HD webcam with autofocus', image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400', category: 'Electronics' },
        { name: 'Desk Mat', price: 19.99, description: 'Large gaming desk mat with stitched edges', image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400', category: 'Accessories' },
        { name: 'Cable Organizer', price: 14.99, description: 'Cable management system for desk', image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400', category: 'Accessories' }
      ];

      const stmt = db.prepare('INSERT INTO products (name, price, description, image, category) VALUES (?, ?, ?, ?, ?)');
      products.forEach(product => {
        stmt.run(product.name, product.price, product.description, product.image, product.category);
      });
      stmt.finalize();
      console.log('Products seeded successfully');
    }
  });
}

// API Routes

// GET /api/products - Get all products
app.get('/api/products', (req, res) => {
  const useFakeStore = req.query.source === 'fakestore';
  
  if (useFakeStore) {
    // Fetch from Fake Store API
    axios.get('https://fakestoreapi.com/products?limit=10')
      .then(response => {
        const products = response.data.map(product => ({
          id: product.id,
          name: product.title,
          price: product.price,
          description: product.description,
          image: product.image,
          category: product.category
        }));
        res.json(products);
      })
      .catch(error => {
        console.error('Error fetching from Fake Store API:', error.message);
        // Fallback to local products
        db.all('SELECT * FROM products ORDER BY id', (err, rows) => {
          if (err) {
            console.error('Error fetching products:', err.message);
            return res.status(500).json({ error: 'Failed to fetch products' });
          }
          res.json(rows);
        });
      });
  } else {
    // Use local database products
    db.all('SELECT * FROM products ORDER BY id', (err, rows) => {
      if (err) {
        console.error('Error fetching products:', err.message);
        return res.status(500).json({ error: 'Failed to fetch products' });
      }
      res.json(rows);
    });
  }
});

// POST /api/cart - Add item to cart
app.post('/api/cart', (req, res) => {
  const { productId, qty } = req.body;
  const userId = req.body.userId || 'default_user';

  if (!productId || !qty || qty < 1) {
    return res.status(400).json({ error: 'productId and qty (>=1) are required' });
  }

  // Check if product exists
  db.get('SELECT * FROM products WHERE id = ?', [productId], (err, product) => {
    if (err) {
      console.error('Error checking product:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Check if item already in cart
    db.get('SELECT * FROM cart_items WHERE product_id = ? AND user_id = ?', [productId, userId], (err, existingItem) => {
      if (err) {
        console.error('Error checking cart:', err.message);
        return res.status(500).json({ error: 'Database error' });
      }

      if (existingItem) {
        // Update quantity
        const newQty = existingItem.quantity + qty;
        db.run('UPDATE cart_items SET quantity = ? WHERE id = ?', [newQty, existingItem.id], (err) => {
          if (err) {
            console.error('Error updating cart:', err.message);
            return res.status(500).json({ error: 'Failed to update cart' });
          }
          res.json({ message: 'Cart updated', id: existingItem.id, quantity: newQty });
        });
      } else {
        // Add new item
        db.run('INSERT INTO cart_items (product_id, quantity, user_id) VALUES (?, ?, ?)', 
          [productId, qty, userId], function(err) {
          if (err) {
            console.error('Error adding to cart:', err.message);
            return res.status(500).json({ error: 'Failed to add to cart' });
          }
          res.json({ message: 'Item added to cart', id: this.lastID, productId, quantity: qty });
        });
      }
    });
  });
});

// DELETE /api/cart/:id - Remove item from cart
app.delete('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  const userId = req.query.userId || 'default_user';

  db.run('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [id, userId], function(err) {
    if (err) {
      console.error('Error deleting from cart:', err.message);
      return res.status(500).json({ error: 'Failed to remove item' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({ message: 'Item removed from cart', id: parseInt(id) });
  });
});

// GET /api/cart - Get cart with total
app.get('/api/cart', (req, res) => {
  const userId = req.query.userId || 'default_user';

  db.all(`
    SELECT 
      ci.id,
      ci.product_id,
      ci.quantity,
      p.name,
      p.price,
      p.image,
      (ci.quantity * p.price) as item_total
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.id
    WHERE ci.user_id = ?
    ORDER BY ci.created_at DESC
  `, [userId], (err, items) => {
    if (err) {
      console.error('Error fetching cart:', err.message);
      return res.status(500).json({ error: 'Failed to fetch cart' });
    }

    const total = items.reduce((sum, item) => sum + item.item_total, 0);
    res.json({ items, total: parseFloat(total.toFixed(2)) });
  });
});

// POST /api/checkout - Mock checkout
app.post('/api/checkout', (req, res) => {
  const { cartItems, name, email } = req.body;
  const userId = req.body.userId || 'default_user';

  if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
    return res.status(400).json({ error: 'cartItems array is required' });
  }

  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }

  // Calculate total
  db.all(`
    SELECT 
      ci.id,
      ci.product_id,
      ci.quantity,
      p.name,
      p.price,
      (ci.quantity * p.price) as item_total
    FROM cart_items ci
    JOIN products p ON ci.product_id = p.id
    WHERE ci.user_id = ? AND ci.id IN (${cartItems.map(() => '?').join(',')})
  `, [userId, ...cartItems], (err, items) => {
    if (err) {
      console.error('Error processing checkout:', err.message);
      return res.status(500).json({ error: 'Failed to process checkout' });
    }

    if (items.length === 0) {
      return res.status(404).json({ error: 'No items found in cart' });
    }

    const total = items.reduce((sum, item) => sum + item.item_total, 0);
    const timestamp = new Date().toISOString();
    const orderId = `ORD-${Date.now()}`;

    // Clear cart after checkout (optional - you might want to keep it)
    db.run('DELETE FROM cart_items WHERE user_id = ?', [userId], (err) => {
      if (err) {
        console.error('Error clearing cart:', err.message);
      }
    });

    // Generate receipt
    const receipt = {
      orderId,
      customer: { name, email },
      items: items.map(item => ({
        productId: item.product_id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        itemTotal: parseFloat(item.item_total.toFixed(2))
      })),
      total: parseFloat(total.toFixed(2)),
      timestamp,
      status: 'completed'
    };

    res.json(receipt);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});

