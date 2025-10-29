import { prisma } from "../lib/prisma.js";
import jwt from "jsonwebtoken";

// ✅ middleware to check if user is admin
function isAdmin(req, res) {
  try {
    const token = req.cookies.auth_token;
    if (!token) return null;

    const decoded = jwt.verify(token, process.env.TOKEN_SECRET);
    if (decoded.role !== "ADMIN") return null;

    return decoded;
  } catch (err) {
    return null;
  }
}

//  Create new offer (Admin only)
export async function createOffer(req, res) {
  const admin = isAdmin(req, res);
  if (!admin) {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }

  try {
    const { title, details, discount, startDate, endDate } = req.body;

    const offer = await prisma.offer.create({
      data: {
        title,
        details,
        discount,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });

    return res.status(201).json({ message: "Offer created", data: offer });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Get all offers (Anyone can view)
export async function getOffers(req, res) {
  try {
    const admin = isAdmin(req, res);
  if (!admin) {
    res.status(403).json({ message: "Access denied. Admin only." });
    return 
  }
    const offers = await prisma.offer.findMany({
      orderBy: { startDate: "asc" },
    });
    return res.status(200).json(offers);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Update offer (Admin only)
export async function updateOffer(req, res) {
  const admin = isAdmin(req, res);
  if (!admin) {
    res.status(403).json({ message: "Access denied. Admin only." });
    return 
  }

  try {
    const { id } = req.params;
    const { title, details, discount, startDate, endDate } = req.body;

    const updatedOffer = await prisma.offer.update({
      where: { id: Number(id) },
      data: {
        title,
        details,
        discount,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });

    return res.status(200).json({ message: "Offer updated", data: updatedOffer });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Delete offer (Admin only)
export async function deleteOffer(req, res) {
  const admin = isAdmin(req, res);
  if (!admin) {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }

  try {
    const { id } = req.params;
    const createdOffer = await prisma.offer.findFirst({
      where: {
        id
      }
    })

    if(!createdOffer) {
      res.status(400).json({message: "Offer not found"})
      return
    }

    await prisma.offer.delete({
      where: { id: createdOffer.id},
    });

    return res.status(200).json({ message: "Offer deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
