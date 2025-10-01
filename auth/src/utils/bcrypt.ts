import {hash, compare} from 'bcryptjs';
import e from 'express';
const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS || '10', 10);

export const hashPassword = async (password: string)=> {
    return await hash(password, SALT_ROUNDS);
};

export const comparePassword = async (password: string, hashedPassword: string) => {
    return await compare(password, hashedPassword);
}