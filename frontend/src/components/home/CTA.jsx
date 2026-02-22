import { Link } from 'react-router-dom';
import { Truck, ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';

const CTA = () => {
    return (
        <section id="cta" style={{
            padding: '100px 0 140px',
            background: '#0a0f1e',
            position: 'relative', overflow: 'hidden'
        }}>
            {/* Background Effects */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                {/* Large Background Glow */}
                <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '1200px', height: '600px',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 60%)',
                    borderRadius: '50%', filter: 'blur(80px)',
                }} />
                {/* Floating Elements */}
                <div style={{
                    position: 'absolute', top: '20%', left: '15%',
                    animation: 'ctaFloat 6s ease-in-out infinite',
                    opacity: 0.3
                }}>
                    <Zap size={40} color="#60a5fa" strokeWidth={1} />
                </div>
                <div style={{
                    position: 'absolute', bottom: '25%', right: '15%',
                    animation: 'ctaFloat 8s ease-in-out infinite reverse',
                    opacity: 0.25
                }}>
                    <Shield size={44} color="#818cf8" strokeWidth={1} />
                </div>
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

                <div style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '40px', padding: '100px 40px',
                    textAlign: 'center', backdropFilter: 'blur(20px)',
                    position: 'relative', overflow: 'hidden',
                }}>
                    {/* Inner Decorative Circle */}
                    <div style={{
                        position: 'absolute', top: '-100px', right: '-100px',
                        width: '300px', height: '300px',
                        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 70%)',
                        borderRadius: '50%',
                    }} />

                    {/* Content */}
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '6px 16px', borderRadius: '100px',
                            background: 'rgba(59, 130, 246, 0.08)',
                            border: '1px solid rgba(59, 130, 246, 0.2)',
                            color: '#93c5fd', fontSize: '11px', fontWeight: 800,
                            letterSpacing: '0.12em', textTransform: 'uppercase',
                            marginBottom: '32px',
                        }}>
                            <Sparkles size={12} /> Ready to modernize?
                        </div>

                        <h2 style={{
                            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900,
                            color: '#fff', letterSpacing: '-0.04em', lineHeight: 1,
                            marginBottom: '32px',
                        }}>
                            Take command of your <br />
                            <span style={{
                                background: 'linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa)',
                                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                            }}>fleet's future today</span>
                        </h2>

                        <p style={{
                            color: '#94a3b8', fontSize: 'clamp(1rem, 1.5vw, 1.25rem)',
                            lineHeight: 1.6, marginBottom: '56px', fontWeight: 500,
                            maxWidth: '600px', margin: '0 auto 56px'
                        }}>
                            Join thousand of logistics professionals who use FleetFlow to optimize
                            routes, save fuel, and scale their businesses with AI intelligence.
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
                            <Link
                                to="/register"
                                style={{
                                    padding: '20px 48px', borderRadius: '18px',
                                    background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                                    color: '#fff', fontSize: '16px', fontWeight: 800,
                                    textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: '0 12px 32px rgba(99, 102, 241, 0.4)',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                                    e.currentTarget.style.boxShadow = '0 20px 48px rgba(99, 102, 241, 0.55)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(99, 102, 241, 0.4)';
                                }}
                            >
                                Get Started Free <ArrowRight size={20} />
                            </Link>

                            <Link
                                to="/login"
                                style={{
                                    padding: '20px 48px', borderRadius: '18px',
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    color: '#fff', fontSize: '16px', fontWeight: 700,
                                    textDecoration: 'none', transition: 'all 0.3s ease',
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                                }}
                            >
                                Schedule a Demo
                            </Link>
                        </div>
                    </div>

                    {/* Small Branding Badge */}
                    <div style={{
                        marginTop: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        gap: '12px', opacity: 0.5
                    }}>
                        <div style={{
                            width: '32px', height: '32px', borderRadius: '100px',
                            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Truck size={16} color="#fff" />
                        </div>
                        <span style={{ fontSize: '14px', fontWeight: 700, color: '#fff', letterSpacing: '0.05em' }}>
                            FLEETFLOW INTELLIGENCE
                        </span>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes ctaFloat {
                    0%, 100% { transform: translateY(0) rotate(0); }
                    50% { transform: translateY(-30px) rotate(15deg); }
                }
            `}</style>
        </section>
    );
};

export default CTA;
