import express from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

import {Router} from "express"

const router = Router()

router.get("/", getProducts);           // get all products
router.get("/:id", getProductById);     // get router by id
router.post("/", createProduct);        // create router (Farmer/Admin)
router.put("/:id", updateProduct);      // update router (Farmer/Admin)
router.delete("/:id", deleteProduct);   // delete product (Farmer/Admin)

export default router;
