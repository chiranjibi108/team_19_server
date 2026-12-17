import mongoose, { Document, Types } from "mongoose";

//! 1. CART ITEM INTERFACE
export interface ICartItem {
  product: Types.ObjectId;
  quantity: number;
}

//! 2. CART DOCUMENT INTERFACE
export interface ICartDocument extends Document {
  user: Types.ObjectId;
  items: ICartItem[];
}

//! 3. CART SCHEMA
const CartSchema = new mongoose.Schema<ICartDocument>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },

        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

//! 4. CART MODEL
export const Cart = mongoose.model<ICartDocument>("Cart", CartSchema);