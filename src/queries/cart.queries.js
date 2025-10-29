import { prisma } from "../lib/prisma.js";

// Add item to cart
export async function addToCart(buyerId, productId, quantity) {
  // check if item already exists in cart
  const existingItem = await prisma.orderItem.findFirst({
    where: {
      order: { buyerId, status: "PENDING" },
      productId,
    },
    include: { order: true },
  });

  if (existingItem) {
    // update quantity
    return await prisma.orderItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + quantity },
    });
  }

  // find or create cart (pending order)
  let cart = await prisma.order.findFirst({
    where: { buyerId, status: "PENDING" },
  });

  if (!cart) {
    cart = await prisma.order.create({
      data: {
        buyerId,
        total: 0,
        status: "PENDING",
      },
    });
  }

  // add new item
  return await prisma.orderItem.create({
    data: {
      orderId: cart.id,
      productId,
      quantity,
      price: 0, // will set at checkout
    },
  });
}

// Get cart for buyer
export async function getCart(buyerId) {
  return await prisma.order.findFirst({
    where: { buyerId, status: "PENDING" },
    include: { items: { include: { product: true } } },
  });
}

// Checkout cart (convert pending order to confirmed)
export async function checkoutCart(buyerId) {
  const cart = await prisma.order.findFirst({
    where: { buyerId, status: "PENDING" },
    include: { items: { include: { product: true } } },
  });

  if (!cart) throw new Error("No cart found");

  // calculate total
  const total = cart.items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );

  // update prices for each item
  for (const item of cart.items) {
    await prisma.orderItem.update({
      where: { id: item.id },
      data: { price: item.product.price },
    });
  }

  // update order status + total
  return await prisma.order.update({
    where: { id: cart.id },
    data: { status: "CONFIRMED", total },
    include: { items: { include: { product: true } } },
  });
}
