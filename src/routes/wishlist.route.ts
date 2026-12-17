import express from "express";
import authenticate from "../middlewares/authenticate.middleware.js";
import { Role } from "../types/enum.types.js";
import { add,clear,get, remove } from "../controller/wishlist.controller.js";


const router=express.Router();

router.post(
     "/add",
     authenticate([Role.USER]),
     add
    )

router.get(
    "/",
    authenticate([Role.USER]),
    get
) 

router.delete(
    "/remove/:productId",
    authenticate([Role.USER]),
    remove
)

router.delete(
    "/clear",
    authenticate([Role.USER]),
    clear
)

export default router;  


