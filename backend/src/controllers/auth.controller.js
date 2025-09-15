import bcrypt from 'bcrypt';
import generateJWT from '../utils/generateJWT.js'
import User from '../models/user.model.js';
import errorHandler from '../middlewares/errorHandler.js'
import statusCode from '../utils/statusCode.js';
import statusText from '../utils/statusText.js';
import appError from '../utils/appError.js';


const register = errorHandler(async (req, res, next) => {
    const {name, email, password} = req.body;

    const isExisting = await User.findOne({email});
    if(isExisting){
        const error = appError.create("User is already exists", statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error);
    };

    // Password hashing
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create a user and save it in DB
    const newUser = new User({name, email, password: hashedPassword});

     // Generate JWT token
    const token = await generateJWT({email: newUser.email, id: newUser._id, role: newUser.role})
    newUser.token = token;

    await newUser.save();

    res.status(statusCode.CREATED).json({status: statusText.SUCCESS, data: {user: newUser, token}})
});

const login = errorHandler( async(req, res, next) => {
    const {email, password} = req.body;
    if(!email && !password){ // if not email and password
        const error = appError.create("Fields are required", statusCode.BAD_REQUEST, statusText.FAIL);
        return next(error);
    }
    
    const user = await User.findOne({email});
    if(!user){
        const error = appError.create("User not found", statusCode.NOT_FOUND, statusText.FAIL);
        return next(error);
    };
    
    const matchedPassword = await bcrypt.compare(password, user.password);
    if(!matchedPassword){
        const error = appError.create("Password is not correct", statusCode.NOT_AUTHORIZED, statusText.FAIL);
        return next(error);
    }

    if(user && matchedPassword){
        // logged in successfully
        const token = await generateJWT({email: user.email, id: user._id})
        return res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {token: token, user}})
    }else{
        const error = appError.create("Something wrond", statusCode.INTERNAL_SERVER_ERROR, statusText.ERROR);
        return next(error);
    }
});

const verifyAuth = errorHandler(async(req, res) => {
    return res.status(statusCode.OK).json({status: statusText.SUCCESS, data: {user: req.currentUser}})
});

export { register, login, verifyAuth}