# Task Admin Portal

## Overview

This repository is a monorepo for an admin dashboard.

- `frontend/` is a React + Vite app for category, product and cart management.
- `backend/` is an Express API server with MongoDB, authentication, file upload and CRUD endpoints.

## Tech stack

### Backend
- Node.js + Express
- MongoDB + Mongoose
- bcrypt + jsonwebtoken for authentication
- multer for uploads
- cors + dotenv for configuration

### Frontend
- React 18 + Vite
- React Router v6
- Axios
- Tailwind CSS + custom UI components
- Formik + Yup for forms
- React Toastify for notifications

## Prerequisites

- Node.js 16+ and npm 8+
- MongoDB available locally or through Atlas

## Environment variables

### Backend (`backend/.env`)
```
PORT=3003
MONGO_URI=<your-mongo-uri>
JWT_SECRET=<your-jwt-secret>
WEB_URL=http://localhost:3003
```

### Frontend (`frontend/.env`)
```
VITE_BACKEND_URL=http://localhost:3003
```

## Setup

### Backend
1. `cd backend`
2. `npm install`
3. Create or update `backend/.env`
4. `npm run dev`

The backend runs on `http://localhost:3003` by default.

### Frontend
1. `cd frontend`
2. `npm install`
3. Create or update `frontend/.env`
4. `npm run dev`

The frontend runs on the Vite dev server, typically `http://localhost:5173`.

## Available scripts

### Backend
- `npm run dev` — run backend in development with `nodemon`
- `npm start` — run backend with Node

### Frontend
- `npm run dev` — run Vite dev server
- `npm run build` — create production build
- `npm run preview` — preview production build
- `npm run lint` — run ESLint on `src/`
- `npm run format` — run Prettier on `src/`

## API reference

### Authentication
- `POST /api/auth/register` — register user
- `POST /api/auth/login` — login user
- `POST /api/auth/VerifiedOtp` — verify OTP

### User
- `POST /api/user/userProfile` — protected profile endpoint

### Category
- `POST /api/category/add_category` — create category
- `GET /api/category/category_list` — list categories
- `PUT /api/category/edit_category` — update category
- `DELETE /api/category/delete_category` — delete category
- `DELETE /api/category/delete_category/:id` — delete category by ID

### Product
- `POST /api/product/add_product` — create product
- `GET /api/product/product_list` — list products
- `PUT /api/product/edit_product` — update product
- `DELETE /api/product/delete_product` — delete product
- `DELETE /api/product/delete_product/:id` — delete product by ID

### Cart
- `POST /api/cart/add_to_cart` — add product to cart
- `PUT /api/cart/update_to_cart` — update quantity
- `GET /api/cart/get_cart` — fetch cart items
- `DELETE /api/cart/remove_cart` — remove cart item

## Project layout

- `frontend/` — React app
- `backend/` — Express API
- `uploads/` — runtime uploads storage

## Notes

- The frontend uses `localStorage` for auth tokens.
- The backend requires a valid JWT in `Authorization: Bearer <token>` for protected routes.
- Make sure `VITE_BACKEND_URL` matches the backend URL in development.
 