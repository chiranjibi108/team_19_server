//import { update } from './category.controller';
import { asyncHandler } from "../utils/asyncHandler.util.js";
import {Request,Response} from "express"
import mongoose from "mongoose"
import CustomError from "../utils/customError.util.js";
import { Cart } from "../models/Cart.model.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import Product from "../models/product.model.js";


//तिम्रो प्रश्न: req.user._id कहाँबाट आउँछ?
//उत्तर: Login गर्दा User को ID JWT Token मा राखिएको हुन्छ र Authentication Middleware ले Token verify गरेपछि User को information req.user मा राख्छ।

//!1.ADD PRODUCT TO CART
export const addToCart = asyncHandler(
    async (req:Request,res:Response)=>{
           
          const userId = req.user._id;
          const {productId, quantity=1} = req.body;

          //Validate product ID

          if ( typeof productId !=="string"  ) {
                 throw new CustomError("Invalid product ID", 400);
          }

          if(!mongoose.Types.ObjectId.isValid(productId)){
               throw new CustomError("Invalid product ID", 400);
          }

          //Validate quantity 
          const qty = Number(quantity);

           if (!Number.isInteger(qty) || qty < 1) {
          throw new CustomError("Quantity must be at least 1", 400);
        }


    // Check product exists
    const product = await Product.findById(productId);

       if (!product) {
         throw new CustomError("Product not found", 404);
        }

         // Find user's cart
       let cart = await Cart.findOne({ user: userId });

       //if cart does not exist, create new cart
       if(!cart) {
          cart = await Cart.create({
              user:userId,
              items:[
                {
                    product:productId,
                    quantity:qty,
                },
              ],
          });
       } else {
          //Check product already exists in cart
          const existingItem = cart.items.find(
            (item) =>item.product.toString() === productId
          );

          if(existingItem) {
             //Increase existing product quantity
             existingItem.quantity +=qty;
          } else {
             //Add new product to cart
             cart.items.push({
                product: new mongoose.Types.ObjectId(productId),
                quantity: qty,
             });
          }

          await cart.save();
       }

       await cart.populate("items.product");

       sendSuccessResponse(res, {
          message:"Product added to cart successfully",
          statusCode:200,
          data:cart,
       });

    }
);

//!2.GET USER CART
export const getCart = asyncHandler(
   async (req:Request,res:Response)=>{
        
        const userId = req.user._id;

        const cart = await Cart.findOne({ user:userId})
            .populate("items.product");

      if(!cart) {
          throw new CustomError("Cart not found",404);
      }   
      
      sendSuccessResponse(res,{
          message:"Cart fetched successfully",
          statusCode:200,
          data:cart,
      });
   }
);

//!3. UPDATE CART QUANTITY
export const updateCartQuantity = asyncHandler(
    async (req:Request,res:Response)=>{
        
       const userId = req.user._id;
       const { productId } = req.params;
       const { quantity } = req.body;

       //Validate product ID
        if(  typeof productId !== "string") {
              throw new CustomError("Invalid product ID", 400);
        }
        if( !mongoose.Types.ObjectId.isValid(productId)){
             throw new CustomError("Invalid product ID", 400);
        }

        //Validate quantity
        const qty = Number(quantity);

          if (!Number.isInteger(qty) || qty < 1) {
            throw new CustomError("Quantity must be at least 1", 400);
         }

          const cart = await Cart.findOne({ user: userId });

          if (!cart) {
             throw new CustomError("Cart not found", 404);
          }

          //find product inside cart
          const cartItem = cart.items.find(
               (item) => item.product.toString() === productId
          )

          if (!cartItem) {
            throw new CustomError("Product not found in cart", 404);
         }

          // Update quantity
         cartItem.quantity = qty;

         await cart.save();
         await cart.populate("items.product");

          sendSuccessResponse(res, {
            message: "Cart quantity updated successfully",
            statusCode: 200,
            data: cart,
         });
    }
)

//! 4. REMOVE PRODUCT FROM CART
export const removeFromCart = asyncHandler(
    async (req:Request,res:Response)=>{
       
        const userId = req.user._id;
        const { productId } = req.params;

        //Validate product ID
        if(typeof productId !== "string"){
            throw new CustomError("Invalid product ID", 400);
        }
        if( !mongoose.Types.ObjectId.isValid(productId)){
             throw new CustomError("Invalid product ID", 400);
        }

         const cart = await Cart.findOne({ user: userId });

          if (!cart) {
           throw new CustomError("Cart not found", 404);
         }

         // Check product exists in cart
        const existingItem = cart.items.find(
           (item) => item.product.toString() === productId
         );

         if (!existingItem) {
           throw new CustomError("Product not found in cart", 404);
         }

          // Remove product from cart
      cart.items = cart.items.filter(
        (item) => item.product.toString() !== productId
      );
      await cart.save();

      sendSuccessResponse(res, {
        message: "Product removed from cart successfully",
        statusCode: 200,
        data: cart,
      });
    }
)

//! 5. CLEAR CART
export const clearCart = asyncHandler(
    async (req:Request,res:Response)=>{
       
        const userId = req.user._id;

         const cart = await Cart.findOne({ user: userId });

          if (!cart) {
          throw new CustomError("Cart not found", 404);
        }

        // Remove all products
        cart.items = [];

        await cart.save();

        sendSuccessResponse(res, {
           message: "Cart cleared successfully",
          statusCode: 200,
          data: cart,
       });
    }
)