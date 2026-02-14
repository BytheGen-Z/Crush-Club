import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

const Modal = ({ isOpen, onClose, initialMode = 'signup' }) => {
    const [mode, setMode] = useState(initialMode); // 'login' or 'signup'

    if (!isOpen) return null;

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
