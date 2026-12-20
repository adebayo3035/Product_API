# Product CRUD API

A simple REST API built with Node.js and Express.js for managing products. It allows users to create, view, update and delete products.

## Technologies
- Node.js
- Express.js
- Helmet
- Git & GitHub

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/adebayo3035/Product_API.git
```

### 2. Navigate to the project folder

```bash
cd Product_API
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Create a product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get a product by ID |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Product Details

Each product has the following fields:

- ID
- Name
- Description
- SKU
- Category
- Brand
- Price
- Quantity
- Currency
- Status
- Manufacturer
- Created At
- Updated At

## Validation

The API checks for required fields, valid input types and duplicate product names or SKUs. It also validates product prices, quantities, currency and status.

## Data Storage

Products are stored in an in-memory array. This means all product data will be lost when the server is restarted.

## Testing

The API can be tested using Postman or any other API testing tool.