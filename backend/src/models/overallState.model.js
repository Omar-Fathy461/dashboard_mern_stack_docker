import mongoose from 'mongoose';

const overallStateSchema = new mongoose.Schema({
    yearlySalesTotal: Number,
    yearlyTotalSoldUnits: Number,
    year: Number,
    monthlyData: [
        {
            month: String,
            totalSales: Number,
            totalUnits: Number
        }
    ],
    dailyData: [
        {
        date: String,
        totalSales: Number,
        totalUnits: Number
        }
    ],
    totalCustomers: Number,
    salesByCategory: {
        type: Map,
        of: Number
    } 
}, {timestamps: true});

const OverallState = mongoose.model('OverallState', overallStateSchema);
export default OverallState;