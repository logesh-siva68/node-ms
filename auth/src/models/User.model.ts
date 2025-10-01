import {Schema, model} from 'mongoose'

const UserSchema = new Schema(
    {
    name: { type: String, required: true},
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    userType: { type: String, enum: ['superuser', 'seller', 'customer'], default: 'customer' },
    isActive: { type: Boolean, default: true },
    countryCode: { type: String, required: true },
    phone: { type: String, required: true  },
    lastUpdatedBy: { type: String, required: true },
    createdBy: { type: String, required: true },
}, { timestamps: true }, );

export const userModel = model('User', UserSchema);

export interface IUser {
    name: string;
    email: string;
    password: string;
    userType: userType;
    isActive: boolean;
    countryCode: string;
    phone: string;
    lastUpdatedBy: string;
    createdBy: string;
}

type userType = 'superuser' | 'seller' | 'customer';