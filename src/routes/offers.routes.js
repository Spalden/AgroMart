import express from "express";
import { createOffer, getOffers, updateOffer, deleteOffer } from "../controllers/offer.controller.js";
import { authenticate, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getOffers);                // anyone can view offers
router.post("/", isAdmin, createOffer);    // only admin can create
router.put("/:id", isAdmin, updateOffer);  // only admin can update
router.delete("/:id", isAdmin, deleteOffer); // only admin can delete

export default router;
