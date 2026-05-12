const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

const userRoutes = require("./api/routes/userRoutes");
const productRoutes = require("./api/routes/productRoutes");
const categoryRoutes = require("./api/routes/categoryRoutes");
const cartRoutes = require("./api/routes/cartRoutes");
const orderRoutes = require("./api/routes/orderRoutes");
const adminRoutes = require("./api/routes/adminRoutes");

dotenv.config();

connectDB();

const app = express();

/*
    MIDDLEWARES
*/
app.use(cors());
app.use(express.json());

/*
    BASE ROUTE
*/
app.get("/", (req, res) => {
    res.send("API is running...");
});

/*
    ROUTES
*/
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

module.exports = app;