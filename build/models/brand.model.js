//name,logo,description
import mongoose from "mongoose";
const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Company name is required"],
        trim: true,
    },
    logo: {
        type: {
            path: {
                type: String,
                required: true,
            },
            public_id: {
                type: String,
                required: true
            },
        },
        default: null,
        _id: false
    },
    description: {
        type: String,
        required: false,
        trim: true,
    },
}, {
    timestamps: true,
});
const brand = mongoose.model("brand", companySchema);
export default brand;
//# sourceMappingURL=brand.model.js.map