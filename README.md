# Scatch - E-Commerce Platform

## 🔐 Owner Credentials

**To access owner features (product creation):**
- **Email:** `karanacharya0987@gmail.com`
- **Password:** `karan@1234`

> **Note:** Only owners can create products. Regular users can browse, add to cart, and place orders.


 The application is deployed in Render,
**Access the application**
   - Open browser: `https://scatch-1-yvpl.onrender.com/shop`


---

## 📋 Overview

Scatch is a full-stack e-commerce web application built with Node.js, Express, and MongoDB. It allows users to browse products, add items to their cart, and place orders. Owners have special privileges to create and manage products.

---

## ✨ Features

### For Regular Users:
1. **User Registration & Authentication**
   - Register a new account
   - Login with email and password
   - Secure JWT-based authentication
   - Logout functionality

2. **Product Browsing**
   - View all available products in a responsive grid layout
   - See product images, names, and prices

3. **Shopping Cart**
   - Add products to cart
   - View cart with all selected items
   - Remove items from cart
   - See price breakdown (MRP, discounts, platform fee, shipping)
   - Calculate total bill automatically

4. **Order Placement**
   - Place orders from cart
   - Cart automatically empties after order placement
   - Success notifications for all actions

### For Owners:
1. **Product Management**
   - Create new products with:
     - Product image (upload)
     - Product name
     - Price
     - Discount percentage
     - Background color
     - Panel color
     - Text color
   - View all products created by owners

2. **Admin Dashboard**
   - Access admin panel at `/owners/admin`
   - Create products with custom styling
   - View all created products

---

## 🛠️ Technology Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **File Upload:** Multer
- **Frontend:** EJS templates, Tailwind CSS
- **Session Management:** Express Session, Connect Flash

---

## 📁 Project Structure

```
Scatch/
├── config/
│   ├── mongoose-connection.js    # MongoDB connection
│   └── multer-config.js          # File upload configuration
├── controllers/
│   └── authController.js        # Authentication logic
├── middlewares/
│   ├── isLoggedIn.js            # Check if user is logged in
│   └── isOwner.js               # Check if user is owner
├── models/
│   ├── user-model.js            # User schema
│   ├── owner-model.js           # Owner schema
│   └── product-model.js         # Product schema
├── routes/
│   ├── index.js                 # Main routes (shop, cart, orders)
│   ├── userRouter.js            # User authentication routes
│   ├── ownerRouter.js           # Owner routes
│   └── productRouter.js         # Product creation routes
├── views/
│   ├── index.ejs                # Home/login page
│   ├── shop.ejs                 # Product listing page
│   ├── cart.ejs                 # Shopping cart page
│   ├── createproducts.ejs       # Product creation form
│   ├── OwnersProducts.ejs       # All owner products view
│   └── partials/
│       ├── header.ejs           # Header navigation
│       └── footer.ejs           # Footer
└── app.js                       # Main application file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB running locally or MongoDB Atlas connection string

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Scatch
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   JWT_KEY=your-secret-jwt-key
   EXPRESS_SESSION_SECRET=your-session-secret
   MONGODB_URI=your-mongodb-connection-string
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   Or with auto-reload:
   ```bash
   node --watch app.js
   ```

---

## 📍 Available Routes

### Public Routes
- `GET /` - Home page (login/register)
- `POST /users/register` - User registration
- `POST /users/login` - User login
- `GET /owners/allproducts` - View all products (public)

### Protected User Routes (Requires Login)
- `GET /shop` - Browse products
- `GET /shop/cart` - View shopping cart
- `GET /addtocart/:productId` - Add product to cart
- `GET /removefromcart/:productId` - Remove product from cart
- `GET /shop/placeorder` - Place order (empties cart)
- `GET /users/logout` - Logout

### Owner Routes (Requires Owner Login)
- `GET /owners/admin` - Admin dashboard (product creation page)
- `POST /products/create` - Create a new product
- `GET /owners/allproducts` - View all products created by owners

---

## 🔄 How It Works

### User Flow:
1. **Registration/Login** → User creates account or logs in
2. **Browse Products** → View all available products in shop
3. **Add to Cart** → Click add button on any product
4. **View Cart** → See all cart items with price breakdown
5. **Place Order** → Confirm order, cart gets emptied

### Owner Flow:
1. **Login as Owner** → Use owner credentials
2. **Access Admin Panel** → Navigate to `/owners/admin`
3. **Create Product** → Fill form with product details and upload image
4. **Product Saved** → Product is added to database and linked to owner
5. **View Products** → See all created products at `/owners/allproducts`

---

## 🗄️ Database Models

### User Model
- `fullname` - User's full name
- `email` - Unique email address
- `password` - Hashed password
- `cart` - Array of product ObjectIds
- `orders` - Array of orders (future feature)

### Owner Model
- `fullname` - Owner's full name
- `email` - Owner's email
- `password` - Hashed password
- `product` - Array of product ObjectIds (products created by owner)

### Product Model
- `image` - Product image (stored as Buffer)
- `name` - Product name
- `price` - Product price
- `discount` - Discount percentage (default: 0)
- `bgcolor` - Background color for product card
- `panelcolor` - Panel color for product card
- `textcolor` - Text color for product card

---

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Owner-only routes for product creation
- Session management with Express Session

---

## 📝 Notes

- Only one owner can exist in the system (enforced in code)
- Products are linked to owners when created
- Cart is automatically cleared after placing an order
- Images are stored as Buffer in MongoDB
- Flash messages provide user feedback for all actions

---

## 🐛 Troubleshooting

- **MongoDB Connection Error:** Check your MongoDB connection string in `.env`
- **JWT Error:** Ensure `JWT_KEY` is set in `.env`
- **Image Upload Fails:** Check multer configuration and file size limits
- **Owner Access Denied:** Verify you're logged in with owner credentials

---

## 👤 Author

Built as part of Express.js learning project.
