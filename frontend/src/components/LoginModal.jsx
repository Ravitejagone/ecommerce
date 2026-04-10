import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/aura-logo.png';

const LoginModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>&times;</button>
                <div className="auth-card">
                    <div className="auth-sidebar">
                        <h2 className="text-2xl font-bold mb-4">Login</h2>
                        <p className="text-lg opacity-90">Get access to your Orders, Wishlist and Recommendations</p>
                        <img
                            src={logo}
                            alt="Login logo"
                            style={{ width: '100%', marginTop: 'auto', marginBottom: '20px' }}
                        />
                    </div>
                    <div className="auth-form-container">
                        <h3 className="text-xl font-bold mb-8">Please login to continue</h3>
                        <div className="flex flex-col gap-6" style={{ width: '100%' }}>
                            <Link
                                to="/login"
                                className="bg-secondary text-white text-center py-3 font-bold rounded shadow-md uppercase tracking-wider"
                                onClick={onClose}
                            >
                                Login
                            </Link>
                            <p className="text-center text-sm text-gray-500">
                                New to AuraMart? <Link to="/register" className="text-primary font-bold" onClick={onClose}>Create an account</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginModal;
