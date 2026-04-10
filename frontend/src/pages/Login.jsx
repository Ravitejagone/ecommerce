
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import logo from '../assets/aura-logo.png';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login(email, password);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card-dark">
                
                <div className="auth-left-dark">
                    <div className="text-center">
                        <img
                            src={logo}
                            style={{ width: '185px' }}
                            alt="logo"
                        />
                        <h2 className="mt-4 mb-5" style={{ fontSize: '24px', fontWeight: 'bold' }}>Welcome to AuraMart</h2>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <p style={{ marginBottom: '20px', color: '#eee' }}>Please login to your account</p>

                        {error && <div style={{ color: '#ff6b6b', fontSize: '14px', marginBottom: '16px', fontWeight: 'bold' }}>{error}</div>}

                        <div style={{ marginBottom: '20px' }}>
                            <input
                                type="email"
                                className="auth-input-dark"
                                placeholder="Username or email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div style={{ marginBottom: '25px' }}>
                            <input
                                type="password"
                                className="auth-input-dark"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <div className="text-center" style={{ marginBottom: '30px' }}>
                            <button className="btn-gradient" type="submit">LOG IN</button>
                            <div style={{ marginTop: '20px' }}>
                                <a href="#!" className="text-muted-light">Forgot password?</a>
                            </div>
                        </div>

                        <div className="flex items-center justify-center" style={{ gap: '15px' }}>
                            <p className="mb-0" style={{ fontSize: '14px', color: '#eee' }}>Don't have an account?</p>
                            <Link to="/register" className="btn-outline-custom">CREATE NEW</Link>
                        </div>
                    </form>
                </div>

                {}
                <div className="auth-right-gradient md-flex sm-hidden">
                    <div>
                        <h3 className="mb-4" style={{ fontSize: '28px', fontWeight: 'bold' }}>We are more than just a company</h3>
                        <p style={{ lineHeight: '1.6', fontSize: '14px', opacity: '0.9' }}>
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
                            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
