import { useState } from 'react';
import { Linkedin, Twitter, Github, Users, ShieldCheck, Sparkles } from 'lucide-react';

const teamMembers = [
    {
        name: 'Alexander Sterling',
        role: 'Founder & CEO',
        bio: 'Former VP of Engineering at a Fortune 500 logistics giant. Visionary behind autonomous fleet intelligence.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
        social: { linkedin: '#', twitter: '#', github: '#' }
    },
    {
        name: 'Dr. Sarah Ishikawa',
        role: 'Chief AI Architect',
        bio: 'PhD in Machine Learning. Pioneer in predictive routing algorithms and real-time data processing.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop',
        social: { linkedin: '#', twitter: '#', github: '#' }
    },
    {
        name: 'James Donovan',
        role: 'Head of Operations',
        bio: 'Logistics veteran with 20+ years experience in global supply chain optimization and strategy.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop',
        social: { linkedin: '#', twitter: '#' }
    },
    {
        name: 'Maya Patel',
        role: 'Lead UX Designer',
        bio: 'Crafting intuitive interfaces that transform complex data into actionable mission control dashboards.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop',
        social: { github: '#', twitter: '#' }
    }
];

const Team = () => {
    return (
        <section id="team" style={{
            background: 'linear-gradient(180deg, #0a0f1e 0%, #080d1a 50%, #0a0f1e 100%)',
            padding: '120px 0',
            position: 'relative', overflow: 'hidden'
        }}>
            {/* Background Decor */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                <div style={{
                    position: 'absolute', top: '20%', right: '10%',
                    width: '600px', height: '600px',
                    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.03) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(80px)',
                }} />
                <div style={{
                    position: 'absolute', bottom: '10%', left: '5%',
                    width: '400px', height: '400px',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.025) 0%, transparent 60%)',
                    borderRadius: '50%', filter: 'blur(50px)',
                }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '6px 16px', borderRadius: '100px',
                        background: 'rgba(99, 102, 241, 0.08)',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        color: '#a5b4fc', fontSize: '11px', fontWeight: 800,
                        letterSpacing: '0.12em', textTransform: 'uppercase',
                        marginBottom: '20px',
                    }}>
                        <Users size={12} /> The Intelligence Behind the Flow
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 900,
                        color: '#fff', letterSpacing: '-0.035em', lineHeight: 1.1,
                        marginBottom: '24px',
                    }}>
                        Empowered by <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                        }}>the industry's best</span>
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '16px', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
                        Our multi-disciplinary team combines elite software engineering, deep logistics expertise,
                        and cutting-edge AI research to build the future of fleet management.
                    </p>
                </div>

                {/* Team Grid */}
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '32px',
                }}>
                    {teamMembers.map((member, i) => (
                        <TeamCard key={member.name} member={member} index={i} />
                    ))}
                </div>

                {/* Bottom Trust Row */}
                <div style={{
                    marginTop: '80px', paddingTop: '40px',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex', flexWrap: 'wrap', gap: '32px 64px',
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '14px', fontWeight: 600 }}>
                        <ShieldCheck size={18} className="text-blue-500" /> Top-Tier Security Verification
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#475569', fontSize: '14px', fontWeight: 600 }}>
                        <Sparkles size={18} className="text-indigo-400" /> Award Winning Innovation 2024
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes teamFadeUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    );
};

const TeamCard = ({ member, index }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                position: 'relative', height: '440px', borderRadius: '32px',
                overflow: 'hidden', cursor: 'pointer',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                animation: `teamFadeUp 0.7s ${index * 0.1}s ease both`,
                border: '1px solid rgba(255,255,255,0.06)',
            }}
        >
            {/* Image Layer */}
            <img
                src={member.image}
                alt={member.name}
                style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: hovered ? 'scale(1.1)' : 'scale(1)',
                    filter: hovered ? 'grayscale(0)' : 'grayscale(0.6) brightness(0.8)',
                }}
            />

            {/* Gradient Overlay */}
            <div style={{
                position: 'absolute', inset: 0,
                background: hovered
                    ? 'linear-gradient(to top, rgba(10,15,30,0.95) 0%, rgba(10,15,30,0.4) 40%, transparent 100%)'
                    : 'linear-gradient(to top, rgba(10,15,30,0.85) 0%, rgba(10,15,30,0.2) 30%, transparent 100%)',
                transition: 'all 0.4s ease'
            }} />

            {/* Content Layer */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '32px', display: 'flex', flexDirection: 'column', gap: '12px',
                transform: hovered ? 'translateY(0)' : 'translateY(60px)',
                transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            }}>
                <div>
                    <h3 style={{ fontSize: '22px', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '-0.02em' }}>
                        {member.name}
                    </h3>
                    <p style={{ fontSize: '14px', fontWeight: 700, color: '#60a5fa', margin: '4px 0 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {member.role}
                    </p>
                </div>

                <p style={{
                    fontSize: '14px', color: '#cbd5e1', lineHeight: 1.6,
                    margin: 0, opacity: hovered ? 1 : 0,
                    transition: 'opacity 0.4s ease 0.1s'
                }}>
                    {member.bio}
                </p>

                {/* Social Links */}
                <div style={{
                    display: 'flex', gap: '12px', marginTop: '8px',
                    opacity: hovered ? 1 : 0, transition: 'opacity 0.4s ease 0.2s'
                }}>
                    {member.social.linkedin && (
                        <a href={member.social.linkedin} style={{ color: '#fff', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#0077b5'}>
                            <Linkedin size={18} />
                        </a>
                    )}
                    {member.social.twitter && (
                        <a href={member.social.twitter} style={{ color: '#fff', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#1da1f2'}>
                            <Twitter size={18} />
                        </a>
                    )}
                    {member.social.github && (
                        <a href={member.social.github} style={{ color: '#fff', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#333'}>
                            <Github size={18} />
                        </a>
                    )}
                </div>
            </div>

            {/* Progress/Hover Indicator */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0,
                height: '4px', background: 'linear-gradient(90deg, #3b82f6, #6366f1)',
                width: hovered ? '100%' : '0%',
                transition: 'width 0.5s ease'
            }} />
        </div>
    );
};

export default Team;
