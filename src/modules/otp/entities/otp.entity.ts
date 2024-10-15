import { v4 as uuidv4 } from 'uuid';
import * as mongoose from 'mongoose';
import { Document } from 'mongoose';
import * as dayjs from 'dayjs';
import { OtpStatus } from 'src/utils/enums/enum';
export const otpSchema = new mongoose.Schema({
    id: { type: String },
    code: Number,
    expiry: String,
    status: {
        type: String,
        value: ['CONSUMED', 'UNUSED', 'EXPIRED'],
        default: 'UNUSED',
        required: false,
    },
    userId: {
        type: String,
        required: true,
    },
    flag: {
        type: String,
        value: ['SIGNUP', 'RESET_PASSWORD'],
        default: 'SIGNUP',
        required: false,
    },
    createdAt: { type: String },
    updatedAt: { type: String },
});

otpSchema.pre("save", async function (next) {
    this.id = uuidv4()
    this.status = OtpStatus.UNUSED
    this.flag = "SIGNUP"
    this.createdAt = dayjs().unix().toString()
    this.updatedAt = dayjs().unix().toString()
    next();
})

export interface Otps extends Document {
    id: string
    code: number
    status: string
    userId: string
    expiry: string
    flag: string
    createdAt: string
    updatedAt: string
}