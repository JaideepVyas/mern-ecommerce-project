const Category = require("../models/Category");

// GET ALL CATEGORIES
const getCategories = async (req, res) => {
    try {
        const categories = await Category.find();

        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// CREATE CATEGORY (SAFE + VALIDATED)
const createCategory = async (req, res) => {
    try {
        const { categoryName, slug, image } = req.body;

        // validation
        if (!categoryName) {
            return res.status(400).json({
                message: "Category name is required",
            });
        }

        // duplicate check
        const existing = await Category.findOne({
            categoryName,
        });

        if (existing) {
            return res.status(400).json({
                message: "Category already exists",
            });
        }

        const category = await Category.create({
            categoryName,
            slug,
            image,
        });

        res.status(201).json(category);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// UPDATE CATEGORY (SAFE UPDATE)
const updateCategory = async (req, res) => {
    try {
        const { categoryName, slug, image } =
            req.body;

        const updatedCategory =
            await Category.findByIdAndUpdate(
                req.params.id,
                {
                    categoryName,
                    slug,
                    image,
                },
                {
                    new: true,
                    runValidators: true,
                }
            );

        if (!updatedCategory) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        res.status(200).json(updatedCategory);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// DELETE CATEGORY (SAFE)
const deleteCategory = async (req, res) => {
    try {
        const deleted =
            await Category.findByIdAndDelete(
                req.params.id
            );

        if (!deleted) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        res.status(200).json({
            message:
                "Category deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
};