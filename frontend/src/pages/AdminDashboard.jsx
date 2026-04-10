
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../services/api';
import { useAuth } from '../context/useAuth';
import { FaCheck, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import ProductModal from '../components/ProductModal';

const AdminDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [activeTab, setActiveTab] = useState('products');
    const [loading, setLoading] = useState(false);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate('/');
        }
    }, [user, navigate]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'products') {
                const { data } = await api.get('/products');
                setProducts(data);
            } else if (activeTab === 'users') {
                const { data } = await api.get('/users');
                setUsers(data);
            } else if (activeTab === 'orders') {
                const { data } = await api.get('/orders');
                setOrders(data);
            }
        } catch (error) {
            console.error("Fetch failed", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const handleProductSave = async (formData) => {
        try {
            if (selectedProduct) {
                await api.put(`/products/${selectedProduct._id}`, formData);
            } else {
                await api.post('/products', formData);
            }
            setIsProductModalOpen(false);
            setSelectedProduct(null);
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to save product');
        }
    };

    const handleProductDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await api.delete(`/products/${id}`);
                fetchData();
            } catch (error) {
                alert('Failed to delete product');
            }
        }
    };

    const handleUserDelete = async (id) => {
        if (window.confirm('Delete this user?')) {
            try {
                await api.delete(`/users/${id}`);
                fetchData();
            } catch (error) {
                alert(error.response?.data?.message || 'Failed to delete user');
            }
        }
    };

    const toggleAdminStatus = async (user) => {
        try {
            await api.put(`/users/${user._id}`, { isAdmin: !user.isAdmin });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to update user');
        }
    };

    const openEditProduct = (p) => {
        setSelectedProduct(p);
        setIsProductModalOpen(true);
    };

    const openCreateProduct = () => {
        setSelectedProduct(null);
        setIsProductModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-bgGray">
            <Navbar />
            <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-450px)]">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Admin Dashboard</h2>
                    <div className="text-sm bg-blue-100 text-primary px-3 py-1 rounded-full font-bold">ADMIN ACCOUNT</div>
                </div>

                <div className="flex gap-4 mb-6 border-b">
                    {['products', 'orders', 'users'].map(tab => (
                        <button
                            key={tab}
                            className={`pb-2 px-6 font-bold uppercase text-xs tracking-widest transition-all ${activeTab === tab ? 'border-b-4 border-primary text-primary' : 'text-gray-500 hover:text-gray-700'}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="bg-white shadow-sm rounded-sm p-6 overflow-x-auto">
                    {loading ? (
                        <div className="text-center py-20 text-gray-400">Loading data...</div>
                    ) : (
                        <>
                            {activeTab === 'products' && (
                                <div>
                                    <div className="flex justify-between mb-4 items-center">
                                        <h3 className="text-lg font-bold text-gray-700 uppercase">Product Inventory</h3>
                                        <button
                                            onClick={openCreateProduct}
                                            className="bg-primary text-white px-6 py-2 rounded-sm text-xs font-bold shadow hover:opacity-90 transition"
                                        >
                                            + NEW PRODUCT
                                        </button>
                                    </div>
                                    <table className="w-full text-left text-sm whitespace-nowrap">
                                        <thead className="bg-gray-50 uppercase text-gray-500 font-bold border-b text-[10px]">
                                            <tr>
                                                <th className="p-4">ID</th>
                                                <th className="p-4">Name</th>
                                                <th className="p-4">Price</th>
                                                <th className="p-4">Category</th>
                                                <th className="p-4">Stock</th>
                                                <th className="p-4">Rating</th>
                                                <th className="p-4 text-center">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-gray-600">
                                            {products.map(p => (
                                                <tr key={p._id} className="border-b hover:bg-gray-50 transition">
                                                    <td className="p-4 text-xs font-mono">{p._id}</td>
                                                    <td className="p-4 font-bold text-gray-800">{p.name}</td>
                                                    <td className="p-4">₹{p.price.toLocaleString('en-IN')}</td>
                                                    <td className="p-4"><span className="bg-gray-100 px-2 py-1 rounded text-xs">{p.category}</span></td>
                                                    <td className="p-4 font-bold">{p.countInStock}</td>
                                                    <td className="p-4">{p.rating} ★</td>
                                                    <td className="p-4 flex gap-4 justify-center">
                                                        <button
                                                            onClick={() => openEditProduct(p)}
                                                            className="text-blue-600 hover:scale-110 transition font-bold uppercase text-[10px]"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleProductDelete(p._id)}
                                                            className="text-red-600 hover:scale-110 transition font-bold uppercase text-[10px]"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {activeTab === 'orders' && (
                                <div>
                                    <h3 className="text-lg font-bold text-gray-700 uppercase mb-4">Total Orders</h3>
                                    <table className="w-full text-left text-sm whitespace-nowrap">
                                        <thead className="bg-gray-50 uppercase text-gray-500 font-bold border-b text-[10px]">
                                            <tr>
                                                <th className="p-4">Order ID</th>
                                                <th className="p-4">User</th>
                                                <th className="p-4">Date</th>
                                                <th className="p-4">Total</th>
                                                <th className="p-4">Paid</th>
                                                <th className="p-4">Delivered</th>
                                                <th className="p-4 text-center">Details</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-gray-600">
                                            {orders.map(order => (
                                                <tr key={order._id} className="border-b hover:bg-gray-50 transition">
                                                    <td className="p-4 text-xs font-mono">{order._id}</td>
                                                    <td className="p-4 font-bold">{order.user ? order.user.name : 'Deleted User'}</td>
                                                    <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                                                    <td className="p-4 font-bold text-primary">₹{order.totalPrice.toLocaleString('en-IN')}</td>
                                                    <td className="p-4">{order.isPaid ? <FaCheck className="text-green-500" /> : <FaTimes className="text-red-500" />}</td>
                                                    <td className="p-4">{order.isDelivered ? <FaCheck className="text-green-500" /> : <FaTimes className="text-red-500" />}</td>
                                                    <td className="p-4 text-center flex gap-2 justify-center">
                                                        <button className="text-gray-400 hover:text-primary transition"><FaExternalLinkAlt /></button>
                                                        {!order.isDelivered && (
                                                            <button
                                                                onClick={async () => {
                                                                    if (window.confirm('Mark as delivered?')) {
                                                                        await api.put(`/orders/${order._id}/deliver`);
                                                                        fetchData();
                                                                    }
                                                                }}
                                                                className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded font-bold uppercase"
                                                            >
                                                                Deliver
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {activeTab === 'users' && (
                                <div>
                                    <h3 className="text-lg font-bold text-gray-700 uppercase mb-4">User Management</h3>
                                    <table className="w-full text-left text-sm whitespace-nowrap">
                                        <thead className="bg-gray-50 uppercase text-gray-500 font-bold border-b text-[10px]">
                                            <tr>
                                                <th className="p-4">User ID</th>
                                                <th className="p-4">Name</th>
                                                <th className="p-4">Email</th>
                                                <th className="p-4">Admin</th>
                                                <th className="p-4 text-center">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-gray-600">
                                            {users.map(user => (
                                                <tr key={user._id} className="border-b hover:bg-gray-50 transition">
                                                    <td className="p-4 text-xs font-mono">{user._id}</td>
                                                    <td className="p-4 font-bold">{user.name}</td>
                                                    <td className="p-4 italic">{user.email}</td>
                                                    <td className="p-4">{user.isAdmin ? <FaCheck className="text-green-500" /> : <FaTimes className="text-red-500" />}</td>
                                                    <td className="p-4 text-center flex gap-4 justify-center">
                                                        <button
                                                            onClick={() => toggleAdminStatus(user)}
                                                            className="text-blue-600 hover:scale-110 transition font-bold uppercase text-[10px]"
                                                        >
                                                            {user.isAdmin ? 'Revoke Admin' : 'Make Admin'}
                                                        </button>
                                                        <button
                                                            onClick={() => handleUserDelete(user._id)}
                                                            className="text-red-600 hover:scale-110 transition font-bold uppercase text-[10px]"
                                                        >
                                                            Remove
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
            {isProductModalOpen && (
                <ProductModal
                    isOpen={isProductModalOpen}
                    onClose={() => setIsProductModalOpen(false)}
                    product={selectedProduct}
                    onSave={handleProductSave}
                />
            )}
        </div>
    );
};

export default AdminDashboard;
