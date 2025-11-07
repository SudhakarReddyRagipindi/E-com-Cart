# Quick Start Guide

Get the Vibe Commerce shopping cart app running in 5 minutes!

## Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

## Step 2: Start Backend Server

```bash
npm start
```

The backend will run on `http://localhost:5000`

**Note**: The database will be automatically created and seeded with 10 products on first run.

## Step 3: Install Frontend Dependencies

Open a new terminal window:

```bash
cd frontend
npm install
```

## Step 4: Start Frontend

```bash
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## That's it! 🎉

You should now see:
- A products grid with 10 items
- A cart button in the header
- Ability to add items, view cart, and checkout

## Testing the Features

1. **Add to Cart**: Hover over any product and click "Add to Cart"
2. **View Cart**: Click the "Cart" button in the header
3. **Update Quantities**: Use +/- buttons in the cart
4. **Remove Items**: Click "Remove" button
5. **Checkout**: Click "Proceed to Checkout", fill in name/email, and complete order

## Using Fake Store API (Bonus)

To use real products from Fake Store API, modify `frontend/src/services/api.js`:

```javascript
// Change the getProducts function to:
export const getProducts = async () => {
  try {
    const response = await api.get('/products?source=fakestore');
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};
```

Or test directly:
```bash
curl http://localhost:5000/api/products?source=fakestore
```

## Troubleshooting

**Port already in use?**
- Backend: Change `PORT` in `backend/server.js` or set `PORT=5001 npm start`
- Frontend: React will prompt to use a different port

**Database errors?**
- Delete `backend/database.sqlite` and restart the server

**Products not loading?**
- Check that backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled (it should be by default)

## Need Help?

Check the main [README.md](README.md) for detailed documentation.

