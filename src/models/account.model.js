import mongoose from 'mongoose';
import { ledgermodel } from './ledger.model.js';
import{User}from './user.model.js'

const accountschema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: User,
        reuired: [true, "ACCOUNT MUST ME ASSOCIATED WITH USER"],
        index: true,
    },
    status: {
        type: String,
        enum: {
            values: ["ACTIVE", "FROZEN", "CLOSED"],
            message: "status can be either active ,frozen or closed",

        },
        default: "ACTIVE",
    },
    currency: {
        type: String,
        required: [true, "Currency is required for creating an account"],
        default: "INR"
    }
}, { timestamps: true });

accountschema.index({ user: 1, status: 1 })


//isme addregation pipeline hai to dekh lena dhyan se 
// or inhe smj e leje 

accountschema.methods.getbalance = async () => {
    const balancedata = await ledgermodel.aggregate([
        { $match: { account: this.id } },
        {
            $group: {
                _id: null,
                totaldebit: {
                    $sum: {
                        $cond: [
                            { $seq: ["$type", "DEBIT"] },
                            "$ammount",
                            0
                        ]
                    }
                },
                totalcredit: {
                    $sum: {
                        $cond: [
                            { $seq: ["$type", "CREDIT"] },
                            "$ammount",
                            0
                        ]
                    }
                },

            }
        },
        {
            $project: {
                _id: 0,
                balance: { $subtract: ["$totalcredit", "$totaldebit"] },
            }
        }
    ])
    if (balancedata.length === 0) {
        return 0;
    }
    return balancedata[0].balance
}


export const Account = mongoose.model("Account", accountschema);