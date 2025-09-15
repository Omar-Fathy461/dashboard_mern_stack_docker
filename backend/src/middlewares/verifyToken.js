import jwt from 'jsonwebtoken';
import statusCode from '../utils/statusCode.js';
import statusText from '../utils/statusText.js';
import appError from '../utils/appError.js';

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['Authorization'] || req.headers['authorization'];

    if(!authHeader){
        const error = appError.create('Token is required', statusCode.NOT_AUTHORIZED, statusText.FAIL)
        return next(error)
    }

    const token = authHeader.split(" ")[1];

    try{
        const currentUser = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.currentUser = currentUser
        next()
    }catch(err){
        const error = appError.create('Invalid Token', statusCode.NOT_AUTHORIZED, statusText.FAIL)
        return next(error)
    }
};

export default verifyToken;