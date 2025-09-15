import User from '../models/user.model.js';
import OverallState from '../models/overallState.model.js';
import Transaction from '../models/transaction.model.js';
import errorHandler from '../middlewares/errorHandler.js'
import statusCode from '../utils/statusCode.js';
import statusText from '../utils/statusText.js';
import mongoose from 'mongoose';
import appError from '../utils/appError.js'

// User Routes Handlers

const getUser = errorHandler( async (req, res, next) => {
    const userId = req.params.id;

    if(!mongoose.Types.ObjectId.isValid(userId)){
        const error = appError.create('Invalid id', statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error)
    };

    const user = await User.findById(userId).select('-password');
    if(!user){
        const error = appError.create('User not found', statusCode.NOT_FOUND, statusText.ERROR);
        return next(error)
    };

    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {user}})
});

const createUser = errorHandler( async (req, res, next) => {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {user: newUser}});
});

const deleteUser = errorHandler(async (req, res, next) => {
    const userId = req.params.id;
    if(!mongoose.Types.ObjectId.isValid(userId)){
        const error = appError.create('Invalid id', statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error)
    };

    const targetUser = await User.findByIdAndDelete(userId);
    if(!targetUser){
        const error = appError.create('User not found', statusCode.NOT_FOUND, statusText.ERROR);
        return next(error)
    };
    res.json({status: statusText.SUCCESS, message: "User deleted successfully"});
})

const getDashboardStates = errorHandler( async(req, res, next) => {
    const currentMonth = "November";
    const currentYear = 2021;
    const currentDay = "2021-11-15";

    const transactions = await Transaction.find().limit(50).sort({createdOn: -1});
    if(!transactions) return next(appError.create("No transactions found", statusCode.NOT_FOUND, statusText.FAIL));

    const overallState = await OverallState.find({year: currentYear});
    if(!overallState) return next(appError.create("OverallState not found", statusCode.NOT_FOUND, statusText.FAIL));
    
    const { totalCustomers, yearlyTotalSoldUnits, yearlySalesTotal, monthlyData, salesByCategory } = overallState[0];
    
    const thisMonthlyStates = overallState[0].monthlyData.find(({month}) => {
        return month === currentMonth
    });

    const todayStates = overallState[0].dailyData.find(({day}) => {
        return day === currentDay
    });

    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {totalCustomers, yearlyTotalSoldUnits, yearlySalesTotal, monthlyData, salesByCategory, thisMonthlyStates, todayStates, transactions}});
});

export {getUser, createUser, deleteUser, getDashboardStates};