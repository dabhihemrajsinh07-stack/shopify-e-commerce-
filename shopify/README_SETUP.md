# Shopify Clone - E-Commerce Website (HTML, CSS, JavaScript, PHP)

A complete e-commerce website built with vanilla HTML, CSS, JavaScript, and PHP, inspired by top-rated sites like Amazon and Shopify. Features include shopping cart, order tracking, customer care, and user authentication with beautiful animations.

## Features

### Core Features
- **Product Catalog**: Browse and search through 12+ sample products
- **Shopping Cart**: Full cart functionality with add/remove items, quantity updates, and price calculations
- **User Authentication**: Login, register, and session management with PHP backend
- **Order Tracking**: Real-time order tracking with detailed timeline and status updates
- **Customer Care**: Contact forms, FAQs, and multiple support channels
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### Advanced Features
- **Beautiful Animations**: Smooth CSS transitions and JavaScript animations
- **Search & Filter**: Advanced product filtering by category, price, and search terms
- **Cart Sidebar**: Slide-out cart with real-time updates
- **Order Management**: Complete order system with tracking numbers
- **Newsletter Subscription**: Email subscription functionality
- **Database Integration**: MySQL database with PHP backend

## Technology Stack

### Frontend
- **HTML5**: Semantic markup and modern structure
- **CSS3**: Advanced styling with animations, gradients, and responsive design
- **JavaScript (ES6+)**: Vanilla JavaScript with modern features
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Inter font for typography

### Backend
- **PHP 8+**: Server-side scripting and API endpoints
- **MySQL**: Database for users, products, orders, and support
- **PDO**: Database connectivity with prepared statements
- **JWT-like Authentication**: Token-based session management

## Project Structure

```
shopify/
|
|-- index.html              # Main homepage
|-- css/
|   |-- style.css           # Complete styling with animations
|-- js/
|   |-- script.js           # All JavaScript functionality
|-- api/
|   |-- auth.php            # User authentication API
|   |-- orders.php          # Order management API
|   |-- support.php         # Customer support API
|   |-- setup_database.php  # Database setup script
|-- README_SETUP.md         # This file
```

## Installation and Setup

### Prerequisites
- XAMPP, WAMP, MAMP, or similar web server with PHP and MySQL
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Modern web browser

### Step 1: Setup Database

1. Start your web server (Apache) and MySQL database
2. Open your browser and navigate to: `http://localhost/shopify/api/setup_database.php`
3. This will create the database `shopify_db` and all necessary tables
4. Sample data will be automatically inserted

### Step 2: Configure Database Connection

Open the PHP files in the `api/` directory and update the database credentials if needed:

```php
$host = 'localhost';
$dbname = 'shopify_db';
$username = 'root';
$password = ''; // Your MySQL password
```

### Step 3: Access the Website

Open your browser and navigate to: `http://localhost/shopify/`

The website should load with all features fully functional.

## Features in Detail

### 1. Product Catalog
- **12 Sample Products**: Electronics, Fashion, Sports, and Home categories
- **Advanced Filtering**: Filter by category with animated tabs
- **Search Functionality**: Real-time search across product names and descriptions
- **Sorting Options**: Sort by name, price (low to high/high to low), and rating
- **Product Cards**: Beautiful cards with images, ratings, prices, and add-to-cart buttons
- **Discount Display**: Shows percentage discounts and sale prices

### 2. Shopping Cart System
- **Slide-out Cart**: Animated sidebar cart with smooth transitions
- **Real-time Updates**: Cart count and total update instantly
- **Quantity Management**: Increase/decrease quantities with animated buttons
- **Remove Items**: Remove products from cart with confirmation
- **Price Calculation**: Automatic calculation of subtotal and total
- **Local Storage**: Cart persists across page refreshes
- **Empty State**: Friendly empty cart message with continue shopping button

### 3. User Authentication
- **Login System**: Secure login with email and password
- **Registration**: User registration with form validation
- **Session Management**: Token-based authentication with PHP
- **Profile Management**: User profile display and management
- **Password Security**: Password hashing with PHP's password_hash()
- **Session Expiry**: 24-hour session expiration

### 4. Order Tracking
- **Order Creation**: Complete order processing with unique order numbers
- **Tracking Numbers**: Automatic tracking number generation
- **Timeline Display**: Visual timeline of order progress
- **Status Updates**: Order placed, shipped, in-transit, delivered
- **Location Tracking**: Current package location display
- **Order History**: View all past orders for logged-in users

### 5. Customer Care System
- **Contact Form**: Multi-field contact form with validation
- **Support Categories**: Different support request categories
- **FAQ Section**: Expandable FAQ with smooth animations
- **Multiple Contact Methods**: Phone, email, and live chat information
- **Newsletter Subscription**: Email newsletter signup
- **Request Tracking**: Support request ID generation

### 6. Design and Animations
- **Modern UI**: Clean, professional design inspired by top e-commerce sites
- **Gradient Effects**: Beautiful gradient backgrounds and buttons
- **Hover Animations**: Smooth hover effects on all interactive elements
- **Loading Animations**: Fade-in and slide animations for content
- **Micro-interactions**: Button clicks, form submissions, and cart updates
- **Responsive Grid**: Flexible grid layouts that adapt to screen size

### 7. Responsive Design
- **Mobile-First**: Optimized for mobile devices first
- **Breakpoints**: Responsive breakpoints for tablet and desktop
- **Touch-Friendly**: Large touch targets for mobile users
- **Adaptive Navigation**: Hamburger menu for mobile devices
- **Flexible Layouts**: Content reorganizes based on screen size

## API Endpoints

### Authentication API (`api/auth.php`)
- `POST /api/auth.php?action=login` - User login
- `POST /api/auth.php?action=register` - User registration
- `POST /api/auth.php?action=logout` - User logout
- `GET /api/auth.php?action=check` - Check authentication status

### Orders API (`api/orders.php`)
- `POST /api/orders.php?action=create` - Create new order
- `GET /api/orders.php?action=track` - Track order by number
- `GET /api/orders.php?action=history` - Get user order history
- `GET /api/orders.php?action=details` - Get order details

### Support API (`api/support.php`)
- `POST /api/support.php?action=contact` - Submit support request
- `POST /api/support.php?action=newsletter` - Subscribe to newsletter
- `GET /api/support.php?action=faqs` - Get FAQ list

## Database Schema

### Tables Created
1. **users** - User accounts and profiles
2. **user_sessions** - Authentication tokens and sessions
3. **products** - Product catalog
4. **orders** - Order information
5. **order_items** - Individual order items
6. **order_tracking** - Order tracking information
7. **tracking_history** - Tracking timeline
8. **support_requests** - Customer support tickets
9. **newsletter_subscribers** - Newsletter subscriptions
10. **faqs** - Frequently asked questions

## Sample Data

The setup script automatically inserts:
- **12 Sample Products**: Across 4 categories with realistic data
- **6 FAQs**: Common customer questions and answers
- **Sample Orders**: For testing tracking functionality

## Customization

### Adding New Products
Update the JavaScript products array in `js/script.js` or add to database:

```javascript
{
    id: 13,
    name: "New Product",
    price: 99.99,
    image: "image-url",
    category: "electronics",
    description: "Product description",
    rating: 4.5,
    inStock: true,
    featured: false,
    discount: 0
}
```

### Styling Customization
- **Colors**: Modify CSS variables in `css/style.css`
- **Fonts**: Change Google Fonts import in `index.html`
- **Animations**: Adjust CSS animation durations and keyframes
- **Layout**: Modify grid layouts and responsive breakpoints

### PHP Configuration
- **Database**: Update connection details in all API files
- **Email**: Configure email settings for notifications
- **Security**: Add additional validation and sanitization

## Security Features

- **SQL Injection Protection**: PDO prepared statements
- **XSS Protection**: Input sanitization and output encoding
- **Password Security**: PHP password hashing
- **Session Security**: Token-based authentication with expiration
- **CSRF Protection**: Form validation and token checking

## Performance Optimizations

- **Lazy Loading**: Images load as needed
- **Local Storage**: Cart data stored locally
- **Minified CSS**: Optimized stylesheets
- **Efficient Queries**: Optimized database queries
- **Caching**: Browser caching for static assets

## Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile
- **Desktop**: Full support on all major desktop browsers
- **Graceful Degradation**: Works with reduced functionality in older browsers

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure MySQL is running
   - Check database credentials in PHP files
   - Run the setup script again

2. **Cart Not Working**
   - Check browser console for JavaScript errors
   - Ensure local storage is enabled
   - Verify JavaScript file is loading

3. **Login Issues**
   - Check PHP error logs
   - Verify database tables exist
   - Ensure session cookies are enabled

4. **Styling Issues**
   - Clear browser cache
   - Check CSS file path
   - Verify Font Awesome is loading

## Future Enhancements

- **Payment Integration**: Stripe/PayPal integration
- **Product Reviews**: User review system
- **Wishlist**: Save products for later
- **Admin Panel**: Product and order management
- **Email Notifications**: Automated email system
- **Multi-language**: Internationalization support
- **Advanced Search**: Full-text search with filters

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify all setup steps were completed
3. Check browser console for errors
4. Review PHP error logs

---

**Happy Shopping!** This complete e-commerce solution is ready to use and can be easily customized for your specific needs.
