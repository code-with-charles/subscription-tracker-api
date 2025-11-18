import mongoose from "mongoose";
import {JWT_EXPIRES_IN, JWT_SECRET} from "../config/env.js";
import User from "../database/models/user.model.js";
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";

export const signUp = async (req, res,next) => {
    const session = await mongoose.startSession();
    session.startTransaction()

    try {
        const {name,email,password}=req.body;
        const existingUser = await User.findOne({email:email});
        //checking if the user does exists
        if(existingUser){
            const error= Error("User already exists");
            error.status = 404;
            throw   error;

        }
        //hashing the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newuser=await User.create([{name:name,email:email,password:hashedPassword}],{session});
        const token =jwt.sign({userId:newuser[0].id},JWT_SECRET, {expiresIn:JWT_EXPIRES_IN});


        await session.commitTransaction()
        session.endSession()
        res.status(200).json({
            success:true,
            message:"User successfully created",
            data:{
                user:newuser[0],
                token:token,
            }

        })


    }catch (error) {
        await  session.abortTransaction()
        await session.endSession()
        next(error)
    }

}
export const signIn = async (req, res,next) => {

    try {
        const {email,password}=req.body;
        const user=await User.findOne({email})
        if(!user){
            const error=Error("User does not exists");
            error.status = 404;
            throw   error;

        }
        const ispasswordvalid=await  bcrypt.compare(password,user.password)
        if(!ispasswordvalid){
            const error=Error("invalid Password");
            error.status = 404;
            throw   error;

        }
        const token=jwt.sign({userId:user.id},JWT_SECRET,{expiresIn:JWT_EXPIRES_IN});

        res.status(200).json({
            success:true,
            message:"User successfully logged in",
            data:{
                user:user,
                token:token,

            }
        })

    }
    catch (error) {
        next(error);
    }
}
export const signOut = async (req, res) => {}