
import { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './useAuth';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cart, setCart] = useState([]);

    useEffect(() => {
        if (user) {
            const fetchCart = async () => {
                try {
                    const { data } = await api.get('/cart');
                    setCart(data.cartItems);
                } catch (error) {
                    console.error("Failed to fetch cart", error);
                }
            };
            fetchCart();
        } else {
            setCart([]);
        }
    }, [user]);

    const addToCart = async (product) => {
        if (!user) {
            alert("Please login to add items to cart");
            return;
        }

        try {
            const { data } = await api.post('/cart', {
                productId: product._id,
                name: product.name,
                qty: 1,
                image: product.images && product.images.length > 0 ? product.images[0] : '',
                price: product.price
            });
            setCart(data.cartItems);
        } catch (error) {
            console.error("Failed to add to cart", error);
        }
    };

    const removeFromCart = async (id) => {
        try {
            const { data } = await api.delete(`/cart/${id}`);
            setCart(data.cartItems);
        } catch (error) {
            console.error("Failed to remove from cart", error);
        }
    };

    const updateCartQty = async (productId, qty) => {
        try {
            const { data } = await api.post('/cart', {
                productId,
                qty
            });
            setCart(data.cartItems);
        } catch (error) {
            console.error("Failed to update qty", error);
        }
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateCartQty, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
