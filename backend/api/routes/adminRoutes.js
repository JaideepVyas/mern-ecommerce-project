const express = require("express");

const {
    getStats,
    getUsers,
    deleteUser,
    getAllProducts,
    deleteProduct,
    updateProduct,
    createProduct,
    getAllCategories,
    createCategory,
    deleteCategory,
} = require("../controllers/adminController");

const {
    protect,
    admin,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ================= STATS =================
router.get("/stats", protect, admin, getStats);

// ================= USERS =================
router.get("/users", protect, admin, getUsers);

router.delete(
   "/users/:id",
   protect,
   admin,
   deleteUser
);

// ================= PRODUCTS =================
router.get("/products", protect, admin, getAllProducts);
router.post("/products", protect, admin, createProduct);
router.put("/products/:id", protect, admin, updateProduct);
router.delete("/products/:id", protect, admin, deleteProduct);

// ================= CATEGORIES =================
router.get("/categories", protect, admin, getAllCategories);
router.post("/categories", protect, admin, createCategory);
router.delete("/categories/:id", protect, admin, deleteCategory);

module.exports = router;