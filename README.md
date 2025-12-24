# Stock API

API de gestion de stock pour une petite boutique.

Stack: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, dotenv.

## Structure

/stock-api
 - server.js
 - /config/db.js
 - /models
 - /controllers
 - /routes
 - /middlewares
 - .env.example

## Installation

1. Clone le projet et place-toi dans `stock-api`.
2. Copier `.env.example` en `.env` et ajuster les variables.
3. Installer les dépendances:

```bash
npm install
```

4. Lancer en mode développement (nodemon requis):

```bash
npm run dev
```

## Routes principales

- POST `/api/auth/register` { username, password, role }
- POST `/api/auth/login` { username, password }

Produits (toutes protégées par JWT):
- POST `/api/products` create product
- GET `/api/products` list products
- GET `/api/products/:id` read product
- PATCH `/api/products/:id` update
- DELETE `/api/products/:id` delete (admin only)

Stock:
- POST `/api/stock/in` { productId, quantity, date? }
- POST `/api/stock/out` { productId, quantity, date? }
- GET `/api/stock/history` list movements
- GET `/api/stock/alerts` products with stock <= minStock
- GET `/api/stock/stats` basic statistics

## Postman examples

1) Register
POST /api/auth/register
Body (JSON):
{
  "username": "admin",
  "password": "secret",
  "role": "admin"
}

2) Login
POST /api/auth/login
Body (JSON):
{
  "username": "admin",
  "password": "secret"
}

Copy the returned `token` and set an `Authorization` header for protected routes:

Header:
Authorization: Bearer <token>

3) Create product
POST /api/products
Body:
{
  "name": "Savon",
  "category": "Hygiène",
  "price": 1.5,
  "stock": 50,
  "minStock": 5
}

4) Stock IN
POST /api/stock/in
Body:
{
  "productId": "<PRODUCT_ID>",
  "quantity": 20
}

5) Stock OUT
POST /api/stock/out
Body:
{
  "productId": "<PRODUCT_ID>",
  "quantity": 5
}

## Améliorations possibles
- Validation with `Joi` or `express-validator`.
- Pagination & filters for products and history.
- Soft-delete products instead of hard delete.
- Rate limiting and request logging to files.
- Move secrets into a secret manager for production.
- Add unit/integration tests and CI pipeline.

*** End of README
