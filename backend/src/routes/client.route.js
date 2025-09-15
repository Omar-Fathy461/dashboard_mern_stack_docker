import express from 'express';
import { 
    getProducts, 
    getProduct, 
    createNewProduct, 
    updateProduct, 
    deleteProduct, 
    getCustomers, 
    getCustomer, 
    createCustomer, 
    updateCustomer, 
    deleteCustomer,
    getTransactions,
    getGeography
    } from '../controllers/client.controller.js';

const router = express.Router();


// Products Routes
router
    .get('/products', getProducts)
    .get('/products/:id', getProduct)
    .post('/products', createNewProduct)
    .patch('/products/:id', updateProduct)
    .delete('/products/:id', deleteProduct);

// Customers Routes
router
    .get('/customers', getCustomers)
    .get('/customers/:id', getCustomer)
    .post('/customers', createCustomer)
    .patch('/customers/:id', updateCustomer)
    .delete('/customers/:id', deleteCustomer);

// Transactions Route
router
.get('/transactions', getTransactions);

// Geography Route
router
.get('/geography', getGeography);


export default router;