import mongoose from "mongoose";
import {DB_URL, NODE_ENV} from "../config/env.js";

if (!DB_URL){
    console.log("MongoDB connection failed");
    console.log("ensure the DATABASE URL is defined in .env./development/production")
}

const connectToDatabase = async () => {
    try {
            await mongoose.connect(DB_URL)
            console.log(`MongoDB Connected under ${NODE_ENV} !` );

    }catch (e) {
        console.error("MongoDB Connection Error: " + e);
            }
}
export default connectToDatabase;
