import React from 'react';
import { UserPlus, Sparkles, MessageCircle } from 'lucide-react';

const StepCard = ({ icon: Icon, title, description, step }) => (
    <div className="glass-card" style={{
        padding: '40px 20px',
        textAlign: 'center',
        transition: 'transform 0.3s ease',
        cursor: 'default',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
    }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
        <div style={{
            width: '40px',
            height: '40px',
            background: 'var(--color-primary)',
            color: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            position: 'absolute',
            top: '-20px',
            left: '50%',
            transform: 'translateX(-50%)',
            boxShadow: '0 4px 10px rgba(255, 79, 163, 0.4)'
        }}>
            {step}
        </div>

        <div style={{
            background: 'var(--color-highlight)',
            padding: '20px',
            borderRadius: '50%',
            color: 'var(--color-primary)',
            marginBottom: '10px'
        }}>
            <Icon size={32} />
        </div>

        <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{title}</h3>
        <p style={{ color: '#666', lineHeight: '1.6' }}>{description}</p>
    </div>
);

const HowItWorks = () => {
    return (
        <section style={{ padding: 'var(--section-padding)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>How It Works</h2>
                    <p style={{ color: '#666' }}>Simple steps to find your perfect match.</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '40px',
                    marginTop: '40px'
                }}>
                    <StepCard
                        step="1"
                        icon={UserPlus}
                        title="Create Profile"
                        description="Sign up in seconds. Add your best photos and tell us what you're looking for."
                    />
                    <StepCard
                        step="2"
                        icon={Sparkles}
                        title="Match Vibes"
                        description="Our smart algorithm finds people who match your energy and interests."
                    />
                    <StepCard
                        step="3"
                        icon={MessageCircle}
                        title="Start Chatting"
                        description="Break the ice instantly. No waiting games, just real connections."
                    />
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
