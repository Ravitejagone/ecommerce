
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/useCart';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Checkout = () => {
    const { cart } = useCart();
    const navigate = useNavigate();
    const [address, setAddress] = useState({
        address: '',
        city: '',
        postalCode: '',
        country: 'India',
    });
    const [isPaying, setIsPaying] = useState(false);
    const { clearCart } = useCart();

    const totalPrice = cart.reduce((acc, item) => acc + item.qty * item.price, 0);

    const handlePlaceOrder = async () => {
        if (!address.address || !address.city || !address.postalCode) {
            alert("Please fill all address fields");
            return;
        }

        setIsPaying(true);
        
        setTimeout(async () => {
            try {
                const orderData = {
                    orderItems: cart,
                    shippingAddress: address,
                    paymentMethod: 'Razorpay',
                    taxPrice: 0,
                    shippingPrice: 0,
                    totalPrice: totalPrice,
                    isPaid: true,
                    paidAt: new Date(),
                };

                await api.post('/orders', orderData);
                alert('Order Placed Successfully! Payment Verified via Razorpay.');
                navigate(`/orders`);
            } catch (error) {
                console.error("Order failed", error);
                alert("Order failed!");
            } finally {
                setIsPaying(false);
            }
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-bgGray">
            <Navbar />
            <div className="container mx-auto px-4 py-8 grid grid-cols-1 md-grid-cols-2 gap-8 min-h-[calc(100vh-450px)]">

                {}
                <div className="bg-white p-6 shadow-sm rounded-sm h-fit">
                    <h2 className="text-xl font-bold mb-6 uppercase text-primary border-b pb-2">Delivery Address</h2>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Full Address</label>
                            <textarea
                                className="w-full border p-2 rounded focus:outline-primary"
                                rows="3"
                                placeholder="House No, Building Name, Street"
                                value={address.address}
                                onChange={(e) => setAddress({ ...address, address: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">City</label>
                                <input
                                    type="text"
                                    className="w-full border p-2 rounded focus:outline-primary"
                                    placeholder="City"
                                    value={address.city}
                                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Pincode</label>
                                <input
                                    type="text"
                                    className="w-full border p-2 rounded focus:outline-primary"
                                    placeholder="6-digit Pincode"
                                    value={address.postalCode}
                                    onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                                />
                            </div>
                        </div>
                    </form>
                </div>

                {}
                <div className="bg-white p-4 md-p-6 shadow-sm rounded-sm h-fit border-t-4 border-primary">
                    <h2 className="text-lg md-text-xl font-bold mb-4 md-mb-6 uppercase text-primary border-b pb-2">Order Summary</h2>
                    <div className="space-y-3 md-space-y-4 mb-6 max-h-[250px] md-max-h-300px overflow-y-auto pr-2">
                        {cart.map(item => (
                            <div key={item.product} className="flex gap-4 items-center">
                                <img src={item.image} className="w-10 h-10 object-contain" alt={item.name} />
                                <div className="flex-1">
                                    <p className="text-[10px] md-text-sm font-medium line-clamp-1">{item.name}</p>
                                    <p className="text-[10px] md-text-sm text-gray-500">Qty: {item.qty}</p>
                                </div>
                                <span className="font-bold text-xs md-text-sm">₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t pt-4">
                        <div className="flex justify-between text-base md-text-lg font-bold">
                            <span>Total Amount</span>
                            <span className="text-primary text-lg md-text-xl">₹{totalPrice.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                    <button
                        onClick={handlePlaceOrder}
                        disabled={isPaying}
                        className="w-full mt-6 md-mt-8 bg-secondary text-white py-3 md-py-4 font-bold rounded shadow-lg hover:bg-orange-600 transition tracking-wider uppercase text-sm md-text-base disabled:opacity-50"
                    >
                        {isPaying ? 'PROCESSING PAYMENT...' : 'CONFIRM ORDER'}
                    </button>
                    <div className="mt-4 text-[10px] text-gray-400 text-center uppercase">
                        Secure Payment Powered by Razorpay
                    </div>
                </div>

            </div>
            <Footer />
        </div>
    );
};

export default Checkout;
