import mongoose from 'mongoose';
import User from '../models/user.model.js';
import Transaction from '../models/transaction.model.js';
import errorHandler from '../middlewares/errorHandler.js';
import statusText from '../utils/statusText.js';
import statusCode from '../utils/statusCode.js';
import appError from '../utils/appError.js';


const getAdmins = errorHandler(async (req, res, next) => {
    const admins = await User.find({role: 'admin'}).lean().select('-password');
        if(!admins || admins.length === 0){
            return res.status(statusCode.OK).json({status: statusText.SUCCESS, data: [], message: 'No Products Found'});
        }
        res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {admins}});
});


const getUserPerformance = errorHandler(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    const error = appError.create("Invalid id", statusCode.BAD_REQUEST, statusText.FAIL);
    return next(error);
  }

  const userWithStates = await User.aggregate([
    { $match: { _id: new mongoose.Types.ObjectId(id) } },
    {
      $lookup: {
        from: "affiliatestates",
        localField: "_id",
        foreignField: "userId",
        as: "affiliateStates"
      },
    },
    { $unwind: { path: "$affiliateStates", preserveNullAndEmptyArrays: true } }
  ]);

  if (!userWithStates || userWithStates.length === 0) {
    const error = appError.create("User not found", statusCode.NOT_FOUND, statusText.FAIL);
    return next(error);
  }

  const affiliateSales = userWithStates[0].affiliateStates?.affiliateSales || [];

  const saleTransaction = await Promise.all(
    affiliateSales.map((id) => Transaction.findById(id))
  );

  const filteredSaleTransactions = saleTransaction.filter((el) => el !== null);

  res.status(statusCode.OK).json({
    status: statusText.SUCCESS,
    data: {
      user: userWithStates[0],
      sales: filteredSaleTransactions,
    }
  });
});


export {getAdmins, getUserPerformance}