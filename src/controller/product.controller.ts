//import { getAll } from './category.controller';
//*get all
//*get by Id
//*create
//*update
//*delete
//*get by category
//*get by brand
//*get all new arrival
//*get all feature

import { asyncHandler } from "../utils/asyncHandler.util.js";
import {Request,Response} from "express";
import { uploadFileToCloud } from '../utils/cloudinary.util.js';
import Product from '../models/product.model.js';
import { sendSuccessResponse } from '../utils/sendSuccessRes.util.js';
import mongoose from "mongoose";
import CustomError from "../utils/customError.util.js";
import { pagination } from "../utils/pagination.utils.js";

//Product images Cloudinary folder
const upload_folder = "/products";

type ProductFiles = {
     cover_image?:Express.Multer.File[];
     image?:Express.Multer.File[];
};

//   Convert FormData boolean strings into real booleans
const toBoolean = (value:unknown):boolean=>{
      return value ===true || value === "true";
}

//Get uploaded files safely
const getProductFiles = (req:Request):ProductFiles=>{
     return (req.files || {}) as ProductFiles;
}

//!1.CREATE PRODUCT
export const create = asyncHandler(
    async (req:Request,res:Response)=>{
        
       const {name,description,stock,discount,brand,category,is_new_arrival,is_feature} = req.body
       const files = getProductFiles(req);
        
      //Record=>object ko type define garne utility type.
       const productData: Record<string, unknown> = {
          name,
          description,
          stock,
          discount,
          brand,
          category,
          is_new_arrival: toBoolean(is_new_arrival),
          is_feature:toBoolean(is_feature),
       }

        console.log("Brand:", req.body.brand);
       console.log("Category:", req.body.category);

      console.log("Product Data:", productData);

       //Upload cover image
       if (files.cover_image?.[0]) {
          productData.cover_image = await uploadFileToCloud(
               files.cover_image[0],
               upload_folder,
          )
       }                                                                    

       //Upload multiple product images
       if(files.image?.length) {
          const images = await Promise.all(
               files.image.map((file)=>
                    uploadFileToCloud(file,upload_folder)
               ),
          );

          productData.images = images;
       }

       const product = await Product.create(productData)

       //save 
       await product.save()

       sendSuccessResponse(res,{
           message:"Product created successfully",
           statusCode:201,
           data:product,
       });

    },
);

//!2.UPDATE PRODUCT
export const update = asyncHandler(
  async (req: Request, res: Response) => {

    const { productId } = req.params;

    if (typeof productId !== "string") {
       throw new CustomError("Invalid product ID", 400);
     }

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(productId)) {
      throw new CustomError("Invalid product ID", 400);
    }

    // Find existing product
    const product = await Product.findById(productId);

    if (!product) {
      throw new CustomError("Product not found", 404);
    }

    const {
      name,
      description,
      stock,
      discount,
      brand,
      category,
      is_new_arrival,
      is_feature,
    } = req.body;

    // Update only the fields sent by the client
    if (name !== undefined) {
      product.name = name;
    }

    if (description !== undefined) {
      product.description = description;
    }

    if (stock !== undefined) {
      product.stock = stock;
    }

    if (discount !== undefined) {
      product.discount = discount;
    }

    if (brand !== undefined) {
      product.brand = brand;
    }

    if (category !== undefined) {
      product.category = category;
    }

    if (is_new_arrival !== undefined) {
      product.is_new_arrival = toBoolean(is_new_arrival);
    }

    if (is_feature !== undefined) {
      product.is_featured = toBoolean(is_feature);
    }

    const files = getProductFiles(req);

    // Replace cover image if new file is uploaded
    if (files.cover_image?.[0]) {
      product.cover_image = await uploadFileToCloud(
        files.cover_image[0],
        upload_folder,
      );
    }

    // Replace product images if new files are uploaded
    if (files.image?.length) {
      const images = await Promise.all(
        files.image.map((file) =>
          uploadFileToCloud(file, upload_folder)
        ),
      );

      product.images = images;
    }

    // Save updated product
    await product.save();

    sendSuccessResponse(res, {
      message: "Product updated successfully",
      statusCode: 200,
      data: product,
    });
  },
);

//!3.DELETE PRODUCT
export const remove = asyncHandler(
     async (req:Request,res:Response) =>{

    const { productId } = req.params;

          
    if (typeof productId !== "string") {
       throw new CustomError("Invalid product ID", 400);
     }

     if (!mongoose.Types.ObjectId.isValid(productId)) {
      throw new CustomError("Invalid product ID", 400);
    }

    const product = await Product.findByIdAndDelete(productId);

       if (!product) {
      throw new CustomError("Product not found", 404);
    }

    sendSuccessResponse(res, {
      message: "Product deleted successfully",
      statusCode: 200,
      data: product,
    });

         
   }
)

//!4.GET PRODUCTS BY CATEGORY
export const getByCategory = asyncHandler(
      async (req:Request,res:Response)=>{
        
           const { categoryId } = req.params;

           if (typeof  categoryId!== "string") {
           throw new CustomError("Invalid product ID", 400);
          }

           if (!mongoose.Types.ObjectId.isValid(categoryId)) {
              throw new CustomError("Invalid category ID", 400);
          }

         console.log("Category ID:", categoryId);
         console.log("Is Valid:", mongoose.Types.ObjectId.isValid(categoryId));

          const products = await Product.find({
               category:categoryId,
          })
          .populate("brand")
          .populate("category")
          .sort({createdAt:-1});


           sendSuccessResponse(res, {
               message: "Products fetched by category successfully",
               statusCode: 200,
               data: products,
          });

      }
)

//!5.GET PRODUCTS BY BRAND
export const getByBrand = asyncHandler(
      async (req:Request,res:Response)=>{
           
           const { brandId } = req.params;

           
           if (typeof  brandId!== "string") {
           throw new CustomError("Invalid product ID", 400);
          }

           if (!mongoose.Types.ObjectId.isValid(brandId)) {
             throw new CustomError("Invalid brand ID", 400);
          }

           const products = await Product.find({
               brand: brandId,
          })
          .populate("brand")
          .populate("category")
          .sort({created:-1});

           sendSuccessResponse(res, {
              message: "Products fetched by brand successfully",
             statusCode: 200,
             data: products,
         });
      }
)

//!6.GET ALL NEW ARRIVAL PRODUCTS
export const getNewArrival = asyncHandler(
      async (_req:Request,res:Response)=>{
           
          const products = await Product.find({
               is_new_arrival:true,
          })
          .populate("brand")
          .populate("category")
          .sort({createdAt:-1});

           sendSuccessResponse(res, {
             message: "New arrival products fetched successfully",
             statusCode: 200,
             data: products,
          });
      },
);

//! 7. GET ALL FEATURED PRODUCTS
export const getFeatured = asyncHandler(
  async (_req: Request, res: Response) => {

    const products = await Product.find({
      is_featured: true,
    })
      .populate("brand")
      .populate("category")
      .sort({ createdAt: -1 });

    sendSuccessResponse(res, {
      message: "Featured products fetched successfully",
      statusCode: 200,
      data: products,
    });
  },
);

//! 8.GET ALL PRODUCTS
export const getAllProducts = asyncHandler(
   async (req:Request,res:Response)=>{
        
        const filter:any={};
        const {
          query,
          minPrice,
          maxPrice,
          category,
          brand,
          page=1,
          limit=10,
        } = req.query;

      const page_limit = Number(limit);
      const current_page = Number(page);
      const skip=(current_page-1)*page_limit;

      //Search by name and description
      if(query) {
         filter.$or=[
            {
               name:{
                 $regex:query,
                 $option:"i",
               },
            },
            {
              description:{
                 $regex:query,
                 $options:"i",
              },
            },
         ];
      }

      //Filter by category
      if(category){
         filter.category=category;
      }
      //Filter by brand
      if(brand){
         filter.brand=brand;
      }
      //Filter by minimum and maximum price
      // Price filtering
  if (minPrice !== undefined && minPrice !== "") {
     filter.price = {
        ...filter.price,
        $gte: Number(minPrice),
      };
   }

   if (maxPrice !== undefined && maxPrice !== "") {
      filter.price = {
         ...filter.price,
        $lte: Number(maxPrice),
      };
    }

        const products = await Product.find(filter).skip(skip).limit(page_limit);
        const totalCounts = await Product.countDocuments(filter);


         sendSuccessResponse(res, {
                message: "products fetched",
                statusCode: 200,
                data: {
                      data: products,
                      pagination: pagination({ current_page, page_limit, totalCounts }),
                    },
               });
      },
);

//! 9. GET PRODUCT BY ID
export const getById = asyncHandler(
   async (req:Request,res:Response)=>{
        
       const { productId } = req.params;

       if (typeof productId !== "string") {
          throw new CustomError("Invalid product ID", 400);
        }

       if (!mongoose.Types.ObjectId.isValid(productId)) {
            throw new CustomError("Invalid product ID", 400);
          }

      const product = await Product.findById(productId)
      .populate("brand")
      .populate("category");

      if (!product) {
      throw new CustomError("Product not found", 404);
      }

    sendSuccessResponse(res, {
      message: "Product fetched successfully",
      statusCode: 200,
      data: product,
      });
   
   }
)