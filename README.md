# Abeez Ventures - Clothing Store Catalog

A pure frontend catalog application for browsing products and placing orders via WhatsApp.

## Features

- 📦 Product catalog with categories (Bedspread, Pillowcase, Blanket)
- 🔍 Real-time product search
- 🛒 Shopping cart with localStorage persistence
- 📱 WhatsApp order integration
- 💯 No backend required - runs entirely in the browser

## Project Structure

```
clothing-store-frontend/
├── config/
│   └── app-config.js          # Application configuration
├── data/
│   └── products.js            # Product catalog data
├── scripts/
│   ├── services/
│   │   ├── cart-service.js    # Cart management
│   │   └── product-service.js # Product operations
│   ├── utils/
│   │   └── ui-helpers.js      # UI utility functions
│   ├── cart.js                # Cart page logic
│   ├── cartCount.js           # Cart badge counter
│   ├── item.js                # Product details page
│   ├── scripts.js             # Main products page
│   └── search.js              # Search functionality
├── styles/                    # CSS files
├── images/                    # Product images
├── index.html                 # Homepage
├── shop.html                  # Shop page
├── cart.html                  # Cart page
├── item.html                  # Product details page
└── contactUs.html             # Contact page
```

## How to Use

### Running the Application

Simply open `index.html` in your web browser. No server or build process required!

**Option 1: Direct Open**
- Double-click `index.html`
- Or right-click → Open with → Your browser

**Option 2: Local Server (Optional)**
If you prefer using a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000
```

Then visit: `http://localhost:8000`

### Configuration

Edit `config/app-config.js` to customize:

- **WhatsApp Number**: Change the phone number for orders
- **Store Name**: Update store branding
- **Currency**: Modify currency symbol and format
- **Categories**: Add or remove product categories

### Adding Products

Edit `data/products.js` to add, remove, or modify products:

```javascript
{
  product_id: 16,
  name: 'Your Product Name',
  description: 'Product description',
  price: 50000,
  category: 'Bedspread', // or 'Pillowcase', 'Blanket'
  size: 'Queen',
  availability: true,
  colors: ['Color1', 'Color2'],
  mainImageUrl: 'bedspreds/your-image.jpg',
  auxiliaryImages: 'bedspreds/image1.jpg,bedspreds/image2.jpg'
}
```

### WhatsApp Integration

When customers click "Proceed to Buy":
1. Cart contents are formatted into a message
2. Opens WhatsApp with pre-filled order details
3. Customer can review and send to your business number
4. Cart is automatically cleared after sending

## Features Breakdown

### Product Catalog
- Browse all products or filter by category
- View product details with image gallery
- Check availability status
- See product descriptions and pricing

### Shopping Cart
- Add/remove items
- Adjust quantities
- View subtotals and total
- Persistent across page refreshes

### Search
- Real-time search as you type
- Searches product names, descriptions, and categories
- Click results to view product details

### Mobile Responsive
- Fully responsive design
- Mobile-friendly navigation
- Touch-optimized interface

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## No Dependencies

This application runs entirely in vanilla JavaScript with no external dependencies or build tools required.

## Customization

### Changing Colors/Styles
Edit CSS files in the `styles/` folder

### Modifying Layout
Edit HTML files directly

### Adding New Pages
1. Create new HTML file
2. Include the same script tags as other pages
3. Add navigation links

## Support

For issues or questions, contact via the Contact Us page or WhatsApp.

## License

ISC
