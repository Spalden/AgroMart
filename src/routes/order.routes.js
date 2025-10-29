import {
    createOrder,
    getOrders,
    getOrderById,
    updateOrderStatus,

} from "../controllers/order.controller.js";


import {Router} from "express"


const router = Router()
//create the order
router.post("/createOrder", createOrder);

//get orders
router.get("/getOrders",getOrders);

//getOrderByID
router.get("/getOrderByID/:id",getOrderById );

//updateOrderStatus
router.patch("/updateOrderStatus",updateOrderStatus);

export default router;