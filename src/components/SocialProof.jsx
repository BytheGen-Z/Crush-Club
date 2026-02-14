import React from 'react';
import { Star } from 'lucide-react';

const TestimonialCard = ({ name, role, quote, avatar }) => (
    <div className="glass-card" style={{
        padding: '30px',
        minWidth: '300px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
    }}>
        <div style={{ display: 'flex', gap: '5px', color: '#FFD700' }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#FFD700" />)}
        </div>

        <p style={{ fontStyle: 'italic', fontSize: '1.05rem', lineHeight: '1.6', flex: 1 }}>
            "{quote}"
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: 'auto' }}>
            <img
                src={avatar}
                alt={name}
                style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div>
                <h5 style={{ fontWeight: '700', fontSize: '1rem', marginBottom: '2px' }}>{name}</h5>
                <span style={{ fontSize: '0.85rem', color: '#666' }}>{role}</span>
            </div>
        </div>
    </div>
);

const SocialProof = () => {
    return (
        <section style={{ padding: 'var(--section-padding)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Love via App? <br /> <span style={{ color: 'var(--color-primary)' }}>It's Possible.</span></h2>
                </div>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '30px',
                    justifyContent: 'center'
                }}>
                    <TestimonialCard
                        name="Sarah, 24"
                        role="Found her crush in 2 days"
                        quote="This app actually matched me with someone real. We went for coffee the same week!"
                        avatar="https://i.pravatar.cc/150?img=5"
                    />
                    <TestimonialCard
                        name="Marcus, 27"
                        role="Met his girlfriend here"
                        quote="Finally a dating site that isn't boring. The vibe check feature is a game changer."
                        avatar="https://i.pravatar.cc/150?img=11"
                    />
                    <TestimonialCard
                        name="Jessica, 22"
                        role="Active User"
                        quote="The profiles look so good and the chat is super smooth. 10/10 recommend."
                        avatar="https://i.pravatar.cc/150?img=9"
                    />
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
