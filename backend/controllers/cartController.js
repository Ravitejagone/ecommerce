
const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');




const getCart = asyncHandler(async (req, res) => {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
        cart = await Cart.create({ user: req.user._id, cartItems: [] });
    }

    res.json(cart);
});




const addToCart = asyncHandler(async (req, res) => {
    const { productId, name, qty, image, price } = req.body;

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
        cart = await Cart.create({ user: req.user._id, cartItems: [] });
    }

    const itemExists = cart.cartItems.find((x) => x.product.toString() === productId);

    if (itemExists) {
        itemExists.qty += qty;
    } else {
        cart.cartItems.push({ product: productId, name, qty, image, price });
    }

    await cart.save();
    res.json(cart);
});




const removeFromCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id });

    if (cart) {
        cart.cartItems = cart.cartItems.filter((x) => x.product.toString() !== req.params.id);
        await cart.save();
        res.json(cart);
    } else {
        res.status(404);
        throw new Error('Cart not found');
    }
});

module.exports = { getCart, addToCart, removeFromCart };
