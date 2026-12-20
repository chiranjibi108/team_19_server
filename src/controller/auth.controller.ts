//import { uploadFileToCloud } from './../utils/cloudinary.util';
// import {Request,Response,NextFunction} from "express";
// import User from "../models/user.model.js";

// //create account
// export const register = async (
//      req:Request,
//      res:Response,
//      next:NextFunction,
// ):Promise<void>=>{
//     try{
//          const {full_name, email, password,phone} = req.body;
//          if(!full_name || !email || !password || !phone){
//             res.status(400).json({
//                 message:"Name,email,password and phone are required",
//                 data:null,
//                 status:"FAIL",
//                 success:false,
//             });
//          }

//        const existingUser  = await User.findOne({email});
//        if(existingUser){
//            res.status(409).json({
//               message:"User already exists"
//            });
//            return;
//        }

//        //create user
//        const user = await User.create({email,password,full_name,phone});
//        //todo:hash password
//        //todo:upload profile image

//        //success response
//        res.status(201).json({
//          message:"User account created",
//          data:user,
//          status:"SUCCESS",
//          success:true,
//        });

//     }
//     catch(error){
//         next(error)
//     }
// }
// //login
// export const login = async (
//     req:Request,
//     res:Response,
//     next:NextFunction
// ):Promise<void>=>{
//      try{
//           const {email, password} = req.body;

//           if(!email || !password){
//               res.status(400).json({
//                  message:"Email and password are required"
//               });
//               return;
//           }
//      }catch(error){
//         next(error)
//      }

// }
// //change password
// //forget password

// import { Request, Response, NextFunction } from "express";
// import User from "../models/user.model.js";
// import CustomError from "../utils/customError.util.js";
// import { comparePassword, hashPassword } from "../utils/bcrypt.utils.js";
// import { generateJWTToken } from "../utils/jwt.util.js";
// import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
// import ENV_CONFIG from "../config/env.config.js";

// //create account
// export const register = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ): Promise<void> => {
//   try {
//     const { full_name, email, password, phone } = req.body;
//     if (!full_name) {
//       // const error:any=new Error("full_name is required");
//       // error.status="FAIL";
//       // error.statusCode=400;
//       // throw error;
//       throw new CustomError("full_name is required", 400);
//     }
//     if (!email) {
//       // const error:any=new Error("email is required");
//       // error.status=400;
//       // error.statusCode="FAIL";
//       // throw error;
//       throw new CustomError("email is required", 400);
//     }
//     if (!password) {
//       // const error:any=new Error("password is required");
//       // error.status=400;
//       // error.statusCode="FAIL";
//       // throw error;
//       throw new CustomError("password is required", 400);
//     }

//     //create user
//     //    const user = await User.create({email,password,full_name,phone});
//     const user = new User({ full_name, email, phone });
//     //todo:hash password
//     const hash = await hashPassword(password);
//     //update user password to
//     user.password = hash;
//     //todo:upload profile image

//     //*save user
//     await user.save();

//     const { password: __, ...userData } = user.toObject();

//     //success response
//     // res.status(201).json({
//     //   message: "User account created",
//     //   data: userData,
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     sendSuccessResponse(res,{
//         statusCode:201,
//         message:"user account crerated",
//         data:userData,
//     })
//   } catch (error: any) {
//     // next(error)
//     // res.status(error?.statusCode??500).json({
//     //     message:error?.message??"something went wrong",
//     //     data:null,
//     //     status: error?.status??"ERROR",
//     //     success:false
//     // })

//     next(error);
//   }
// };

// //login
// export const login = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ): Promise<void> => {
//   try {
//     const { email, password } = req.body;

//     //   if(!email || !password){
//     //       res.status(400).json({
//     //          message:"Email and password are required"
//     //       });
//     //       return;
//     //   }

//     if (!password) {
//       // const error:any=new Error("password is required");
//       // error.status="FAIL";
//       // error.statusCode=400;
//       // throw error;
//       throw new CustomError("password is required", 400);
//     }

//     if (!email) {
//       // const error:any=new Error("email is required");
//       // error.status=400;
//       // error.statusCode="FAIL";
//       // throw error;
//       throw new CustomError("email is required", 400);
//     }

//     //find user by email
//     const user = await User.findOne({ email });

//     if (!user) {
//       // const error:any = new Error("credentials does not match");
//       // error.statusCode=400;
//       // error.status="FAIL";
//       // throw error;

//       throw new CustomError("credentials does not match", 400);
//     }
//     //compare password
//     // const isPasswordsMatched=user.password===password;
//     const isPasswordsMatched = await comparePassword(password, user.password);

//     if (!isPasswordsMatched) {
//       //  const error:any = new Error("credentials does not match");
//       // error.statusCode=400;
//       // error.status="FAIL";
//       // throw error;

//       throw new CustomError("credentials does not match", 400);
//     }

//     //todo: generate jwt token
//     //verify jwt token
//     const access_token = generateJWTToken({
//       _id: user._id,
//       email: user.email,
//       role: user.role,
//       full_name: user.full_name,
//     });

//     const { password: __, ...userData } = user.toObject();
//     //send success response

//     // res.status(201).cookie("access_token",access_token,{
//     //    httpOnly:true,
//     //    secure:false,
//     //    sameSite:"none",
//     //    maxAge:7*24*60*60*1000,
//     // }).json({
//     //   message: "login success",
//     //   data: {
//     //     user: userData,
//     //     access_token,
//     //   },
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     res.cookie("access_token",access_token,{
//         httpOnly:ENV_CONFIG.NODE_ENV!=="development", //Frontend JavaScript (document.cookie) le token read garna nasakos bhanera.
//         secure:ENV_CONFIG.NODE_ENV!=="development",  //HTTPS nabhaye pani HTTP connection ma cookie pathauna allow garchha. (Development ma prayog huna sakchha.), Cookie HTTPS ma matra pathaune ki HTTP ma pani pathaune.
//        sameSite:ENV_CONFIG.NODE_ENV==="development"?"lax":"none",
//       //  maxAge:7*24*60*60*1000,
//         maxAge: Number(ENV_CONFIG.COOKIE_EXPIRES_IN)*24*60*60*1000
//     })

//     sendSuccessResponse(res,{
//         statusCode:201,
//         message:"login successfully",
//         data: {user: userData,
//          access_token
//         }
//     })

//     //send
//   } catch (error: any) {
//     //  res.status(error?.statusCode??500).json({
//     //     message:error?.message??"something went wrong",
//     //     data:null,
//     //     status: error?.status??"ERROR",
//     //     success:false
//     //})

//     next(error);
//   }
// };
// //change password

// export const changePassword = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const { email, old_password, new_password } = req.body;
//     if (!email) {
//       throw new CustomError("email is required", 400);
//     }
//     if (!old_password) {
//       throw new CustomError("old_password is required", 400);
//     }
//     if (!new_password) {
//       throw new CustomError("new_password is required", 400);
//     }

//     //*find user by email
//     const user = await User.findOne({ email });
//     if (!user) {
//       throw new CustomError("User not found", 400);
//     }

//     //compare old passwords
//     const isPasswordsMatched = await comparePassword(
//       old_password,
//       user.password,
//     );
//     if (!isPasswordsMatched) {
//       throw new CustomError("password not match", 400);
//     }

//     //hash new password
//     const hash = await hashPassword(new_password);
//     //update user password to
//     user.password = hash;

//     //save user
//     await user.save();
//     //success response
//     // res.status(201).json({
//     //   message: "password updated successfully",
//     //   data: null,
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     sendSuccessResponse(res,{
//         statusCode:200,
//         message:"Password change successfully",
//         data: null,
//     });

//   } catch (error) {
//     next(error);
//   }
// };

// //*get profile
// export const getProfile = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const id = req.params.id;
//     //find user by id
//     const user = await User.findOne({ _id: id }).select("-password");
//     if (!user) {
//       throw new CustomError("profile not found", 400);
//     }

//     //success response
//     // res.status(200).json({
//     //   message: "profile fetched",
//     //   data: user,
//     //   success: true,
//     //   status: "SUCCESS",
//     // });

//    sendSuccessResponse(res,{
//       statusCode:200,
//       message:"Profile fetched successfully",
//       data:user,
//    })
//   } catch (error) {
//     next(error);
//   }
// };
// //forget password

// // Es6

// import  { Request, Response} from "express";
// import User from "../models/user.model.js";
// import CustomError from "../utils/customError.util.js";
// import { comparePassword, hashPassword } from "../utils/bcrypt.utils.js";
// import { generateJWTToken } from "../utils/jwt.util.js";
// import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
// import ENV_CONFIG from "../config/env.config.js";
// import { asyncHandler } from "../utils/asyncHandler.util.js";

// //create account
// export const register =  asyncHandler(async (req:Request,res:Response)=>{
//     const { full_name, email, password, phone } = req.body;
//     const file = req.file;
//     console.log(file);

//   if (!full_name) {

//       throw new CustomError("full_name is required", 400);
//     }
//     if (!email) {

//       throw new CustomError("email is required", 400);
//     }
//     if (!password) {

//       throw new CustomError("password is required", 400);
//     }

//     //create user
//     //    const user = await User.create({email,password,full_name,phone});
//     const user = new User({ full_name, email, phone });
//     //todo:hash password
//     const hash = await hashPassword(password);
//     //update user password to
//     user.password = hash;
//     //todo:upload profile image

//     //*save user
//     await user.save();

//     const { password: __, ...userData } = user.toObject();

//     //success response
//     // res.status(201).json({
//     //   message: "User account created",
//     //   data: userData,
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     sendSuccessResponse(res,{
//         statusCode:201,
//         message:"user account created",
//         data:userData,
//     })
// })

// //login
// export const login = asyncHandler(async (req:Request, res:Response)=>{
//       const { email, password } = req.body;

//     //   if(!email || !password){
//     //       res.status(400).json({
//     //          message:"Email and password are required"
//     //       });
//     //       return;
//     //   }

//     if (!password) {
//       // const error:any=new Error("password is required");
//       // error.status="FAIL";
//       // error.statusCode=400;
//       // throw error;
//       throw new CustomError("password is required", 400);
//     }
//     if (!email) {
//       // const error:any=new Error("email is required");
//       // error.status=400;
//       // error.statusCode="FAIL";
//       // throw error;
//       throw new CustomError("email is required", 400);
//     }

//     //find user by email
//     const user = await User.findOne({ email });

//     if (!user) {
//       // const error:any = new Error("credentials does not match");
//       // error.statusCode=400;
//       // error.status="FAIL";
//       // throw error;

//       throw new CustomError("credentials does not match", 400);
//     }
//     //compare password
//     // const isPasswordsMatched=user.password===password;
//     const isPasswordsMatched = await comparePassword(password, user.password);

//     if (!isPasswordsMatched) {
//       //  const error:any = new Error("credentials does not match");
//       // error.statusCode=400;
//       // error.status="FAIL";
//       // throw error;

//       throw new CustomError("credentials does not match", 400);
//     }

//     //todo: generate jwt token
//     //verify jwt token
//     const access_token = generateJWTToken({
//       _id: user._id,
//       email: user.email,
//       role: user.role,
//       full_name: user.full_name,
//     });

//     const { password: __, ...userData } = user.toObject();
//     //send success response

//     // res.status(201).cookie("access_token",access_token,{
//     //    httpOnly:true,
//     //    secure:false,
//     //    sameSite:"none",
//     //    maxAge:7*24*60*60*1000,
//     // }).json({
//     //   message: "login success",
//     //   data: {
//     //     user: userData,
//     //     access_token,
//     //   },
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     res.cookie("access_token",access_token,{
//         httpOnly:ENV_CONFIG.NODE_ENV!=="development", //Frontend JavaScript (document.cookie) le token read garna nasakos bhanera.
//         secure:ENV_CONFIG.NODE_ENV!=="development",  //HTTPS nabhaye pani HTTP connection ma cookie pathauna allow garchha. (Development ma prayog huna sakchha.), Cookie HTTPS ma matra pathaune ki HTTP ma pani pathaune.
//        sameSite:ENV_CONFIG.NODE_ENV==="development"?"lax":"none",
//       //  maxAge:7*24*60*60*1000,
//         maxAge: Number(ENV_CONFIG.COOKIE_EXPIRES_IN)*24*60*60*1000
//     })

//     sendSuccessResponse(res,{
//         statusCode:201,
//         message:"login successfully",
//         data: {user: userData,
//          access_token
//         },
//     });

// });

// //change password

// export const changePassword = asyncHandler(async (req,res)=>{
//     const { email, old_password, new_password } = req.body;
//     if (!email) {
//       throw new CustomError("email is required", 400);
//     }

//     if (!old_password) {
//       throw new CustomError("old_password is required", 400);
//     }
//     if (!new_password) {
//       throw new CustomError("new_password is required", 400);
//     }

//     //*find user by email
//     const user = await User.findOne({ email });
//     if (!user) {
//       throw new CustomError("User not found", 400);
//     }

//     //compare old passwords
//     const isPasswordsMatched = await comparePassword(
//       old_password,
//       user.password,
//     );
//     if (!isPasswordsMatched) {
//       throw new CustomError("password not match", 400);
//     }

//     //hash new password
//     const hash = await hashPassword(new_password);
//     //update user password to
//     user.password = hash;

//     //save user
//     await user.save();
//     //success response
//     // res.status(201).json({
//     //   message: "password updated successfully",
//     //   data: null,
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     sendSuccessResponse(res,{
//         statusCode:200,
//         message:"Password change successfully",
//         data: null,
//     });

// });

// //*get profile
// export const getProfile = asyncHandler(async (req,res)=>{
//     const id = req.params.id;
//     //find user by id
//     const user = await User.findOne({ _id: id }).select("-password");
//     if (!user) {
//       throw new CustomError("profile not found", 400);
//     }

//     //success response
//     // res.status(200).json({
//     //   message: "profile fetched",
//     //   data: user,
//     //   success: true,
//     //   status: "SUCCESS",
//     // });

//    sendSuccessResponse(res,{
//       statusCode:200,
//       message:"Profile fetched successfully",
//       data:user,
//    });
// });
// //forget password

// // Es6

// import  { Request, Response} from "express";
// import User from "../models/user.model.js";
// import CustomError from "../utils/customError.util.js";
// import { comparePassword, hashPassword } from "../utils/bcrypt.utils.js";
// import { generateJWTToken } from "../utils/jwt.util.js";
// import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
// import ENV_CONFIG from "../config/env.config.js";
// import { asyncHandler } from "../utils/asyncHandler.util.js";

// const folder  = "/profile_images";

// //create account
// export const register =  asyncHandler(async (req:Request,res:Response)=>{
//     const { full_name, email, password, phone } = req.body;
//     const file = req.file;
//     console.log(file);

//   if (!full_name) {

//       throw new CustomError("full_name is required", 400);
//     }
//     if (!email) {

//       throw new CustomError("email is required", 400);
//     }
//     if (!password) {

//       throw new CustomError("password is required", 400);
//     }

//     //create user
//     //    const user = await User.create({email,password,full_name,phone});
//     const user = new User({ full_name, email, phone });
//     //todo:hash password
//     const hash = await hashPassword(password);
//     //update user password to
//     user.password = hash;
//     //todo:upload profile image
//     if(file) {
//         const {path,public_id} = await uploadFileToCloud(file,folder);
//         user.profile_image={
//            path,
//            public_id,
//         };
//     }

//     //*save user
//     await user.save();

//     const { password: __, ...userData } = user.toObject();

//     //success response
//     // res.status(201).json({
//     //   message: "User account created",
//     //   data: userData,
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     sendSuccessResponse(res,{
//         statusCode:201,
//         message:"user account created",
//         data:userData,
//     })
// })

// //login
// export const login = asyncHandler(async (req:Request, res:Response)=>{
//       const { email, password } = req.body;

//     //   if(!email || !password){
//     //       res.status(400).json({
//     //          message:"Email and password are required"
//     //       });
//     //       return;
//     //   }

//     if (!password) {
//       // const error:any=new Error("password is required");
//       // error.status="FAIL";
//       // error.statusCode=400;
//       // throw error;
//       throw new CustomError("password is required", 400);
//     }
//     if (!email) {
//       // const error:any=new Error("email is required");
//       // error.status=400;
//       // error.statusCode="FAIL";
//       // throw error;
//       throw new CustomError("email is required", 400);
//     }

//     //find user by email
//     const user = await User.findOne({ email });

//     if (!user) {
//       // const error:any = new Error("credentials does not match");
//       // error.statusCode=400;
//       // error.status="FAIL";
//       // throw error;

//       throw new CustomError("credentials does not match", 400);
//     }
//     //compare password
//     // const isPasswordsMatched=user.password===password;
//     const isPasswordsMatched = await comparePassword(password, user.password);

//     if (!isPasswordsMatched) {
//       //  const error:any = new Error("credentials does not match");
//       // error.statusCode=400;
//       // error.status="FAIL";
//       // throw error;

//       throw new CustomError("credentials does not match", 400);
//     }

//     //todo: generate jwt token
//     //verify jwt token
//     const access_token = generateJWTToken({
//       _id: user._id,
//       email: user.email,
//       role: user.role,
//       full_name: user.full_name,
//     });

//     const { password: __, ...userData } = user.toObject();
//     //send success response

//     // res.status(201).cookie("access_token",access_token,{
//     //    httpOnly:true,
//     //    secure:false,
//     //    sameSite:"none",
//     //    maxAge:7*24*60*60*1000,
//     // }).json({
//     //   message: "login success",
//     //   data: {
//     //     user: userData,
//     //     access_token,
//     //   },
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     res.cookie("access_token",access_token,{
//         httpOnly:ENV_CONFIG.NODE_ENV!=="development", //Frontend JavaScript (document.cookie) le token read garna nasakos bhanera.
//         secure:ENV_CONFIG.NODE_ENV!=="development",  //HTTPS nabhaye pani HTTP connection ma cookie pathauna allow garchha. (Development ma prayog huna sakchha.), Cookie HTTPS ma matra pathaune ki HTTP ma pani pathaune.
//        sameSite:ENV_CONFIG.NODE_ENV==="development"?"lax":"none",
//       //  maxAge:7*24*60*60*1000,
//         maxAge: Number(ENV_CONFIG.COOKIE_EXPIRES_IN)*24*60*60*1000
//     });

//     sendSuccessResponse(res,{
//         statusCode:201,
//         message:"login successfully",
//         data: {user: userData,
//          access_token
//         },
//     });

// });

// //change password

// export const changePassword = asyncHandler(async (req,res)=>{
//     const {  old_password, new_password } = req.body;
//    const {email,_id} = req.user;  //?form authentication middleware =>req.user={}

//     if (!old_password) {
//       throw new CustomError("old_password is required", 400);
//     }
//     if (!new_password) {
//       throw new CustomError("new_password is required", 400);
//     }

//     //*find user by email
//     const user = await User.findOne({ email,_id });

//     if (!user) {
//       throw new CustomError("Account not found", 400);
//     }

//     //compare old passwords
//     const isPasswordsMatched = await comparePassword(
//       old_password,
//       user.password,
//     );
//     if (!isPasswordsMatched) {
//       throw new CustomError("incorrect old password", 400);
//     }

//     //hash new password
//     const hash = await hashPassword(new_password);
//     //update user password to
//     user.password = hash;

//     //save user
//     await user.save();
//     //success response
//     // res.status(201).json({
//     //   message: "password updated successfully",
//     //   data: null,
//     //   status: "SUCCESS",
//     //   success: true,
//     // });

//     sendSuccessResponse(res,{
//         statusCode:201,
//         message:"Password updated successfully",
//         data: null,
//     });

// });

// //*get profile
// export const getProfile = asyncHandler(async (req,res)=>{
//     const id = req.params.id;

//     //find user by id
//     const user = await User.findOne({ _id: id }).select("-password");

//     if (!user) {
//       throw new CustomError("profile not found", 404);
//     }

//     //success response
//     // res.status(200).json({
//     //   message: "profile fetched",
//     //   data: user,
//     //   success: true,
//     //   status: "SUCCESS",
//     // });

//     //*success response
//    sendSuccessResponse(res,{
//       statusCode:200,
//       message:"Profile fetched successfully",
//       data:null,
//    });
// });

// //forget password

// // Es6

import { Request, Response } from "express";
import User from "../models/user.model.js";
import CustomError from "../utils/customError.util.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.utils.js";
import { generateJWTToken } from "../utils/jwt.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import ENV_CONFIG from "../config/env.config.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { sendEmail } from "../utils/nodemailer.util.js";
import {
  accountCreatedHtml,
  changePasswordEmailTemplate,
  loginDetectedEmailTemplate,
} from "../templates/authEmail.templates.js";
import crypto from "crypto";
import { uploadFileToCloud } from "../utils/cloudinary.util.js";

const folder = "/profile_images";

//create account
export const register = asyncHandler(async (req: Request, res: Response) => {
  const { full_name, email, password, phone } = req.body;
  const file = req.file;
  console.log(file);

  //create user
  //    const user = await User.create({email,password,full_name,phone});
  const user = new User({ full_name, email, phone });
  //todo:hash password
  const hash = await hashPassword(password);
  //update user password to
  user.password = hash;
  //todo:upload profile image
  if (file) {
    const { path, public_id } = await uploadFileToCloud(file, folder);
    user.profile_image = {
      path,
      public_id,
    };
  }

  //*save user
  await user.save();

  //*send account created successful email
  console.log("headers");
  await sendEmail({
    to: user.email,
    subject: "Account created",
    html: accountCreatedHtml({
      full_name: user.full_name,
      email: user.email,
      createdAt: new Date(Date.now()),
      userAgent: req.headers["user-agent"],
    }),
  });

  const { password: __, ...userData } = user.toObject();

  //success response
  // res.status(201).json({
  //   message: "User account created",
  //   data: userData,
  //   status: "SUCCESS",
  //   success: true,
  // });

  sendSuccessResponse(res, {
    statusCode: 201,
    message: "user account created",
    data: userData,
  });
});

//login
export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  //find user by email
  const user = await User.findOne({ email });

  if (!user) {
    throw new CustomError("credentials does not match", 400);
  }
  //compare password
  // const isPasswordsMatched=user.password===password;
  const isPasswordsMatched = await comparePassword(password, user.password);

  if (!isPasswordsMatched) {
    throw new CustomError("credentials does not match", 400);
  }

  //todo: generate jwt token
  //verify jwt token
  const access_token = generateJWTToken({
    _id: user._id,
    email: user.email,
    role: user.role,
    full_name: user.full_name,
  });

  const { password: __, ...userData } = user.toObject();

  //*login detected email
  await sendEmail({
    to: user.email,
    subject: "New Login Detected",
    html: loginDetectedEmailTemplate({
      email: user.email,
      full_name: user.full_name,
      userAgent: req.headers["user-agent"],
      ipAddress: req.ip,
      loginAt: new Date(Date.now()),
    }),
  });
  //send success response

  res.cookie("access_token", access_token, {
    httpOnly: ENV_CONFIG.NODE_ENV !== "development", //Frontend JavaScript (document.cookie) le token read garna nasakos bhanera.
    secure: ENV_CONFIG.NODE_ENV !== "development", //HTTPS nabhaye pani HTTP connection ma cookie pathauna allow garchha. (Development ma prayog huna sakchha.), Cookie HTTPS ma matra pathaune ki HTTP ma pani pathaune.
    sameSite: ENV_CONFIG.NODE_ENV === "development" ? "lax" : "none",
    //  maxAge:7*24*60*60*1000,
    maxAge: Number(ENV_CONFIG.COOKIE_EXPIRES_IN) * 24 * 60 * 60 * 1000,
  });

  sendSuccessResponse(res, {
    statusCode: 201,
    message: "login successfully",
    data: { user: userData, access_token },
  });
});

//change password
export const changePassword = asyncHandler(async (req, res) => {
  const { old_password, new_password } = req.body;
  const { email, _id } = req.user; //?form authentication middleware =>req.user={}

  // if (!old_password) {
  //   throw new CustomError("old_password is required", 400);
  // }
  // if (!new_password) {
  //   throw new CustomError("new_password is required", 400);
  // }

  //*find user by email
  const user = await User.findOne({ email, _id });

  if (!user) {
    throw new CustomError("Account not found", 400);
  }

  //compare old passwords
  const isPasswordsMatched = await comparePassword(old_password, user.password);
  if (!isPasswordsMatched) {
    throw new CustomError("incorrect old password", 400);
  }

  //hash new password
  const hash = await hashPassword(new_password);
  //update user password to
  user.password = hash;

  //save user
  await user.save();

  //change Password Email
  await sendEmail({
    to: user.email,
    subject: "Password Changed Successfully",
    html: changePasswordEmailTemplate({
      email: user.email,
      full_name: user.full_name,
      userAgent: req.headers["user-agent"],
      ipAddress: req.ip,
      changedAt: new Date(),
    }),
  });

  sendSuccessResponse(res, {
    statusCode: 201,
    message: "Password updated successfully",
    data: null,
  });
});

//*get profile
export const getProfile = asyncHandler(async (req, res) => {
  const id = req.params.id;

  //find user by id
  const user = await User.findOne({ _id: id }).select("-password");

  if (!user) {
    throw new CustomError("profile not found", 404);
  }

  //success response
  // res.status(200).json({
  //   message: "profile fetched",
  //   data: user,
  //   success: true,
  //   status: "SUCCESS",
  // });

  //*success response
  sendSuccessResponse(res, {
    statusCode: 200,
    message: "Profile fetched successfully",
    data: null,
  });
});

//forget password=OtpGenerate,Verify opt,resetpassword
//OtpGenerate
  export const OTPGENERATE = asyncHandler(
  async (req: Request, res: Response) => {
    const { email } = req.body;

    // Find user
    const user = await User.findOne({ email });

    // Generic response for security
    if (!user) {
      return sendSuccessResponse(res, {
        statusCode: 200,
        message: "If your email exists, OTP has been sent.",
        data: null,
      });
    }

    // Generate 6 digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();

    // Hash OTP
    const hashedOtp = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

   console.log(hashedOtp)   

    // Save OTP and expiry
    user.resetPasswordOtp = hashedOtp;
    user.resetPasswordOtpExpires = new Date(Date.now() + 5 * 60 * 1000);
    user.resetPasswordOtpVerified = false;

    await user.save();

    // Send OTP through email
    try {
      await sendEmail({
        to: user.email,
        subject: "Password Reset OTP",
        html: `
          <h2>Hello ${user.full_name},</h2>
          <p>Your password reset OTP is:</p>
          <h1>${otp}</h1>
          <p>This OTP will expire in 5 minutes.</p>
          <p>Do not share this OTP with anyone.</p>
        `,
      });
    } catch (error) {
      user.resetPasswordOtp = null;
      user.resetPasswordOtpExpires = null;
      user.resetPasswordOtpVerified = false;

      await user.save();

      throw new CustomError("Unable to send OTP email", 500);
    }

    sendSuccessResponse(res, {
      statusCode: 200,
      message: "OTP sent successfully to your email",
      data: null,
    });
  }
);

//Verify OTP 
export const verifyOtpPassword = asyncHandler(
   async (req:Request,res:Response)=>{
        
         const { email, otp } = req.body;

          // Find user by email
       const user = await User.findOne({ email });

      if (!user) {
      throw new CustomError("Invalid email or OTP", 400);
      }

        if (
            !user.resetPasswordOtp ||
          !user.resetPasswordOtpExpires
         )  {
             throw new CustomError("OTP not found. Please request a new OTP",400);
           }


             // Check OTP expiry
         if (user.resetPasswordOtpExpires.getTime() < Date.now()) {
           throw new CustomError("OTP has expired", 400);
          } 


            // Hash incoming OTP
            const hashedOtp = crypto
                             .createHash("sha256")
                             .update(otp)
                             .digest("hex");
             // Compare OTP
          if (hashedOtp !== user.resetPasswordOtp) {
                 throw new CustomError("Invalid OTP", 400);
            } 
            
             // Mark OTP as verified
          user.resetPasswordOtpVerified = true;

          await user.save();

           sendSuccessResponse(res, {
                statusCode: 200,
                message: "OTP verified successfully",
                data: null,
            });
   }
)

//resetPassword
export const resetPassword = asyncHandler(
   async(req:Request,res:Response)=>{
           
          const { email, new_password } = req.body;

           // Find user
          const user = await User.findOne({ email });

           if (!user) {
             throw new CustomError("User not found", 404);
            }

            // Check OTP verification
        if (!user.resetPasswordOtpVerified) {
         throw new CustomError("Please verify your OTP first", 400);
        }

        // Check OTP expiry
        if (
            !user.resetPasswordOtpExpires ||
            user.resetPasswordOtpExpires.getTime() < Date.now()
         ) {
         throw new CustomError("OTP has expired. Please request a new OTP", 400);
        }

         // Hash new password
       const hashedPassword = await hashPassword(new_password);

        // Update password
       user.password = hashedPassword;


       // Clear OTP data
        user.resetPasswordOtp = null;
        user.resetPasswordOtpExpires = null;
        user.resetPasswordOtpVerified = false;

         await user.save();

          sendSuccessResponse(res, {
            statusCode: 200,
            message: "Password reset successfully",
            data: null,
          });

   }
)
// Es6
