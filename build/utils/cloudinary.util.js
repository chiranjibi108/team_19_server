//upload file to cloudinary
import cloudinary from "../config/cloudinary.config.js";
import fs from "fs";
export const uploadFileToCloud = async (file, dir = "/") => {
    const folder = "team_019" + dir;
    try {
        console.log("Cloud name:", cloudinary.config().cloud_name);
        console.log("API key:", cloudinary.config().api_key);
        console.log("File path:", file.path);
        console.log("Folder:", folder);
        const { public_id, secure_url: path } = await cloudinary.uploader.upload(file.path, {
            folder: folder,
            unique_filename: true,
        });
        if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
        }
        return { path, public_id };
    }
    catch (error) {
        console.log("Cloudinary Upload Error:", error);
        throw error;
    }
};
//delete file form cloud
export const deleteFileFormCloud = async (public_id) => {
    try {
        await cloudinary.uploader.destroy(public_id);
        return true;
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
//यो uploadFileToCloud() एउटा helper function हो। यसको काम Multer ले local server मा save गरेको image लाई Cloudinary मा upload गर्नु, local temporary file delete गर्नु र Cloudinary को image URL तथा public ID return गर्नु हो।
//# sourceMappingURL=cloudinary.util.js.map