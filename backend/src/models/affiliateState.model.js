import mongoose from 'mongoose';

const affiliateStateSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    },
    affiliateSales: {
        type: [mongoose.Types.ObjectId],
        ref: "Transaction"
    }
}, {timestamps: true});

const AffiliateState = mongoose.model('AffiliateState', affiliateStateSchema);
export default AffiliateState;