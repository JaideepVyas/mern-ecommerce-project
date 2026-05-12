const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

/*
    REGISTER USER
*/
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(
            password,
            salt
        );

        await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            message: "User registered successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

/*
    LOGIN USER
*/
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(
                user._id,
                user.role
            ),
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

/*
    USER PROFILE
*/
const getUserProfile = async (req, res) => {
    res.json({
        message: "Protected Profile Route",
    });
};

/*
    DELETE OWN USER
*/
const deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(
            req.user._id
        );

        res.json({
            message: "User deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

/*
    ADMIN: GET ALL USERS
*/
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select(
            "-password"
        );

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

/*
    ADMIN: DELETE ANY USER
*/
const deleteAnyUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "User deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

/*
    ADMIN: MAKE ADMIN
*/
const makeAdmin = async (req, res) => {
    try {
        const user = await User.findById(
            req.params.id
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        user.role = "admin";

        await user.save();

        res.json({
            message:
                "User promoted to admin",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    deleteUser,
    getAllUsers,
    deleteAnyUser,
    makeAdmin,
};