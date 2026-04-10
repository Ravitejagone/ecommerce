import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/useCart';
import { Link, useNavigate } from 'react-router-dom';
import { FaShieldAlt } from 'react-icons/fa';

const Cart = () => {
    const { cart, removeFromCart, updateCartQty } = useCart();
    const navigate = useNavigate();

    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.qty * item.price, 0);

    const discount = Math.floor(totalPrice * 0.1);
    const finalPrice = totalPrice - discount;

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-bgGray">
                <Navbar />
                <div className="container mx-auto px-4 py-8 text-center flex flex-col items-center min-h-[calc(100vh-450px)] justify-center bg-white mt-8 shadow-sm">
                    <img src="https://rukminim1.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png" alt="Empty Cart" style={{ width: '250px' }} className="mb-4" />
                    <h2 className="text-xl font-medium mb-2">Missing Cart items?</h2>
                    <p className="text-gray-500 mb-6 text-sm">Login to see the items you added previously</p>
                    <Link to="/" className="bg-primary text-white px-12 py-3 rounded-sm shadow-md font-medium uppercase text-sm">Shop Now</Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bgGray">
            <Navbar />
            <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg-grid-cols-3 gap-4 min-h-[calc(100vh-450px)]">

                {}
                <div className="lg-col-span-2 bg-white shadow-sm rounded-sm">
                    <div className="p-4 border-b flex justify-between items-center">
                        <h2 className="text-lg font-medium">AuraMart ({cart.length})</h2>
                        <div className="flex items-center gap-2 text-sm">
                            <FaShieldAlt className="text-primary" />
                            <span>100% Safe Payments</span>
                        </div>
                    </div>

                    {cart.map((item) => (
                        <div key={item.product} className="flex gap-4 p-4 md-p-6 border-b">
                            <div className="w-24 h-24 md-w-32 md-h-32 flex-shrink-0 flex items-center justify-center">
                                <img src={item.image} alt={item.name} className="max-w-full max-h-full object-contain" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-base font-medium hover:text-primary cursor-pointer line-clamp-1">{item.name}</h3>
                                <p className="text-xs text-gray-500 mt-1">Seller: RetailNet</p>
                                <div className="mt-4 flex items-center gap-3">
                                    <span className="text-gray-400 line-through text-sm">₹{(item.price + 5000).toLocaleString('en-IN')}</span>
                                    <span className="text-xl font-bold">₹{item.price.toLocaleString('en-IN')}</span>
                                    <span className="text-green-600 text-sm font-bold">2 Offers Applied</span>
                                </div>

                                <div className="mt-6 flex items-center gap-6">
                                    <div className="flex items-center">
                                        <button
                                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-bold disabled:opacity-30"
                                            disabled={item.qty <= 1}
                                            onClick={() => updateCartQty(item.product, -1)}
                                        >-</button>
                                        <div className="border border-gray-300 px-4 py-1 mx-2 text-sm font-bold">{item.qty}</div>
                                        <button
                                            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-bold"
                                            onClick={() => updateCartQty(item.product, 1)}
                                        >+</button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.product)}
                                        className="font-bold text-sm text-gray-800 hover:text-primary uppercase"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                            <div className="hidden md-block w-40 text-right text-sm">
                                <span>Delivery by Sat, Mar 2 | </span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                        </div>
                    ))}

                    <div className="p-4 flex justify-end sticky bottom-0 bg-white shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
                        <button
                            onClick={() => navigate('/checkout')}
                            className="bg-secondary text-white px-16 py-4 font-bold rounded-sm shadow-md hover:bg-orange-600 transition uppercase tracking-wider"
                        >
                            Place Order
                        </button>
                    </div>
                </div>

                {}
                <div className="h-fit sticky top-20">
                    <div className="bg-white shadow-sm rounded-sm p-4">
                        <h3 className="text-gray-500 font-bold border-b pb-3 uppercase text-[13px] tracking-wide">Price Details</h3>
                        <div className="py-4 space-y-4 border-b border-dashed border-gray-300">
                            <div className="flex justify-between text-sm">
                                <div>Price ({totalItems} items)</div>
                                <div>₹{totalPrice.toLocaleString('en-IN')}</div>
                            </div>
                            <div className="flex justify-between text-sm">
                                <div>Discount</div>
                                <div className="text-green-600">- ₹{discount.toLocaleString('en-IN')}</div>
                            </div>
                            <div className="flex justify-between text-sm">
                                <div>Delivery Charges</div>
                                <div className="text-green-600">FREE</div>
                            </div>
                        </div>
                        <div className="py-4 border-b border-dashed border-gray-300">
                            <div className="flex justify-between text-lg font-bold">
                                <div>Total Amount</div>
                                <div>₹{finalPrice.toLocaleString('en-IN')}</div>
                            </div>
                        </div>
                        <div className="pt-3 text-green-600 font-bold text-sm">
                            You will save ₹{discount.toLocaleString('en-IN')} on this order
                        </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2 text-gray-500 text-xs font-bold uppercase p-2">
                        <FaShieldAlt className="text-lg" />
                        <span>Safe and Secure Payments. Easy returns. 100% Authentic products.</span>
                    </div>
                </div>

            </div>
            <Footer />
        </div >
    );
};

export default Cart;
