import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import ENV_CONFIG from "../config/env.config.js";
import  {Role} from "../types/enum.types.js";

export interface IJwtPayload {
    _id:mongoose.Types.ObjectId;
    email:string;
    role:Role;
    full_name:string;
}

interface IJwtReturn extends IJwtPayload {
     iat:number;
     exp:number;
}

//generate jwt token
export const generateJWTToken=(payload: IJwtPayload)=>{
     const token=jwt.sign(payload,ENV_CONFIG.JWT_SECRET,{
        expiresIn:ENV_CONFIG.JWT_EXPIRES_IN as any,
     });
     return token;
}

//*verify jwt token
export const verifyToken=(token:string):IJwtReturn =>{
    //    const data = jwt.verify(token,ENV_CONFIG.JWT_SECRET);
    //    return data;

    return  jwt.verify(token,ENV_CONFIG.JWT_SECRET) as IJwtReturn;
      
};
