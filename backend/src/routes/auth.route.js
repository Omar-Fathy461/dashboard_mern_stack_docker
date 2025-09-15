import express from 'express';
import { login, register, verifyAuth } from '../controllers/auth.controller.js';
import verifyToken from '../middlewares/verifyToken.js';
const router = express.Router();


router
    .post('/register', register)
    .post('/login', login)
    .get('/verify', verifyAuth)




export default router