import mongoose from "mongoose";
// Wishlist Schema
const WishlistSchema = new mongoose.Schema({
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
}, {
    timestamps: true,
});
// Wishlist Model
const Wishlist = mongoose.model("Wishlist", WishlistSchema);
export default Wishlist;
//# sourceMappingURL=Wishlist.models.js.map