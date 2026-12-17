//mongoose model
//full_name,email,password,phone,profile_image

import mongoose, { Document } from "mongoose";
import { Role } from "../types/enum.types.js";
import { IImage } from "../types/global.types.js";
import ImageSchema from "./image.model.js";

//user interface
interface IUserDocument extends Document {
  full_name: string;
  email: string;
  password: string;
  profile_image?: IImage;
  phone?: string;
  resetPasswordOtp: string | null;
  resetPasswordToken: string | null;
  resetPasswordExpires: Date | null;
  resetPasswordOtpExpires: Date | null;
  resetPasswordOtpVerified: boolean;
  role: Role;
  is_suspended: boolean;
}

// User Schema
const userSchema = new mongoose.Schema<IUserDocument>(
  {
    full_name: {
      type: String,
      required: [true, "full_name is required"],
      minlength: [3, "minimum 3 character required"],
      maxlength: [100, "can not exceed 100 characters"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "user already exists with provided email"],
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "password is required"],
    },
    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.USER, //default user role
    },

    phone: String,

    profile_image: {
      type: ImageSchema,
      default: null,
    },
    resetPasswordOtp: {
      type: String,
      default: null,
    },
    resetPasswordToken: {
      type: String,
      default: null,
    },
    resetPasswordExpires: {
      type: Date,
      default: null,
    },

    resetPasswordOtpExpires: {
      type: Date,
      default: null,
    },

    resetPasswordOtpVerified: {
      type: Boolean,
      default: false,
    },

    //Account suspension status
    is_suspended: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// User Model
const User = mongoose.model<IUserDocument>("User", userSchema);
export default User;
