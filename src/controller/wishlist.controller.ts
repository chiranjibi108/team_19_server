import { asyncHandler } from "../utils/asyncHandler.util.js";
import { Request,Response} from "express";
import CustomError from "../utils/customError.util.js";
import mongoose from "mongoose";
import Product from "../models/product.model.js";
import Wishlist from "../models/Wishlist.models.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";

//1.ADD PRODUCT TO WISHLIST
export const add = asyncHandler(
  async (req: Request, res: Response) => {

    const userId = req.user._id;
    const { productId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      throw new CustomError("Invalid product ID", 400);
    }

    

    // Convert string into ObjectId
    const productObjectId = new mongoose.Types.ObjectId(productId);

    // Check product exists
    const product = await Product.findById(productObjectId);

    if (!product) {
      throw new CustomError("Product not found", 404);
    }

    // Find user's wishlist
    let wishlist = await Wishlist.findOne({ user: userId });

    // Create wishlist if not exists
    if (!wishlist) {

      wishlist = await Wishlist.create({
        user: userId,
        products: [productObjectId],
      });

    } else {

      // Check product already exists
      const alreadyExists = wishlist.products.some(
        (id) => id.toString() === productObjectId.toString()
      );

      if (alreadyExists) {
        throw new CustomError(
          "Product already exists in wishlist",
          400
        );
      }

      // Add product to wishlist
      wishlist.products.push(productObjectId);

      await wishlist.save();
    }

    // Send response
    return sendSuccessResponse(res, {
      statusCode: 200,
      message: "Product added to wishlist successfully",
      data: wishlist
    });

  }
);

//2. GET USER WISHLIST
export const get = asyncHandler(
    async (req:Request,res:Response)=>{
           const userId = req.user._id;

           const wishlist = await Wishlist.findOne({user: userId})

           if(!wishlist){
              throw new CustomError("Wishlist not found", 404);
           }

           return sendSuccessResponse(
              res,{
                statusCode:200,
                message:"Wishlist fetched successfully",
                data: wishlist
              }
           )
    }
)

//3REMOVE PRODUCT FROM WISHLIST
export const remove = asyncHandler(
    async (req:Request,res:Response)=>{
          
         const userId = req.user._id;
         const { productId } = req.params;

          if ( typeof productId !=="string"  ) {
                          throw new CustomError("Invalid product ID", 400);
          }
         
          if(!mongoose.Types.ObjectId.isValid(productId)){
                throw new CustomError("Invalid product ID", 400);
            }

            const wishlist = await Wishlist.findOne({ user: userId });

        if (!wishlist) {
           throw new CustomError("Wishlist not found", 404);
        }

         const productExists = wishlist.products.some(
          (id) => id.toString() === productId
         );

         if (!productExists) {
      throw new CustomError(
        "Product not found in wishlist",
        404
        );
      }

        wishlist.products = wishlist.products.filter(
        (id) => id.toString() !== productId
       ); 

       await wishlist.save()

        return sendSuccessResponse(
      res,{
      statusCode:200,
      message:"Product removed from wishlist successfully",
      data:wishlist
    });
    
  }
)

//4.CLEAR WISHLIST
export const clear = asyncHandler(
    async (req:Request,res:Response)=>{
         const userId = req.user._id;

    const wishlist = await Wishlist.findOne({ user: userId });

    if (!wishlist) {
      throw new CustomError("Wishlist not found", 404);
    }

    wishlist.products = [];

    await wishlist.save();

    return sendSuccessResponse(
        res,{
            statusCode:200,
            message: "Wishlist cleared successfully",
            data: wishlist
        }
    )
  }
)