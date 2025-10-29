import { addToCart, getCart, checkoutCart } from "../queries/cart.queries.js";

// Add item to cart
export async function addToCartHandler(req, res) {
  const { buyerId, productId, quantity } = req.body;
  try {
    const cartItem = await addToCart(Number(buyerId), Number(productId), Number(quantity));
    res.json(cartItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get cart for a buyer
export async function getCartHandler(req, res) {
  const { buyerId } = req.params;
  try {
    const cart = await getCart(Number(buyerId));
    res.json(cart || { message: "Cart is empty" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Checkout cart
export async function checkoutCartHandler(req, res) {
  const { buyerId } = req.body;
  try {
    const order = await checkoutCart(Number(buyerId));
    res.json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}
