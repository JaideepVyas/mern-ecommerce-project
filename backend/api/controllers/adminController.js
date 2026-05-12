const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Category = require("../models/Category");

// ================= STATS =================
const getStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();

        const orders = await Order.find();

        const totalRevenue = orders.reduce(
            (acc, order) => acc + order.totalAmount,
            0
        );

        res.status(200).json({
            totalUsers,
            totalProducts,
            totalOrders,
            totalRevenue,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// ================= USERS =================
const getUsers = async (req, res) => {
    try {

        const users =
            await User.find().select("-password");

        res.json(users);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

const deleteUser = async (req, res) => {
    try {

        // PREVENT ADMIN FROM DELETING SELF
        if (
            req.user._id.toString() ===
            req.params.id
        ) {
            return res.status(400).json({
                message:
                    "You cannot delete your own account",
            });
        }

        const user =
            await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        await User.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "User deleted",
        });

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};
// ================= PRODUCTS =================
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find()
            .populate("category");

        res.json(products);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const createProduct = async (req, res) => {
    try {
        console.log("USER:", req.user);
        console.log("BODY:", req.body);

        const product = await Product.create({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            brand: req.body.brand,
            stock: req.body.stock,

            // IMAGE SUPPORT
            images: req.body.images || [],
        });

        res.status(201).json(product);

    } catch (error) {
        console.log(
            "CREATE PRODUCT ERROR:",
            error
        );

        res.status(500).json({
            message: error.message,
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const product =
            await Product.findByIdAndUpdate(
                req.params.id,
                {
                    ...req.body,

                    // IMAGE SUPPORT
                    images:
                        req.body.images || [],
                },
                { new: true }
            );

        res.json(product);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Product deleted",
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};// ================= CATEGORIES =================
const getAllCategories = async (req, res) => {
    const categories = await Category.find();
    res.json(categories);
};

const createCategory = async (req, res) => {
    try {

        const { categoryName, image } =
            req.body;

        // VALIDATION
        if (!categoryName) {
            return res.status(400).json({
                message:
                    "Category name is required",
            });
        }

        // AUTO GENERATE SLUG
        const slug = categoryName
            .toLowerCase()
            .trim()
            .replace(/\s+/g, "-");

        // CHECK EXISTING CATEGORY
        const existingCategory =
            await Category.findOne({
                slug,
            });

        if (existingCategory) {
            return res.status(400).json({
                message:
                    "Category already exists",
            });
        }

        const category =
            await Category.create({
                categoryName,
                slug,
                image,
            });

        res.status(201).json(category);

    } catch (error) {

        console.log(
            "CREATE CATEGORY ERROR:",
            error
        );

        res.status(500).json({
            message: error.message,
        });
    }
};

const deleteCategory = async (req, res) => {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
};

module.exports = {
    getStats,

    // users
    getUsers,
    deleteUser,

    // products
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,

    // categories
    getAllCategories,
    createCategory,
    deleteCategory,
};