import mongoose, { Document, Types } from "mongoose";

// Wishlist Interface
interface IWishlistDocument extends Document {
  user: Types.ObjectId;
  products: Types.ObjectId[];
}

// Wishlist Schema
const WishlistSchema = new mongoose.Schema<IWishlistDocument>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Wishlist Model
const Wishlist = mongoose.model<IWishlistDocument>(
  "Wishlist",
  WishlistSchema
);

export default Wishlist;