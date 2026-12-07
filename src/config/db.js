import mongoose from "mongoose";
import config  from "./config.js";

async function connectDB(){
    try {
        mongoose.connect(config.MONGO_URI)
        console.log("connected to DB")    
    } catch (error) {
        console.log("Database connection failed", error)
        process.exit(1)
    }
    
}

export default connectDB
