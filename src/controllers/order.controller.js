import { prisma } from "../lib/prisma.js";

//  Create order from cart items
export async function createOrder(req, res) {

  try {
    const { buyerId, items } = req.body; // items = [{ productId, quantity }]
    const order = await prisma.order.create({
      data: {
        buyerId,
        total: 0, // will calculate below
        items: {
          create: items.map(i => ({
            productId: i.productId,
            quantity: i.quantity,
            price: i.price, // frontend should send or you calculate here
          })),
        },
      },
      include: { items: true },
    });

    // update total price
    const total = order.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    await prisma.order.update({
      where: { id: order.id },
      data: { total },
    });

    return res.status(201).json(order);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Get all orders (Admin only)
export async function getOrders(req, res) {
  try {
    const orders = await prisma.order.findMany({
      include: { items: { include: { product: true } }, buyer: true },
    });
    return res.json(orders);
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Get single order
export async function getOrderById(req, res) {
  try {
    const { id } = req.params;
    const order = await prisma.order.findUnique({
      where: { id },
      include: { items: { include: { product: true } }, buyer: true },
       
    });
    if (!order) return res.status(404).json({ message: "Not found" });
    return res.json(order).status(200);
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

//  Update order status (Admin only)
export async function updateOrderStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await prisma.order.update({
      where: { id },
      data: { status },
    });
    return res.json(order).status(200);
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
