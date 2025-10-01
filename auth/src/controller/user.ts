import {userModel, IUser} from '../models/User.model'
import { Request, Response } from 'express';
import { hashPassword as hash } from '../utils/bcrypt';

export const createUser = async(userDetail:IUser, userName:string)=>{
    try{
        const {name, email, password, userType,countryCode, phone, isActive } = userDetail
        const hashPassword:string = await hash(password);
        return await userModel.create({name, email, password:hashPassword, userType,countryCode, phone, isActive, createdBy: userName, lastUpdatedBy: userName}); 
    }catch(err){
        console.error("Error creating user:", err); 
        throw err;
    }
}


export const getUserById = async(userId:string)=>{
    try{
        return await userModel.findById(userId);
    }catch(err){
        console.error("Error fetching user by ID:", err);
        throw err;
    }
}
