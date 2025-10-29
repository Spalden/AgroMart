import { prisma } from "../lib/prisma.js";

//  Create a new product (Farmer/Admin only)
export async function createProduct(req, res) {
  try {
    const { name, image, description, price, stock, farmerId, category } = req.body;
    const farmer = await prisma.user.findUnique({
      where: { 
        id: farmerId,
        role: "FARMER"
      }
    })
    if(!farmer){
      rss.status(400).json({ message: "Farmer not found"})
      return
    }
  

      console.log("this ie farmer id", farmer.id)
    const product = await prisma.product.create({
      data: {
        name,
        image,
        description,
        price: Number(price),
        stock: Number(stock),
        farmerId: farmer.id,
        category,
      },
    });

    return res.status(201).json({ message: "Product created successfully", data: product });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Get all products
export async function getProducts(req, res) {
  try {
    const products = await prisma.product.findMany({
      include: { farmer: true },
      orderBy: { name: "asc" },
    });

    return res.status(200).json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Get single product by ID
export async function getProductById(req, res) {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: { farmer: true },
    });

    if (!product) {
       res.status(404).json({ message: "Product not found" });
       return
    }

    return res.status(200).json(product);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Update product (Farmer/Admin only)
export async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, image, description, price, stock } = req.body;

const createdProduct = await prisma.product.findUnique({
      where: { id },
      include: { farmer: true },
    });
    if(!createdProduct) {
       res.status(404).json({ message: "Product not found" });
       return
    }
    const product = await prisma.product.update({
      where: { id: createdProduct.id
      },
      data: {
        name,
        image,
        description,
        price: Number(price),
        stock: Number(stock),
      },
    });

    return res.status(200).json({ message: "Product updated successfully", data: product });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Delete product (Farmer/Admin only)
export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const deletedProduct = await prisma.product.findUnique({
      where: { id },
      include: { farmer: true },
    });
    if(!deletedProduct) {
       res.status(404).json({ message: "Product not found" });
       return
    }
    await prisma.product.delete({
      where: { id },
    });

    return res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
