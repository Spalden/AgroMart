import {
  addToCartHandler,
  getCartHandler,
  checkoutCartHandler,
} from "../controllers/cart.controller.js";


import {Router} from "express"

const router = Router()
//  Add item to cart
router.post("/add", addToCartHandler);

//  Get cart for a buyer
router.get("/:buyerId", getCartHandler);

//  Checkout cart
router.post("/checkout", checkoutCartHandler);

export default router;
