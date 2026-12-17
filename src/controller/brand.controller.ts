//!getAll
//! getById
//!create
//!update
//!delete

import { asyncHandler } from "../utils/asyncHandler.util.js";
import {Request,Response} from "express";
import CustomError from "../utils/customError.util.js";
import Brand from "../models/brand.model.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import {
  uploadFileToCloud,
  deleteFileFormCloud,
} from "../utils/cloudinary.util.js";

const upload_folder = "/brands";

//create brand

export const createBrand = asyncHandler(
     async (req:Request,res:Response)=>{
          const {name,description} = req.body;
          const file = req.file;
          console.log(file);

          if(!name || !name.trim()){
              throw new CustomError("Brand name is required",400);
          }

          //check duplicate brand
        const existingBrand = await Brand.findOne({
             name:name.trim(),
        });

        if(existingBrand) {
             throw new CustomError("Brand already exists",409);
        }

         //create brand
         const brand = new Brand({
             name:name.trim(),
             description,
         });

         //todo:upload brand logo to Cloudinary
         if (file) {
      const { path, public_id } = await uploadFileToCloud(
        file,
        upload_folder
      );

      brand.logo = {
        path,
        public_id,
      };
    }

         //*save brand
         await brand.save();

         //success response
         sendSuccessResponse(res,{
             statusCode:201,
             message:"Brand created successfully",
             data:brand,
         });
     },
);

//get all brands

export const getAllBrands = asyncHandler(
     async (_req:Request,res:Response)=>{
        //find all brands
        const brands = await Brand.find();

        //success response
        sendSuccessResponse(res,{
            statusCode:200,
            message:"Brands fetched successfully",
            data:brands,
        });
            
     },
);

//get brand by id

export const getBrandById = asyncHandler(
    async (req:Request,res:Response)=>{
            
        //get id from URL
        const id = req.params.id;

        //find brand using id
        const brand = await Brand.findOne({_id:id});

        if(!brand){
            throw new CustomError("Brand not found",404);
        }

        //send success response
        sendSuccessResponse(res,{
             statusCode:200,
             message:"Brand fetched sucessfully",
             data:brand,
        });
    },
);

//*update brand
export const updateBrand = asyncHandler(
     async (req:Request,res:Response)=>{
            //get id from URL
           const id=req.params.id;
           
           //get data from request body
           const { name, description } = req.body;

           //get uploaded file
           const file = req.file;

           //find brand using id
           const brand = await Brand.findOne({ _id:id });

           //check brand exists or not
           if(!brand) {
              throw new CustomError("Brand not found",404);
           }

           //update brand name
           if (name) {
              brand.name=name;
           }

           //update brand description
           if(description) {
               brand.description = description;
           }

           //update brand logo
           if (file) {

        const { path, public_id } = await uploadFileToCloud(
        file,
        upload_folder
      );

      // Delete old logo if available
      if (brand.logo?.public_id) {
        await deleteFileFormCloud(brand.logo.public_id);
      }

      // Assign new logo
      brand.logo = {
        path,
        public_id,
      };
    }

         //save updated brand
           await brand.save();

           //send success response
           sendSuccessResponse(res,{
              statusCode:200,
              message:"Brand updated successfully",
              data:brand,
           });
    },
);

//*delete brand
export const deleteBrand = asyncHandler(
     async (req:Request,res:Response)=>{
          
        //get id from URL
        const id = req.params.id;

        //find brand using id
        const brand = await Brand.findOne({_id:id});

        //check brand exists or not
        if(!brand){
            throw new CustomError("Brand not found",404);
        }

        //Delete logo from Cloudinary
         if (brand.logo?.public_id) {
        await deleteFileFormCloud(brand.logo.public_id);
    }

        //delete brand from database
        await brand.deleteOne();

        //send success response
        sendSuccessResponse(res,{
            statusCode:200,
            message:"Brand delete successfully",
            data:brand,
        });
     },
);

