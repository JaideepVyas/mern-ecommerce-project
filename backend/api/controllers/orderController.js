const Order = require("../models/Order");
const Cart = require("../models/Cart");

const createOrder = async (req, res) => {
    try {
        const {
            shippingAddress,
            paymentMethod,
        } = req.body;

        const cart = await Cart.findOne({
            user: req.user._id,
        }).populate("products.product");

        if (!cart || cart.products.length === 0) {
            return res.status(400).json({
                message: "Cart is empty",
            });
        }

        const orderItems = cart.products.map((item) => ({
            product: item.product._id,
            quantity: item.quantity,
            price: item.product.price,
        }));

        const order = await Order.create({
            user: req.user._id,
            orderItems,
            shippingAddress,
            paymentMethod,
            totalAmount: cart.totalPrice,
        });

        cart.products = [];
        cart.totalPrice = 0;

        await cart.save();

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user._id,
        })
            .populate("orderItems.product")
            .sort({ createdAt: -1 });

        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("orderItems.product")
            .sort({ createdAt: -1 });

        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found",
            });
        }

        order.orderStatus =
            req.body.orderStatus || order.orderStatus;

        if (req.body.paymentStatus) {
            order.paymentStatus =
                req.body.paymentStatus;
        }

        if (req.body.paymentStatus === "paid") {
            order.paidAt = Date.now();
        }

        if (req.body.orderStatus === "delivered") {
            order.deliveredAt = Date.now();
        }

        const updatedOrder = await order.save();

        res.status(200).json(updatedOrder);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus,
};