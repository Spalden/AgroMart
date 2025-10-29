import { prisma } from "../lib/prisma.js";

// Create Category
export async function createCategory(req, res) {
  try {
    const { name, parentId } = req.body;

    const category = await prisma.category.create({
      data: { name, parentId },
    });

    return res.status(201).json(category);
  } catch (err) {
    console.error(err);
    return res.status(400).json({ error: err.message });
  }
}

// Get all categories (with children & products)
export async function getCategories(req, res) {
  try {
    const categories = await prisma.category.findMany({
      include: {
        children: true,
        products: true,
      },
    });

    return res.json(categories);
  } catch (err) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

// Get single category by id
export async function getCategoryById(req, res) {
  try {
    const { id } = req.params;

    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        children: true,
        products: true,
      },
    });

    if (!category) return res.status(404).json({ message: "Category not found" });
    return res.json(category);
  } catch (err) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

// Update category
export async function updateCategory(req, res) {
  try {
    const { id } = req.params;
    const { name, parentId } = req.body;

    const category = await prisma.category.update({
      where: { id },
      data: { name, parentId },
    });

    return res.json(category);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}

// Delete category
export async function deleteCategory(req, res) {
  try {
    const { id } = req.params;

    await prisma.category.delete({ where: { id } });
    return res.json({ message: "Category deleted successfully" });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
}
