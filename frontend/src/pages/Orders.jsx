
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';
import { useAuth } from '../context/useAuth';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await api.get('/orders/myorders');
                setOrders(data);
            } catch (error) {
                console.error("Failed to fetch orders", error);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchOrders();
    }, [user]);

    return (
        <div className="min-h-screen bg-bgGray">
            <Navbar />
            <div className="container mx-auto px-4 py-8">
                <h2 className="text-2xl font-bold mb-6">My Orders</h2>

                {loading ? (
                    <div className="text-center">Loading...</div>
                ) : orders.length === 0 ? (
                    <div className="bg-white p-10 text-center shadow-sm">
                        <p className="text-gray-500">You have no orders yet.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map(order => (
                            <div key={order._id} className="bg-white p-6 shadow-sm rounded-sm hover:shadow-md transition">
                                <div className="flex flex-col md-flex-row justify-between mb-4 border-b pb-4">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase">Order ID</p>
                                        <p className="font-bold text-sm">{order._id}</p>
                                    </div>
                                    <div className="mt-2 md-mt-0">
                                        <p className="text-xs text-gray-500 uppercase">Placed On</p>
                                        <p className="font-bold text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    <div className="mt-2 md-mt-0">
                                        <p className="text-xs text-gray-500 uppercase">Status</p>
                                        <p className={`font-bold text-sm ${order.isDelivered ? 'text-green-600' : 'text-orange-600'}`}>
                                            {order.isDelivered ? 'Delivered' : 'Placed'}
                                        </p>
                                    </div>
                                    <div className="mt-2 md-mt-0">
                                        <p className="text-xs text-gray-500 uppercase">Total</p>
                                        <p className="font-bold text-primary text-sm">₹{order.totalPrice.toLocaleString('en-IN')}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {order.orderItems.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 items-center">
                                            <img src={item.image} alt={item.name} className="w-12 h-12 object-contain" />
                                            <div className="flex-1">
                                                <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                                                <p className="text-xs text-gray-500">Qty: {item.qty} | Price: ₹{item.price.toLocaleString('en-IN')}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
