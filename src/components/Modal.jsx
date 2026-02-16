import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

const Modal = ({ isOpen, onClose, initialMode = 'signup' }) => {
<<<<<<< HEAD
    const [mode, setMode] = useState(initialMode);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        gender: '',
        age: ''
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // For Google Apps Script, we often need 'no-cors' mode if calling from browser client side,
            // but 'no-cors' makes the response opaque.
            // However, usually we can just send it.
            // If the user set "Anyone" access, standard POST should work.
            // We'll use a hidden iframe or simple fetch.

            const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz-B0Ny3O6MRW-8sfd1KrCCgvWbO7C0Vs-ODde7UtGco8RlOnIryh7FPPpKXatm74T9/exec";

            await fetch(SCRIPT_URL, {
                method: 'POST',
                // mode: 'no-cors', // standard hack for google sheets from client side if CORS issues arise
                headers: {
                    'Content-Type': 'text/plain;charset=utf-8', // Google Apps Script dislikes application/json with CORS sometimes
                },
                body: JSON.stringify(formData)
            });

            // Since we might be using no-cors or simple opaque response, we assume success if no network error thrown.
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onClose();
                setFormData({ name: '', email: '', password: '', gender: '', age: '' });
            }, 2000);

        } catch (error) {
            console.error("Error submitting form", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

=======
    const [mode, setMode] = useState(initialMode); // 'login' or 'signup'

    if (!isOpen) return null;

>>>>>>> 7408942784675771d5998cb7b3ddce5ed26da0a5
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: '20px'
        }} onClick={onClose}>
            <div style={{
                background: 'white',
                width: '100%',
                maxWidth: '450px',
                borderRadius: '20px',
                padding: '30px',
                position: 'relative',
                animation: 'fadeIn 0.3s ease'
            }} onClick={e => e.stopPropagation()}>

                <button onClick={onClose} style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer'
                }}><X /></button>

<<<<<<< HEAD
                {success ? (
                    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                        <div style={{
                            width: '60px', height: '60px', borderRadius: '50%', background: '#4BB543',
                            color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 20px'
                        }}>
                            <Check size={32} />
                        </div>
                        <h3 style={{ color: 'var(--color-primary)', fontSize: '1.5rem' }}>Welcome to the Club! 💖</h3>
                        <p style={{ color: '#666', marginTop: '10px' }}>Your details have been saved.</p>
                    </div>
                ) : (
                    <>
                        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: 'var(--color-primary)' }}>
                            {mode === 'signup' ? 'Join the Club' : 'Welcome Back'}
                        </h2>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {mode === 'signup' && (
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    type="text"
                                    placeholder="Full Name"
                                    style={inputStyle}
                                    required
                                />
                            )}

                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                type="email"
                                placeholder="Email Address"
                                style={inputStyle}
                                required
                            />

                            <input
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                type="password"
                                placeholder="Password"
                                style={inputStyle}
                                required
                            />

                            {mode === 'signup' && (
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <select name="gender" value={formData.gender} onChange={handleChange} style={{ ...inputStyle, flex: 1 }}>
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="non-binary">Non-binary</option>
                                    </select>
                                    <select name="age" value={formData.age} onChange={handleChange} style={{ ...inputStyle, flex: 1 }}>
                                        <option value="">Age</option>
                                        <option value="18-24">18-24</option>
                                        <option value="25-30">25-30</option>
                                        <option value="30+">30+</option>
                                    </select>
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary"
                                style={{ width: '100%', marginTop: '10px', opacity: loading ? 0.7 : 1 }}
                                disabled={loading}
                            >
                                {loading ? 'Processing...' : (mode === 'signup' ? 'Create Account' : 'Log In')}
                            </button>

                            <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666', marginTop: '10px' }}>
                                {mode === 'signup' ? 'Already have an account?' : "Don't have an account?"}
                                <span style={linkStyle} onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
                                    {mode === 'signup' ? ' Log In' : ' Sign Up'}
                                </span>
                            </p>
                        </form>
                    </>
=======
                <h2 style={{ textAlign: 'center', marginBottom: '20px', color: 'var(--color-primary)' }}>
                    {mode === 'signup' ? 'Join the Club' : 'Welcome Back'}
                </h2>

                {mode === 'signup' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input type="text" placeholder="Full Name" style={inputStyle} />
                        <input type="email" placeholder="Email Address" style={inputStyle} />
                        <input type="password" placeholder="Password" style={inputStyle} />

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <select style={{ ...inputStyle, flex: 1 }}>
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="non-binary">Non-binary</option>
                            </select>
                            <select style={{ ...inputStyle, flex: 1 }}>
                                <option value="">Age</option>
                                <option value="18-24">18-24</option>
                                <option value="25-30">25-30</option>
                                <option value="30+">30+</option>
                            </select>
                        </div>

                        <button className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                            Create Account
                        </button>

                        <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666', marginTop: '10px' }}>
                            Already have an account? <span style={linkStyle} onClick={() => setMode('login')}>Log In</span>
                        </p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <input type="email" placeholder="Email Address" style={inputStyle} />
                        <input type="password" placeholder="Password" style={inputStyle} />

                        <button className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                            Log In
                        </button>

                        <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666', marginTop: '10px' }}>
                            Don't have an account? <span style={linkStyle} onClick={() => setMode('signup')}>Sign Up</span>
                        </p>
                    </div>
>>>>>>> 7408942784675771d5998cb7b3ddce5ed26da0a5
                )}
            </div>
        </div>
    );
};

const inputStyle = {
    padding: '12px 15px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '1rem',
    outline: 'none',
    width: '100%',
    fontFamily: 'var(--font-body)'
};

const linkStyle = {
    color: 'var(--color-primary)',
    fontWeight: '600',
    cursor: 'pointer',
    textDecoration: 'underline'
};

export default Modal;
