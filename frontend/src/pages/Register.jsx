
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import logo from '../assets/aura-logo.png';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        const res = await register(name, email, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card-dark">
                {}
                <div className="auth-left-dark">
                    <div className="text-center">
                        <img
                            src={logo}
                            style={{ width: '185px' }}
                            alt="logo"
                        />
                        <h2 className="mt-4 mb-5" style={{ fontSize: '24px', fontWeight: 'bold' }}>Join The AuraMart Team</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <p style={{ marginBottom: '20px', color: '#eee' }}>Create your account today</p>

                        {error && <div style={{ color: '#ff6b6b', fontSize: '14px', marginBottom: '16px', fontWeight: 'bold' }}>{error}</div>}

                        <div style={{ marginBottom: '15px' }}>
                            <input
                                type="text"
                                className="auth-input-dark"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div style={{ marginBottom: '15px' }}>
                            <input
                                type="email"
                                className="auth-input-dark"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div style={{ marginBottom: '15px' }}>
                            <input
                                type="password"
                                className="auth-input-dark"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div style={{ marginBottom: '25px' }}>
                            <input
                                type="password"
                                className="auth-input-dark"
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="text-center" style={{ marginBottom: '30px' }}>
                            <button className="btn-gradient" type="submit">SIGN UP</button>
                            <p className="text-xs mt-3" style={{ color: '#bbb' }}>
                                By signing up, you agree to our Terms & Conditions.
                            </p>
                        </div>

                        <div className="flex items-center justify-center" style={{ gap: '15px' }}>
                            <p className="mb-0" style={{ fontSize: '14px', color: '#eee' }}>Already have an account?</p>
                            <Link to="/login" className="btn-outline-custom">LOG IN</Link>
                        </div>
                    </form>
                </div>

                {}
                <div className="auth-right-gradient md-flex sm-hidden">
                    <div>
                        <h3 className="mb-4" style={{ fontSize: '28px', fontWeight: 'bold' }}>Experience shopping like never before</h3>
                        <p style={{ lineHeight: '1.8', fontSize: '14px', opacity: '0.9' }}>
                            Join the AuraMart community and unlock a premium shopping experience.
                            From exclusive deals to personalized collections, we bring the best of
                            the world right to your doorstep. Seamless, secure, and stylish.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
