import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const Navbar = ({ onOpenModal }) => {
    const [scrolled, setScrolled] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 20;
            setScrolled(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.body.classList.toggle('dark-mode');
    };

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-card py-3 top-0' : 'bg-transparent py-5 top-0'}`}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                padding: scrolled ? '15px 20px' : '25px 20px',
                background: scrolled ? 'var(--glass-bg)' : 'transparent',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
                zIndex: 1000,
                transition: 'all 0.3s ease'
            }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" style={{
                    fontFamily: 'var(--font-logo)',
                    fontSize: '1.8rem',
                    color: 'var(--color-primary)',
                    textDecoration: 'none'
                }}>
                    Crush Clube
                </a>

                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <button onClick={toggleDarkMode} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', display: 'flex', alignItems: 'center' }}>
                        {darkMode ? <Sun size={24} /> : <Moon size={24} />}
                    </button>
                    <button className="btn btn-secondary" style={{ padding: '8px 20px', fontSize: '0.9rem' }} onClick={() => onOpenModal('login')}>Log In</button>
                    <button className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }} onClick={() => onOpenModal('signup')}>Join Now</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
