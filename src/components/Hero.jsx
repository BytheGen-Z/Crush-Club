import React from 'react';

const Hero = ({ onOpenModal }) => {
    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: '80px', /* Navbar space */
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Decor Elements */}
            <div className="animate-float" style={{
                position: 'absolute',
                top: '20%',
                left: '10%',
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'rgba(255, 79, 163, 0.2)',
                filter: 'blur(20px)'
            }}></div>
            <div className="animate-float" style={{
                position: 'absolute',
                bottom: '30%',
                right: '10%',
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: 'rgba(255, 133, 194, 0.3)',
                filter: 'blur(40px)',
                animationDelay: '2s'
            }}></div>

            <div className="container fade-in">
                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    marginBottom: '20px',
                    color: 'var(--color-primary)'
                }}>
                    Your Next Crush Is <br />
                    <span className="text-gradient">One Tap Away.</span>
                </h1>

                <p style={{
                    fontSize: '1.2rem',
                    color: '#666',
                    maxWidth: '600px',
                    margin: '0 auto 40px',
                    lineHeight: '1.6'
                }}>
                    Meet, match, and connect with people who actually vibe with you.
                    Stop swiping on ghosts, start dating real people.
                </p>

                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button className="btn btn-primary" onClick={() => onOpenModal('signup')}>Join Now</button>
                    <button className="btn btn-secondary" onClick={() => {
                        const el = document.getElementById('features-section'); // Assumes we add an ID to features
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                        else window.scrollBy({ top: 600, behavior: 'smooth' });
                    }}>Explore Profiles</button>
                </div>

                {/* Social Proof Teaser */}
                <div style={{ marginTop: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                    <div style={{ display: 'flex' }}>
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: '#ddd',
                                border: '2px solid white',
                                marginLeft: '-10px',
                                backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`,
                                backgroundSize: 'cover'
                            }}></div>
                        ))}
                    </div>
                    <span style={{ fontSize: '0.9rem', color: '#666', fontWeight: '500' }}>
                        500+ joined today
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Hero;
