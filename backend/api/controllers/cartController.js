const Cart = require("../models/Cart");
const Product = require("../models/Product");


// GET CART
const getCart = async (req, res) => {
    try {

        let cart = await Cart.findOne({
            user: req.user._id,
        }).populate("products.product");

        if (!cart) {
            return res.status(200).json({
                user: req.user._id,
                products: [],
                totalPrice: 0,
            });
        }

        // ✅ REMOVE DELETED PRODUCTS
        cart.products = cart.products.filter(
            (item) => item.product
        );

        // ✅ RECALCULATE TOTAL
        let total = 0;

        for (const item of cart.products) {

            total +=
                item.product.price *
                item.quantity;
        }

        cart.totalPrice = total;

        // ✅ SAVE CLEANED CART
        await cart.save();

        res.status(200).json(cart);

    } catch (error) {

        res.status(500).json({
            message: error.message,
        });
    }
};

// ADD TO CART
const addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        let cart = await Cart.findOne({
            user: req.user._id,
        });

        if (!cart) {
            cart = await Cart.create({
                user: req.user._id,
                products: [],
                totalPrice: 0,
            });
        }

        const existingProduct = cart.products.find(
            (item) =>
                item.product.toString() === productId
        );

        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.products.push({
                product: productId,
                quantity,
            });
        }

        // RECALCULATE TOTAL
        let total = 0;

        for (const item of cart.products) {
            const productData = await Product.findById(item.product);

            if (productData) {
                total += productData.price * item.quantity;
            }
        }

        cart.totalPrice = total;

        await cart.save();

        // 🔥 ALWAYS RETURN POPULATED CART (IMPORTANT FIX)
        const updatedCart = await Cart.findOne({
            user: req.user._id,
        }).populate("products.product");

        res.status(200).json(updatedCart);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// REMOVE FROM CART (DECREASE QUANTITY)
const removeFromCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const { productId } = req.body;

        const cart = await Cart.findOne({
            user: userId,
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found",
            });
        }

        const itemIndex = cart.products.findIndex(
            (item) =>
                item.product.toString() === productId
        );

        if (itemIndex === -1) {
            return res.status(404).json({
                message: "Product not in cart",
            });
        }

        const item = cart.products[itemIndex];

        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            cart.products.splice(itemIndex, 1);
        }

        // RECALCULATE TOTAL
        let total = 0;

        for (const item of cart.products) {
            const productData = await Product.findById(item.product);

            if (productData) {
                total += productData.price * item.quantity;
            }
        }

        cart.totalPrice = total;

        await cart.save();

        // 🔥 RETURN CONSISTENT POPULATED CART
        const updatedCart = await Cart.findOne({
            user: userId,
        }).populate("products.product");

        res.json(updatedCart);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    getCart,
    addToCart,
    removeFromCart,
};