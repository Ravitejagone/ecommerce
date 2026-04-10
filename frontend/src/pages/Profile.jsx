import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/useAuth';
import { Link } from 'react-router-dom';
import { FaUser, FaFolderOpen, FaPowerOff, FaMapMarkerAlt, FaEnvelope, FaPhone, FaChevronRight } from 'react-icons/fa';

const Profile = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('info');

    if (!user) return (
        <div className="min-h-screen bg-bgGray">
            <Navbar />
            <div className="container mx-auto p-20 text-center">
                <h2 className="text-xl font-medium mb-4">Please login to view profile</h2>
                <a href="/login" className="bg-primary text-white px-8 py-2 rounded shadow">Login Now</a>
            </div>
            <Footer />
        </div>
    );

    const handleLogout = () => {
        logout();
        window.location.href = '/login';
    };

    return (
        <div className="min-h-screen bg-bgGray">
            <Navbar />

            <div className="container mx-auto px-4 py-8 flex flex-col md-flex-row gap-4 min-h-[calc(100vh-450px)]">

                {}
                <div className="w-full md-w-1-4 space-y-4">
                    {}
                    <div className="bg-white p-4 shadow-sm flex items-center gap-4 rounded-sm">
                        <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/profile-pic-male_4811a3.svg" alt="" className="w-12 h-12" />
                        <div>
                            <p className="text-[12px] text-gray-500">Hello,</p>
                            <p className="font-bold text-gray-800">{user.name}</p>
                            <label className="text-primary text-[10px] cursor-pointer mt-1 block">Change Photo</label>
                            <input type="file" className="hidden" />
                        </div>
                    </div>

                    {}
                    <div className="bg-white shadow-sm rounded-sm">
                        <Link to="/orders" className="border-b p-4 text-gray-700 font-bold flex items-center gap-4 hover:bg-gray-50 transition cursor-pointer">
                            <FaFolderOpen className="text-primary" />
                            <span className="uppercase text-[14px]">My Orders</span>
                            <FaChevronRight className="ml-auto text-[10px]" />
                        </Link>

                        <div className="border-b">
                            <div className="p-4 flex items-center gap-4 text-primary font-bold">
                                <FaUser />
                                <span className="uppercase text-[14px]">Account Settings</span>
                            </div>
                            <div className="pb-4">
                                <div
                                    className={`pl-12 py-2 cursor-pointer text-sm ${activeTab === 'info' ? 'text-primary font-medium bg-blue-50' : 'hover:text-primary'}`}
                                    onClick={() => setActiveTab('info')}
                                >
                                    Profile Information
                                </div>
                                <div
                                    className={`pl-12 py-2 cursor-pointer text-sm ${activeTab === 'addresses' ? 'text-primary font-medium bg-blue-50' : 'hover:text-primary'}`}
                                    onClick={() => setActiveTab('addresses')}
                                >
                                    Manage Addresses
                                </div>
                            </div>
                        </div>

                        <div className="p-4 flex items-center gap-4 border-b cursor-pointer hover:text-primary transition" onClick={handleLogout}>
                            <FaPowerOff className="text-primary" />
                            <span className="font-bold text-[14px] uppercase text-gray-600">Logout</span>
                        </div>
                    </div>
                </div>

                {}
                <div className="w-full md-w-3-4 bg-white shadow-sm p-6 md-p-8 rounded-sm">
                    {activeTab === 'info' && (
                        <div className="fade-in">
                            <h2 className="text-lg font-bold mb-8">Personal Information</h2>
                            <div className="grid grid-cols-1 md-grid-cols-2 gap-6 max-w-2xl">
                                <div>
                                    <label className="block text-sm text-gray-500 mb-2">First Name</label>
                                    <input type="text" value={user.name.split(' ')[0]} disabled className="w-full border p-2 bg-gray-50 rounded-sm" />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-500 mb-2">Last Name</label>
                                    <input type="text" value={user.name.split(' ')[1] || ''} disabled className="w-full border p-2 bg-gray-50 rounded-sm" />
                                </div>
                            </div>

                            <div className="mt-8">
                                <label className="block text-sm font-medium mb-4">Your Gender</label>
                                <div className="flex gap-6">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="gender" defaultChecked /> <span>Male</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="gender" /> <span>Female</span>
                                    </label>
                                </div>
                            </div>

                            <div className="mt-8 max-w-2xl">
                                <h3 className="text-sm font-bold mb-4">Email Address</h3>
                                <input type="email" value={user.email} disabled className="w-full border p-2 bg-gray-50 rounded-sm max-w-md" />
                            </div>

                            <div className="mt-8 max-w-2xl">
                                <h3 className="text-sm font-bold mb-4">Mobile Number</h3>
                                <input type="text" value="+91 9988776655" disabled className="w-full border p-2 bg-gray-50 rounded-sm max-w-md" />
                            </div>

                            <div className="mt-12 text-gray-400 text-xs">
                                <p className="mb-2 font-bold uppercase">FAQs</p>
                                <p className="mb-4">What happens when I update my email address (or mobile number)?</p>
                                <p className="mb-4">Your login email id (or mobile number) changes, likewise. You'll receive all your future communications on your new email id (or mobile number).</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'addresses' && (
                        <div className="fade-in">
                            <h2 className="text-lg font-bold mb-8 uppercase tracking-wide">Manage Addresses</h2>
                            <div className="border p-4 rounded-sm flex items-center justify-center border-gray-300 text-primary font-bold cursor-pointer hover:bg-gray-50 transition mb-6 uppercase text-sm">
                                + Add a new address
                            </div>

                            <div className="border border-gray-200 p-6 rounded-sm relative group">
                                <div className="absolute top-4 right-4 flex gap-4">
                                    <span className="text-xs font-bold text-primary cursor-pointer uppercase">Edit</span>
                                    <span className="text-xs font-bold text-primary cursor-pointer uppercase">Delete</span>
                                </div>
                                <span className="bg-gray-100 text-[10px] px-2 py-0.5 rounded font-bold uppercase text-gray-400 mb-3 inline-block">Home</span>
                                <div className="flex gap-4 font-bold mb-2">
                                    <span>{user.name}</span>
                                    <span>9876543210</span>
                                </div>
                                <p className="text-sm text-gray-600 line-clamp-2">
                                    Flat 402, Sunshine Apartments, Road No. 7, Jubilee Hills, Hyderabad, Telangana - 500033
                                </p>
                            </div>
                        </div>
                    )}
                </div>

            </div>

            <Footer />
        </div>
    );
};

export default Profile;
