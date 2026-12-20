
const express = require('express');
const helmet = require('helmet');

const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(helmet());
app.use(express.json());

// Welcome endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to the Product CRUD API'
    });
});

// Product routes
app.use('/api/products', productRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
