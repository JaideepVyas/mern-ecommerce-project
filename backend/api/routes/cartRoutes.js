const express = require("express");

const {
    getCart,
    addToCart,
    removeFromCart,
} = require("../controllers/cartController");

const {
    protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

// GET CART
router.get("/", protect, getCart);

// ADD TO CART
router.post("/", protect, addToCart);

// REMOVE ITEM (FIXED - MATCH FRONTEND)
router.post("/remove", protect, removeFromCart);

module.exports = router;