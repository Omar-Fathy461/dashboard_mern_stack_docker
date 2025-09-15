import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: ['name is required', true],
        min: 2,
        max: 100
    },
    email: {
        type: String,
        required: ['email is required', true],
        unique: true,
        max: 50
    },
    password: {
        type: String,
        required: ['password is required', true],
        min: 5,
        max: 100
    },
    city: String,
    state: String,
    country: String,
    occupation: String,
    phoneNumber: String,
    transactions: Array,
    role: {
        type: String,
        enum: ['user', 'admin', 'superadmin'],
        default: 'admin'
    },
    token: String

}, {timestamps: true});

const User = mongoose.model('User', userSchema);
export default User