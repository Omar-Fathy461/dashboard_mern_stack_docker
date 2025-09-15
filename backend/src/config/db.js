import mongoose from 'mongoose';

const connectDB = async () => {
    const url = `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}?authSource=admin`
    await mongoose.connect(url)
    .then(() => {
        console.log("database connected...");
    }).catch((err) => {
        console.log("Error Connecting to database:", err);
    });
};

export default connectDB;