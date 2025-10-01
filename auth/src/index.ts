import http from 'http';

import dotenv from 'dotenv';

dotenv.config();
import mongoose from 'mongoose';    
import app from './app';

const PORT = process.env.PORT || 3000;
const server = http.createServer(app);
const connectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("MongoDB connected");
        server.listen(PORT, () => {
        console.log(`Auth service running on port ${PORT}`);
        });
    }catch(err){
        console.error("Failed to connect to MongoDB", err);
        process.exit(1);
    }
}

connectDB();
