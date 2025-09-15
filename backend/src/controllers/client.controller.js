import mongoose from "mongoose";
import Product from '../models/product.model.js';
import ProductState from '../models/productState.model.js';
import User from '../models/user.model.js'
import errorHandler from "../middlewares/errorHandler.js";
import appError from "../utils/appError.js";
import statusCode from "../utils/statusCode.js";
import statusText from "../utils/statusText.js";
import Transaction from "../models/transaction.model.js";
import getCountryIso3 from "country-iso-2-to-3";

// Product Routes Handlers 

const getProducts = errorHandler( async (req, res, next) => {
    const products = await Product.find({}, {'__v': false}).lean();
    if(products.length === 0 || !products){
        return res.status(statusCode.OK).json({status: statusText.SUCCESS, data: [], message: 'No Products Found'});
    };

    const productWithState = await Promise.all(
        products.map(async(el) => {
            const state = await ProductState.find({productId: el._id})
            return {...el, state}
        })
    );
    
    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {products: productWithState}});
});

const getProduct = errorHandler( async (req, res, next) => {
    const productId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(productId)){
        const error = appError.create('Invalid id', statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error);
    };

    const targetProduct = await Product.findById(productId).lean();
    if(!targetProduct) {
        const error = appError.create('Product Not Found', statusCode.NOT_FOUND, statusText.ERROR);
        return next(error);
    };

    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {product: targetProduct}});
});

const createNewProduct = errorHandler( async (req, res, next) => {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {products: newProduct}});
});

const updateProduct = errorHandler( async(req, res, next) => {
    const productId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(productId)){
        const error = appError.create('Invaild id', statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error);
    };

    const isExisting = await Product.findOne({_id: productId});
    if(!isExisting){
        const error = appError.create('Product Not Found', statusCode.NOT_FOUND, statusText.ERROR);
        return next(error);
    };

    await Product.updateOne({_id: isExisting._id}, {$set: {...req.body}});
    res.status(statusCode.OK).json({status: statusText.SUCCESS, message: "Updated successfully"});
});

const deleteProduct = errorHandler( async(req, res, next) => {
    const productId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(productId)){
        const error = appError.create('Invaild id', statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error);
    };

    const targetProduct = await Product.findByIdAndDelete(productId);
    if(!targetProduct){
        const error = appError.create('Product Not Found', statusCode.NOT_FOUND, statusText.ERROR);
        return next(error);
    };
    res.status(statusCode.OK).json({status: statusText.SUCCESS, message: "Deleted successfully"});
});



// Customers Routes Handlers 

const getCustomers = errorHandler( async (req, res, next) => {
    const customers = await User.find({role: 'user'}).lean().select('-password');
    if(!customers || customers.length === 0){
        return res.status(statusCode.OK).json({status: statusText.SUCCESS, data: [], message: 'No Products Found'});
    }
    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {customers}});
});

const getCustomer = errorHandler( async (req, res, next) => {
    const customerId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(customerId)){
        const error = appError.create('Invalid id', statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error);
    };

    const customer = await User.findById(customerId).lean();
    if(!customer){
        const error = appError.create('Customer Not Found', statusCode.NOT_FOUND, statusText.ERROR);
        return next(error);
    };

    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {customer}});
});

const createCustomer = errorHandler( async (req, res, next) => {
    const newCustomer = new User(req.body);
    await newCustomer.save();
    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {customer: newCustomer}});
});

const updateCustomer = errorHandler( async (req, res, next) => {
    const customerId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(customerId)){
        const error = appError.create('Invaild id', statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error);
    };

    const isExisting = await User.findOne({_id: customerId});
    if(!isExisting){
        const error = appError.create('Customer Not Found', statusCode.NOT_FOUND, statusText.ERROR);
        return next(error);
    };

    await User.updateOne({_id: isExisting._id}, {$set: {...req.body}});
    res.status(statusCode.OK).json({status: statusText.SUCCESS, message: "Updated successfully"});
});

const deleteCustomer = errorHandler( async (req, res, next) => {
    const customerId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(customerId)){
        const error = appError.create('Invaild id', statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error);
    };

    const targetUser = await User.findByIdAndDelete(customerId);
    if(!targetUser){
        const error = appError.create('User Not Found', statusCode.NOT_FOUND, statusText.ERROR);
        return next(error);
    };
    res.status(statusCode.OK).json({status: statusText.SUCCESS, message: "Deleted successfully"});
});



// Transactions Route Handler 

const getTransactions = errorHandler(async (req, res, next) => {
    try {
        const { page = 1, pageSize = 20, sort = null, search = "" } = req.query;

    const escapeRegExp = (str = "") => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const generateSort = () => {
        const sortParsed = JSON.parse(sort);
        return {
            [sortParsed.field]: sortParsed.sort === "asc" ? 1 : -1,
        };
    };

    const sortFormatted = sort ? generateSort() : {};
    
    const query = search
    ? {
        $or: [
                { cost: { $regex: escapeRegExp(search), $options: "i" } },
                { userId: { $regex: escapeRegExp(search), $options: "i" } },
            ],
        }
    : {};

    const transactions = await Transaction.find(query)
        .sort(sortFormatted)
        .skip((page - 1) * pageSize)
        .limit(Number(pageSize));
        
        const totalTransactions = await Transaction.countDocuments(query);
        
        res.status(statusCode.OK).json({
            status: statusText.SUCCESS,
        data: { transactions, totalTransactions },
    });
} catch (error) {
    return next(error);
}
});

// Geography Route Handler 

const getGeography = errorHandler( async (req, res, next) => {
    const users = await User.find().select('-password').lean();
    if(!users){
        const error = appError.create("No Users Found", statusCode.NOT_FOUND, statusText.ERROR);
        return next(error)
    };

    const mappedLocations = users.reduce((acc, {country}) => {
        const countryISO3 = getCountryIso3(country);
        if(!acc[countryISO3]){
            acc[countryISO3] = 0;
        }
        acc[countryISO3]++
        return acc
    }, {});

    const formattedLocations = Object.entries(mappedLocations).map(([country, count]) => {
        return {id: country, value: count}
    });

    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {formattedLocations}});
})

export {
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
};