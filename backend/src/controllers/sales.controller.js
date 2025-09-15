import OverallState from "../models/overallState.model.js";
import errorHandler from "../middlewares/errorHandler.js";
import appError from "../utils/appError.js";
import statusText from "../utils/statusText.js";
import statusCode from "../utils/statusCode.js";

const getSales = errorHandler( async(req, res, next) => {
    const overallState = await OverallState.find().lean();
    if(!overallState){
        const error = appError.create("Not Found", statusCode.NOT_FOUND, statusText.ERROR);
        return next(error)
    };
    res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {overallState: overallState[0]}});
});

export {
    getSales
}