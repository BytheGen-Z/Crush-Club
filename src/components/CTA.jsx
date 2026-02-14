import React from 'react';

const CTA = ({ onOpenModal }) => {
    return (
        <section style={{
            padding: '100px 20px',
            textAlign: 'center',
            background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, var(--color-highlight) 100%)'
        }}>
            <div className="container">
                <h2 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    marginBottom: '30px',
                    color: 'var(--color-primary)'
                }}>
                    Stop Scrolling. <br />
                    Start Connecting.
                </h2>

                <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: '#666' }}>
                    Join thousands of real people finding real connections today.
                </p>

                <button className="btn btn-primary" style={{ padding: '20px 50px', fontSize: '1.2rem' }} onClick={() => onOpenModal('signup')}>
                    Enter Crush Clube
                </button>
            </div>
        </section>
    );
};

export default CTA;
