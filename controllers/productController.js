
const { randomUUID } = require('crypto');
const products = require('../data/products');

// Create a new product
const createProduct = (req, res) => {
    const {
        name,
        description,
        sku,
        category,
        brand,
        price,
        quantity,
        currency,
        status,
        manufacturer
    } = req.body;

    // Check required fields
    const requiredFields = {
        name,
        description,
        sku,
        category,
        brand,
        price,
        quantity,
        currency,
        manufacturer
    };

    const missingFields = Object.entries(requiredFields)
        .filter(([key, value]) =>
            value === undefined ||
            value === null ||
            (typeof value === 'string' && !value.trim())
        )
        .map(([key]) => key);

    if (missingFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Some required fields are missing',
            missingFields
        });
    }

    // Check input data types
    if (
        typeof name !== 'string' ||
        typeof sku !== 'string' ||
        typeof description !== 'string' ||
        typeof category !== 'string' ||
        typeof brand !== 'string' ||
        typeof currency !== 'string' ||
        typeof manufacturer !== 'string'
    ) {
        return res.status(400).json({
            success: false,
            message: 'Invalid input data types'
        });
    }

    // Validate price
    if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Price must be a valid number greater than zero'
        });
    }

    // Validate quantity
    if (!Number.isInteger(quantity) || quantity < 0) {
        return res.status(400).json({
            success: false,
            message: 'Quantity must be a non-negative integer'
        });
    }

    // Sanitize string inputs
    const sanitizedName = name.trim();
    const sanitizedSku = sku.trim().toUpperCase();

    // Duplicate product name check (case-insensitive)
    const duplicateName = products.find(
        product => product.name.toLowerCase() === sanitizedName.toLowerCase()
    );

    if (duplicateName) {
        return res.status(409).json({
            success: false,
            message: 'A product with this name already exists'
        });
    }

    // Duplicate SKU check
    const duplicateSku = products.find(
        product => product.sku.toLowerCase() === sanitizedSku.toLowerCase()
    );

    if (duplicateSku) {
        return res.status(409).json({
            success: false,
            message: 'A product with this SKU already exists'
        });
    }

    // Validate product status
    const allowedStatuses = ['active', 'inactive', 'discontinued'];

    const productStatus = status === undefined ? 'active' : status;

    if (
        typeof productStatus !== 'string' ||
        !allowedStatuses.includes(productStatus.toLowerCase())
    ) {
        return res.status(400).json({
            success: false,
            message: 'Status must be active, inactive or discontinued'
        });
    }

    // Validate currency
    const validCurrencies = ['NGN', 'USD', 'GBP', 'EUR'];

    const productCurrency = currency.trim().toUpperCase();

    if (!validCurrencies.includes(productCurrency)) {
        return res.status(400).json({
            success: false,
            message: 'Unsupported currency'
        });
    }

    // Create product object
    const newProduct = {
        id: randomUUID(),
        name: sanitizedName,
        description: description.trim(),
        sku: sanitizedSku,
        category: category.trim(),
        brand: brand.trim(),
        price,
        quantity,
        currency: productCurrency,
        status: productStatus.toLowerCase(),
        manufacturer: manufacturer.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    // Store product in memory
    products.push(newProduct);

    return res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: newProduct
    });
};

// Get all products
const getAllProducts = (req, res) => {

    if (products.length === 0) {
        return res.status(200).json({
            success: true,
            message: 'No products found',
            count: 0,
            data: []
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Products retrieved successfully',
        count: products.length,
        data: products
    });
};

// Get product by ID
const getProductById = (req, res) => {

    const { id } = req.params;

    // Validate ID
    if (!id || typeof id !== 'string' || !id.trim()) {
        return res.status(400).json({
            success: false,
            message: 'A valid product ID is required'
        });
    }

    // Find product
    const product = products.find(
        item => item.id === id.trim()
    );

    // Check if product exists
    if (!product) {
        return res.status(404).json({
            success: false,
            message: 'Product not found'
        });
    }

    return res.status(200).json({
        success: true,
        message: 'Product retrieved successfully',
        data: product
    });
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById
};
