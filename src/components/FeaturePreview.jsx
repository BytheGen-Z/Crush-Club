import React from 'react';
import { Heart, X } from 'lucide-react';

const ProfileCard = ({ name, age, bio, interests, image, matchPercentage, rotation }) => (
    <div className="glass-card" style={{
        width: '320px',
        padding: '15px',
        transform: `rotate(${rotation}deg)`,
        boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
        position: 'absolute',
        background: 'white',
        top: '0'
    }}>
        <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '15px' }}>
            <img src={image} alt={name} style={{ width: '100%', height: '350px', objectFit: 'cover' }} />
            <div style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'rgba(0,0,0,0.6)',
                color: '#00FF94',
                padding: '5px 10px',
                borderRadius: '20px',
                fontWeight: 'bold',
                fontSize: '0.8rem',
                backdropFilter: 'blur(4px)'
            }}>
                {matchPercentage}% Match
            </div>
        </div>

        <div style={{ padding: '15px 5px 5px' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '5px' }}>{name}, {age}</h3>
            <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '15px' }}>{bio}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                {interests.map((tag, i) => (
                    <span key={i} style={{
                        fontSize: '0.75rem',
                        background: 'var(--color-highlight)',
                        color: 'var(--color-primary)',
                        padding: '4px 10px',
                        borderRadius: '12px'
                    }}>
                        {tag}
                    </span>
                ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
                <button style={{
                    width: '50px', height: '50px', borderRadius: '50%', border: '2px solid #ff4b4b',
                    color: '#ff4b4b', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', transition: '0.2s'
                }}><X /></button>
                <button style={{
                    width: '50px', height: '50px', borderRadius: '50%', border: 'none',
                    background: 'var(--btn-gradient)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', boxShadow: '0 4px 15px rgba(255, 79, 163, 0.4)'
                }}><Heart fill="white" /></button>
            </div>
        </div>
    </div>
);

const FeaturePreview = () => {
    return (
        <section style={{ padding: '100px 20px', overflow: 'hidden', minHeight: '800px' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Meet Your Matches</h2>
                    <p style={{ color: '#666', maxWidth: '500px', margin: '0 auto' }}>
                        Swipe through profiles that are curated just for you based on our advanced compatibility algorithm.
                    </p>
                </div>

                <div style={{ position: 'relative', width: '100%', maxWidth: '400px', height: '600px', display: 'flex', justifyContent: 'center' }}>
                    <div style={{ position: 'relative', width: '320px' }}>
                        <ProfileCard
                            name="Liam"
                            age={26}
                            bio="Musician & Coffee addict. Looking for my duet partner 🎸"
                            image="https://i.pravatar.cc/400?img=53"
                            interests={['Music', 'Coffee', 'Travel']}
                            matchPercentage={88}
                            rotation={-5}
                        />
                        <ProfileCard
                            name="Emma"
                            age={24}
                            bio="Adventure seeker. Let's go hiking this weekend! 🏔️"
                            image="https://i.pravatar.cc/400?img=32"
                            interests={['Hiking', 'Photography', 'Dogs']}
                            matchPercentage={95}
                            rotation={5}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturePreview;
