const express = require("express");

const {
    registerUser,
    loginUser,
    getUserProfile,
    deleteUser,
    getAllUsers,
    deleteAnyUser,
    makeAdmin,
} = require("../controllers/userController");

const {
    protect,
    admin,
} = require("../middleware/authMiddleware");

const router = express.Router();

/*
    PUBLIC ROUTES
*/
router.post("/register", registerUser);
router.post("/login", loginUser);

/*
    USER ROUTES (LOGIN REQUIRED)
*/
router.get("/profile", protect, getUserProfile);
router.delete("/delete", protect, deleteUser);

/*
    ADMIN ROUTES
*/
router.get("/", protect, admin, getAllUsers);
router.delete("/:id", protect, admin, deleteAnyUser);
router.put("/:id/admin", protect, admin, makeAdmin);

module.exports = router;