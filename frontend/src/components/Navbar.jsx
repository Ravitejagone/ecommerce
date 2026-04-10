import React, { useState, useEffect } from 'react';
import { FaSearch, FaShoppingCart, FaUser, FaAngleDown, FaMapMarkerAlt, FaPlane, FaThLarge } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/useCart';
import { useAuth } from '../context/useAuth';
import api from '../services/api';
import logo from '../assets/aura-logo.png';

const Navbar = () => {
    const { cart } = useCart();
    const { user, logout } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (user && searchTerm.trim().length > 1) {
            const delayDebounceFn = setTimeout(async () => {
                try {
                    const { data } = await api.get(`/products?keyword=${searchTerm}`);
                    setSuggestions(data.products ? data.products.slice(0, 5) : []);
                    setShowSuggestions(true);
                } catch (error) {
                    console.error("Search failed", error);
                }
            }, 300);
            return () => clearTimeout(delayDebounceFn);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }, [searchTerm]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }
        if (searchTerm.trim()) {
            navigate(`/?search=${searchTerm}`);
            setShowSuggestions(false);
        }
    };

    return (
        <header className="main-header">
            { }
            <div className="top-bar">
                <div className="container top-bar-container">
                    <div className="top-tabs">
                        <div className="tab active">
                            <img src={logo} alt="Logo" style={{ height: '20px', marginRight: '8px' }} />
                            <span>AuraMart</span>
                        </div>
                    </div>
                    <div className="location-selector">
                        <FaMapMarkerAlt style={{ marginRight: '8px', color: '#1f2937' }} />
                        <span>Location not set</span>
                        <a href="#!" style={{ color: '#2874f0', marginLeft: '8px', textDecoration: 'none' }}>Select delivery location &gt;</a>
                    </div>
                </div>
            </div>

            { }
            <nav className="navbar">
                <div className="container nav-container">
                    <div className="search-bar">
                        <form onSubmit={handleSearchSubmit} className="nav-search-form">
                            <div className="search-icon-wrapper">
                                <FaSearch className="search-icon" />
                            </div>
                            <input
                                type="text"
                                className="nav-search-input"
                                placeholder="Search for Products, Brands and More"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onFocus={() => searchTerm.length > 1 && setShowSuggestions(true)}
                            />
                        </form>

                        {showSuggestions && suggestions.length > 0 && (
                            <div className="suggestions-dropdown">
                                {suggestions.map(p => (
                                    <Link
                                        key={p._id}
                                        to={`/product/${p._id}`}
                                        className="suggestion-item"
                                        onClick={() => setShowSuggestions(false)}
                                    >
                                        <img src={p.images[0]} style={{ width: '32px', height: '32px', objectFit: 'contain' }} alt="" />
                                        <span>{p.name}</span>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="nav-actions">
                        {user ? (
                            <div className="user-profile">
                                <FaUser />
                                <span>{user.name.split(' ')[0]}</span>
                                <FaAngleDown style={{ fontSize: '10px', marginLeft: '4px' }} />

                                <div className="user-dropdown">
                                    {user && user.isAdmin && (
                                        <Link to="/admin" className="dropdown-item">
                                            <FaThLarge style={{ color: 'var(--primary)', fontSize: '14px' }} />
                                            <span>Admin Control</span>
                                        </Link>
                                    )}
                                    <Link to="/profile" className="dropdown-item">
                                        <FaUser style={{ color: 'var(--primary)', fontSize: '14px' }} />
                                        <span>My Profile</span>
                                    </Link>
                                    <Link to="/orders" className="dropdown-item">
                                        <FaSearch style={{ color: 'var(--primary)', fontSize: '14px' }} />
                                        <span>Orders</span>
                                    </Link>
                                    <Link to="/profile" className="dropdown-item">
                                        <FaAngleDown style={{ color: 'var(--primary)', fontSize: '14px' }} />
                                        <span>Settings</span>
                                    </Link>
                                    <div className="dropdown-item" onClick={handleLogout} style={{ cursor: 'pointer' }}>
                                        <FaAngleDown style={{ color: 'var(--secondary)', fontSize: '14px', transform: 'rotate(90deg)' }} />
                                        <span>Logout</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="login-btn-new">
                                <FaUser className="action-icon" />
                                <span>Login</span>
                                <FaAngleDown className="dropdown-arrow" />
                            </Link>
                        )}


                        <Link to="/cart" className="nav-link-new cart-link">
                            <FaShoppingCart className="action-icon" />
                            <span>Cart</span>
                            {cart.length > 0 && <span className="cart-badge-new">{cart.length}</span>}
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
