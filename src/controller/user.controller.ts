import User from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { Request,Response } from "express";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import mongoose from "mongoose";
import CustomError from "../utils/customError.util.js";

//get all users
export const getAllUsers = asyncHandler(
     async (_req:Request,res:Response)=>{
         
          const users = await User.find()
                .select("-password -resetPasswordToken -resetPasswordExpires")
                .sort({ createdAt:-1});

                sendSuccessResponse(res,{
                     statusCode:200,
                     message:"User fetched successfully",
                     data:users,
                });
     }
);

//get user by id
export const getUserById= asyncHandler(
     async (req:Request,res:Response)=>{
          const { id } = req.params;

          if (typeof id !== "string") {
            throw new CustomError("Invalid user ID", 400);
           }

           // Validate user ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
         throw new CustomError("Invalid user ID", 400);
        }

        // Find user by ID
        const user = await User.findById(id)
         .select("-password -resetPasswordToken -resetPasswordExpires");

          if (!user) {
         throw new CustomError("User not found", 404);
        }

    sendSuccessResponse(res, {
      statusCode: 200,
      message: "User fetched successfully",
      data: user,
     });

    }
)

//suspend account 
export const suspendAccount = asyncHandler(
     async (req:Request,res:Response)=>{
        const { id } = req.params;

        if (typeof id !== "string") {
            throw new CustomError("Invalid user ID", 400);
           }

        // Validate user ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
          throw new CustomError("Invalid user ID", 400);
        }

        // Find user
        const user = await User.findById(id);

         if (!user) {
            throw new CustomError("User not found", 404);
          }

          //Prevent admin from suspending their own account
          if(user._id.toString() === req.user._id.toString()) {
               throw new CustomError(
                     "You cannot suspend your own account",400
               );
          }

          //Check if already suspended
         if(user.is_suspended){
             throw new CustomError("Account is already suspended",400);
         }

         //Suspended account
         user.is_suspended = true;

         await user.save();

         sendSuccessResponse(res,{
           statusCode:200,
           message:"User account suspended successfully",
           data: {
                _id:user._id,
                full_name:user.full_name,
                email:user.email,
                is_suspended:user.is_suspended,
           },
         });
     }
);