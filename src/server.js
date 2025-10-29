import express from "express";
import cartRoutes from "./routes/cart.routes.js";
import orderRoutes from "./routes/order.routes.js";
import categoryRoutes from"./routes/category.routes.js";
import  offerRoutes from "./routes/offers.routes.js";
import  userroutes from "./routes/user.routes.js";
import productrouter from "./routes/product.routes.js";
const app = express();
app.use(express.json());

// Routes
app.use("/api/category",categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders",orderRoutes);
app.use("/api/offer",offerRoutes);
app.use("/api/user",userroutes);

app.use("/api/products",productrouter);

app.listen(5000, () => {
  console.log(" Server running at http://localhost:5000");
});
