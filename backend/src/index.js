import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import bodyParser from 'body-parser';
import connectDB from './config/db.js'
import authRoutes from './routes/auth.route.js'
import clientRoutes from './routes/client.route.js';
import generalRoutes from './routes/general.route.js';
import managementRoutes from './routes/management.route.js';
import salesRoutes from './routes/sales.route.js';
import statusText from './utils/statusText.js';
import statusCode from './utils/statusCode.js';


// Configuration 
dotenv.config();
const app = express();
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: false}));
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({policy: "cross-origin"}));
app.use(morgan('common'));
app.use(cors());

// Routes
const port = process.env.PORT || 5001
app.use('/api/auth', authRoutes);
app.use('/api/client', clientRoutes);
app.use('/api/general', generalRoutes);
app.use('/api/management', managementRoutes);
app.use('/api/sales', salesRoutes);


// Global Middleware For Not Found Routes
app.all('/*splat', (req, res) => {
    res.status(statusCode.NOT_FOUND).json({status: statusText.ERROR, message: "This resource is not available"});
});


// Global Error Handler 
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        status: err.statusText || statusText.ERROR,
        message: err.message,
        code: err.statusCode || 500,
        data: null
    });
});


connectDB();

app.listen(port, () => {
    console.log(`Server connected on port ${port}...`)
})