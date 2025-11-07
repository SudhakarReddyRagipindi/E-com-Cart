# Vibe Commerce - Full-Stack Shopping Cart Application

A modern, full-stack e-commerce shopping cart application built with React, Node.js/Express, and SQLite. This project demonstrates a complete e-commerce flow including product browsing, cart management, and mock checkout functionality.

## 🚀 Features

- **Product Catalog**: Browse through 10 mock products with images, descriptions, and prices
- **Shopping Cart**: Add, remove, and update quantities of items in your cart
- **Cart Persistence**: Cart items are saved to SQLite database (mock user session)
- **Checkout Flow**: Complete checkout with customer information and receipt generation
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Error Handling**: Comprehensive error handling throughout the application
- **Real-time Updates**: Cart totals and item counts update instantly

## 📋 Tech Stack

### Backend
- **Node.js** with **Express.js** - RESTful API server
- **SQLite3** - Lightweight database for cart persistence
- **CORS** - Cross-origin resource sharing
- **Body-parser** - Request body parsing

### Frontend
- **React 18** - Modern UI library
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with gradients and animations

## 📁 Project Structure

```
vibe-commerce/
├── backend/
│   ├── server.js          # Express server and API routes
│   ├── package.json        # Backend dependencies
│   ├── database.sqlite     # SQLite database (auto-generated)
│   └── .gitignore
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── ProductsGrid.js
│   │   │   ├── Cart.js
│   │   │   └── CheckoutModal.js
│   │   ├── services/
│   │   │   └── api.js      # API service functions
│   │   ├── App.js         # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .gitignore
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend server will run on `http://localhost:5000`

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## 📡 API Endpoints

### Products
- **GET** `/api/products` - Get all products
  - Query params: `source=fakestore` (optional) - Use Fake Store API instead of local database
  - Returns: Array of product objects

### Cart
- **GET** `/api/cart` - Get cart items and total
  - Query params: `userId` (optional, defaults to 'default_user')
  - Returns: `{ items: [], total: number }`

- **POST** `/api/cart` - Add item to cart
  - Body: `{ productId: number, qty: number }`
  - Returns: `{ message: string, id: number }`

- **DELETE** `/api/cart/:id` - Remove item from cart
  - Query params: `userId` (optional)
  - Returns: `{ message: string, id: number }`

### Checkout
- **POST** `/api/checkout` - Process checkout
  - Body: `{ cartItems: number[], name: string, email: string }`
  - Returns: Receipt object with order details

## 🎨 Features in Detail

### Products Grid
- Responsive grid layout that adapts to screen size
- Product cards with images, names, descriptions, and prices
- Hover effects with "Add to Cart" button
- Category tags for each product

### Shopping Cart
- Slide-out sidebar cart view
- Display all cart items with images
- Update item quantities with +/- buttons
- Remove items from cart
- Real-time total calculation
- Empty cart state handling

### Checkout Process
- Customer information form (name, email)
- Order summary display
- Receipt generation with:
  - Order ID
  - Customer details
  - Itemized list
  - Total amount
  - Timestamp
  - Order status

## 🗄️ Database Schema

### Products Table
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price REAL NOT NULL,
  description TEXT,
  image TEXT,
  category TEXT
)
```

### Cart Items Table
```sql
CREATE TABLE cart_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  user_id TEXT DEFAULT 'default_user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
)
```

## 🎯 Usage Examples

### Adding a Product to Cart
1. Browse products on the main page
2. Hover over a product card
3. Click "Add to Cart" button
4. Item is added to cart (cart badge updates)

### Managing Cart
1. Click the "Cart" button in the header
2. View all items in the slide-out sidebar
3. Use +/- buttons to adjust quantities
4. Click "Remove" to delete an item
5. View real-time total at the bottom

### Checkout
1. Open cart and click "Proceed to Checkout"
2. Fill in name and email
3. Review order summary
4. Click "Complete Order"
5. View receipt with order confirmation

## 🐛 Error Handling

The application includes comprehensive error handling:
- API errors are caught and displayed to users
- Network errors show retry options
- Form validation for checkout
- Database errors are logged and handled gracefully

## 🎨 Design Highlights

- Modern gradient backgrounds
- Smooth animations and transitions
- Responsive design for mobile, tablet, and desktop
- Intuitive user interface
- Accessible color contrasts
- Loading states and empty states

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory (optional):
```
PORT=5000
```

Create a `.env` file in the frontend directory (optional):
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📦 Build for Production

### Backend
The backend runs directly with Node.js. No build step required.

### Frontend
```bash
cd frontend
npm run build
```

This creates an optimized production build in the `build` folder.

## 🎁 Bonus Features

- **Fake Store API Integration**: Use `?source=fakestore` query parameter on `/api/products` to fetch real products from Fake Store API
- **Database Persistence**: Cart items are persisted in SQLite database
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Responsive Design**: Fully responsive UI that works on all screen sizes

## 🚧 Future Enhancements

- User authentication and multiple user support
- Product search and filtering
- Product reviews and ratings
- Payment gateway integration (Stripe, PayPal)
- Order history
- Admin dashboard
- Product inventory management

## 📝 Notes

- The database is automatically created and seeded on first run
- Cart persistence uses a mock user ID ('default_user')
- Checkout clears the cart after successful order
- All prices are in USD
- Images are loaded from Unsplash (placeholder images)

## 🤝 Contributing

This is a screening project for Vibe Commerce. Feel free to fork and enhance!

## 📄 License

ISC

## 👤 Author

Built for Vibe Commerce screening process.

---

**Demo Video**: [Link to your Loom/YouTube video here]

**Live Demo**: [Link to deployed application if available]

