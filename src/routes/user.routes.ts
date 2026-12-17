import  express  from "express";
import authenticate from "../middlewares/authenticate.middleware.js";
import { Role } from "../types/enum.types.js";
import { getAllUsers, getUserById, suspendAccount } from "../controller/user.controller.js";

const router = express.Router()

//Get all users
router.get(
    "/",
    authenticate([Role.ADMIN]),
    getAllUsers
)

//Get user by ID
router.get(
    "/:id",
    authenticate([Role.ADMIN]),
    getUserById
)

//Suspend account
router.patch(
    "/:id/suspend",
    authenticate([Role.ADMIN]),
    suspendAccount
)

export default router;
