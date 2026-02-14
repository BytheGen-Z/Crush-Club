import React from 'react';
import { Heart, Shield, Ghost, Users, Filter, Zap } from 'lucide-react';

const FeatureItem = ({ icon: Icon, title, description }) => (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <div style={{
            background: 'white',
            padding: '12px',
            borderRadius: '12px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            color: 'var(--color-primary)'
        }}>
            <Icon size={24} />
        </div>
        <div>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '8px', fontWeight: '600' }}>{title}</h4>
            <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.5' }}>{description}</p>
        </div>
    </div>
);

const Features = () => {
    return (
        <section style={{ padding: 'var(--section-padding)', background: 'rgba(255,255,255,0.5)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Why <span style={{ color: 'var(--color-primary)' }}>Crush Clube?</span></h2>
                    <p style={{ color: '#666' }}>Designed for modern dating, minus the games.</p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '40px'
                }}>
                    <FeatureItem
                        icon={Heart}
                        title="Smart Matching"
                        description="We connect you based on vibes, values, and interests, not just looks."
                    />
                    <FeatureItem
                        icon={Shield}
                        title="Profile Verification"
                        description="All profiles are verified to ensure you're talking to real people."
                    />
                    <FeatureItem
                        icon={Ghost}
                        title="Privacy Protection"
                        description="Your data is safe. We never post to your social media without permission."
                    />
                    <FeatureItem
                        icon={Users}
                        title="Real Users Only"
                        description="Strict anti-bot measures mean more genuine conversations."
                    />
                    <FeatureItem
                        icon={Filter}
                        title="Interest Filters"
                        description="Find someone who loves hiking, gaming, or food as much as you do."
                    />
                    <FeatureItem
                        icon={Zap}
                        title="Chat Instantly"
                        description="Don't wait for a match. Send a direct message to stand out."
                    />
                </div>
            </div>
        </section>
    );
};

export default Features;
