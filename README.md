# E-Commerce Web Application

## Project Overview
The E-Commerce Web Application is a web-based platform designed to display products and provide basic shopping cart functionality. Users can browse available products, view product details, add items to their cart, update quantities, remove products, and proceed to a basic checkout interaction.

## Features
- Display products dynamically from the database.
- View product names, descriptions, prices, images, and stock availability.
- Add products to the shopping cart.
- Update product quantities.
- Remove products from the cart.
- Calculate cart subtotal and total amount.
- Basic checkout functionality.
- Contact form interface.
- Backend API for product management.
- MySQL database connectivity.

## Technologies Used

**Frontend:**
- HTML
- CSS
- JavaScript

**Backend:**
- Node.js
- Express.js

**Database:**
- MySQL

**Dependencies:**
- Express
- CORS
- MySQL2
- dotenv
- bcryptjs
- jsonwebtoken

## Project Structure

```text
ecommerce-web-app-main/
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── routes/
│       └── productroutes.js
└── frontend/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── server.js
    └── package.json
```

## Prerequisites

Before running the project, install:

- Node.js
- npm
- MySQL Server

## Database Setup

1. Open MySQL.
2. Create a database:

```sql
CREATE DATABASE ecommerce_db;
```

3. Create the products table:

```sql
USE ecommerce_db;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image TEXT,
    stock INT DEFAULT 0
);
```

4. Configure your MySQL database credentials in `backend/db.js`.

## Installation and Execution

### Step 1: Start the Backend

Open the terminal and navigate to the backend folder:

```bash
cd backend
npm install
node server.js
```

The backend server runs at:

`http://localhost:5000`

### Step 2: Run the Frontend

Open `frontend/index.html` in your browser.

You can also use the Live Server extension in Visual Studio Code.

Make sure the backend server is running to retrieve product information.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| GET | `/api/test-db` | Test database connection |
| GET | `/api/products` | Retrieve all products |
| GET | `/api/products/:id` | Retrieve a product by ID |
| POST | `/api/products` | Add a new product |
| DELETE | `/api/products/:id` | Delete a product |

## Future Enhancements

- User registration and login.
- Secure payment gateway integration.
- Order management system.
- Improved product management.
- Database-based shopping cart.
- Enhanced security and validation.

## Conclusion

The E-Commerce Web Application demonstrates the integration of frontend technologies, backend development, and database management to create a basic online shopping platform. It provides practical experience in web development, API integration, and database connectivity.

## Author

Developed as an E-Commerce Web Application project.
