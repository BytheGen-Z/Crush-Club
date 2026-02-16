import React from 'react';
import { Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{
            background: 'var(--color-dark)',
            color: 'white',
            padding: '60px 20px 20px',
            marginTop: '50px'
        }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: '40px',
                    paddingBottom: '40px',
                    borderBottom: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <div>
                        <h3 style={{ fontFamily: 'var(--font-logo)', fontSize: '2rem', marginBottom: '20px', color: 'var(--color-primary)' }}>
                            Crush Clube
                        </h3>
                        <p style={{ color: '#aaa', maxWidth: '300px' }}>
                            The dating app for people who hate dating apps.
                            Real connections, no games.
                        </p>
                    </div>

                    <div>
                        <h4 style={{ color: 'white', marginBottom: '15px' }}>Legal</h4>
                        <ul style={{ listStyle: 'none', color: '#aaa' }}>
                            <li style={{ marginBottom: '10px' }}><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a></li>
                            <li style={{ marginBottom: '10px' }}><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a></li>
                            <li style={{ marginBottom: '10px' }}><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Cookie Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ color: 'white', marginBottom: '15px' }}>Connect</h4>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <a href="#" style={{ color: 'white' }}><Instagram /></a>
                            <a href="#" style={{ color: 'white' }}><Twitter /></a>
                            <a href="#" style={{ color: 'white' }}><Mail /></a>
                        </div>
                    </div>
                </div>

                <div style={{ paddingTop: '20px', textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Crush Clube. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
