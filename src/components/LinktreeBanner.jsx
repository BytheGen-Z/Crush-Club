import React from 'react';

const LinktreeBanner = () => {
    return (
        <div style={{
            background: 'var(--color-dark)',
            color: 'white',
            padding: '10px 20px',
            textAlign: 'center',
            fontSize: '0.9rem',
            fontWeight: '500',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px',
            position: 'relative',
            zIndex: 1001
        }}>
            <span>Crush Clube — Where Matches Turn Into Magic 💗</span>
            <button style={{
                background: 'var(--color-primary)',
                border: 'none',
                color: 'white',
                padding: '5px 15px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                cursor: 'pointer'
            }}>Tap to Join</button>
        </div>
    );
};

export default LinktreeBanner;
