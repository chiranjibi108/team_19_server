//!getAll
//! getById
//!create
//!update
//!delete
import Category from "../models/category.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js";
import { sendSuccessResponse } from "../utils/sendSuccessRes.util.js";
import CustomError from "../utils/customError.util.js";
import { deleteFileFormCloud, uploadFileToCloud, } from "../utils/cloudinary.util.js";
import { pagination } from "../utils/pagination.utils.js";
const upload_folder = "/categories";
// 109  -> 1-101   => totalPages:11
//page: 1 ->  1-10   skip:0 =>
//page: 2 ->   11-20  skip:10
//page: 3 ->   21-30  skip:20
//page:4 ->   31-40  skip:30
//! getAll
export const getAll = asyncHandler(async (req, res) => {
    const filter = {};
    const { query, page = 1, limit = 10 } = req.query;
    const current_page = Number(page);
    const page_limit = Number(limit);
    const skip = (current_page - 1) * page_limit;
    if (query) {
        filter.$or = [
            {
                name: {
                    $regex: query,
                    $options: "i",
                },
            },
            {
                description: {
                    $regex: query,
                    $options: "i",
                },
            },
        ];
    }
    const categories = await Category.find(filter).skip(skip).limit(page_limit);
    const totalCounts = await Category.countDocuments(filter);
    //10.1=>11
    //  const total_pages = Math.ceil(totalCounts / page_limit);
    // const next_page = current_page < total_pages ? current_page + 1 : null;
    // const prev_page = current_page > 1 ? current_page - 1 : null;
    //   res.status(200).json({
    //     message: "Categories fetched successfully",
    //     status: "success",
    //     data: categories,
    //   });
    //* send success response
    sendSuccessResponse(res, {
        data: {
            data: categories,
            pagination: pagination({ current_page, page_limit, totalCounts }),
        },
        message: "Categories fetched successfully",
        statusCode: 200,
    });
});
//! getById
export const getById = asyncHandler(async (req, res) => {
    const category = await Category.findById(req.params.id);
    if (!category) {
        // res.status(404);
        throw new CustomError("Category not found", 404);
    }
    //* send success response
    sendSuccessResponse(res, {
        data: category,
        message: "Category fetched successfully",
        statusCode: 200,
    });
});
//! create
export const create = asyncHandler(async (req, res) => {
    const { name, description } = req.body;
    const file = req.file;
    if (!file) {
        throw new CustomError("image is required", 400);
    }
    const category = new Category({ name, description });
    //* upload image to cloud
    const { path, public_id } = await uploadFileToCloud(file, upload_folder);
    category.image = {
        path,
        public_id,
    };
    //* save category
    await category.save();
    //* send success response
    sendSuccessResponse(res, {
        message: "Category created successfully",
        statusCode: 200,
        data: category,
    });
});
//! update
export const update = asyncHandler(async (req, res) => {
    const { name, description } = req.body;
    const file = req.file;
    const category = await Category.findById(req.params.id);
    if (!category) {
        throw new CustomError("Category not found", 404);
    }
    if (name)
        category.name = name;
    if (description)
        category.description = description;
    if (file) {
        //* upload new image
        const { path, public_id } = await uploadFileToCloud(file, upload_folder);
        //* delete old image
        await deleteFileFormCloud(category.image.public_id);
        //* assign new image
        category.image = {
            public_id,
            path,
        };
    }
    //*  save category
    await category.save();
    //* send success response
    sendSuccessResponse(res, {
        message: "Category updated successfully",
        statusCode: 200,
        data: category,
    });
});
//! delete
export const remove = asyncHandler(async (req, res) => {
    const category = await Category.findById(req.params.id);
    if (!category) {
        throw new CustomError("Category not found", 404);
    }
    //* delete category image
    await deleteFileFormCloud(category.image.public_id);
    //* delete category from database
    await category.deleteOne();
    //* send success response
    sendSuccessResponse(res, {
        message: "Category deleted successfully",
        data: category,
        statusCode: 200,
    });
});
//# sourceMappingURL=category.controller.js.map