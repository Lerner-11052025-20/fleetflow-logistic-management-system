import { useState, useEffect, useRef } from 'react';
import {
    Target, Lightbulb, Globe, Leaf, Shield, TrendingUp,
    CheckCircle, ArrowRight, Zap, Users, Truck, BarChart3,
    Star, Award, Heart, ChevronRight,
} from 'lucide-react';

/* ─── Animated Counter ─────────────────────────────────────── */
const Counter = ({ end, suffix = '', decimals = 0, prefix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const started = useRef(false);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !started.current) {
                started.current = true;
                const duration = 2000;
                const startTime = performance.now();
                const animate = (now) => {
                    const p = Math.min((now - startTime) / duration, 1);
                    const ease = 1 - Math.pow(1 - p, 3);
                    const val = ease * end;
                    setCount(decimals > 0 ? parseFloat(val.toFixed(decimals)) : Math.floor(val));
                    if (p < 1) requestAnimationFrame(animate);
                };
                requestAnimationFrame(animate);
            }
        }, { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end, decimals]);
    return (
        <span ref={ref}>
            {prefix}{decimals > 0 ? count.toFixed(decimals) : count.toLocaleString()}{suffix}
        </span>
    );
};

/* ─── Data ──────────────────────────────────────────────────── */
const milestones = [
    { year: '2019', title: 'Founded', description: 'FleetFlow was born from a desire to eliminate spreadsheet chaos in fleet management.', color: '#60a5fa' },
    { year: '2020', title: '1,000 Vehicles', description: 'Reached our first major milestone — 1,000 vehicles monitored across 12 countries.', color: '#34d399' },
    { year: '2022', title: 'AI Dispatch', description: 'Launched our AI-powered dispatch engine, reducing avg. assignment time to under 340ms.', color: '#a78bfa' },
    { year: '2024', title: 'Global Scale', description: 'Now trusted by 500+ companies across 50+ countries, processing millions of trips monthly.', color: '#f59e0b' },
];

const values = [
    { icon: Target, color: '#60a5fa', title: 'Mission-Driven', description: 'Every feature we build serves one goal: making fleet operations smarter, safer, and more efficient.' },
    { icon: Lightbulb, color: '#f59e0b', title: 'Innovation First', description: 'We invest heavily in AI, ML, and predictive analytics to stay ahead of the industry curve.' },
    { icon: Shield, color: '#34d399', title: 'Trust & Security', description: 'SOC 2 certified, end-to-end encrypted, and built with enterprise-grade data protection from day one.' },
    { icon: Leaf, color: '#4ade80', title: 'Sustainability', description: 'Our route optimization and fuel analytics help fleets reduce their carbon footprint measurably.' },
    { icon: Heart, color: '#f472b6', title: 'Customer Obsessed', description: 'We measure our success by our customers\' outcomes — not quarterly targets.' },
    { icon: Globe, color: '#a78bfa', title: 'Global Reach', description: 'Built for scale, available in 20+ languages, serving logistics teams on every continent.' },
];

const impactStats = [
    { value: 500, suffix: '+', label: 'Companies Trust Us', icon: Award, color: '#60a5fa' },
    { value: 10, suffix: 'M+', label: 'Trips Logged', icon: Truck, color: '#34d399' },
    { value: 50, suffix: '+', label: 'Countries', icon: Globe, color: '#a78bfa' },
    { value: 99.9, suffix: '%', label: 'Platform Uptime', icon: TrendingUp, color: '#f59e0b', decimals: 1 },
    { value: 31, suffix: '%', label: 'Avg Fuel Cost Saved', icon: Leaf, color: '#4ade80' },
    { value: 4.9, suffix: '★', label: 'Customer Rating', icon: Star, color: '#f472b6', decimals: 1 },
];

/* ─── Value Card ────────────────────────────────────────────── */
const ValueCard = ({ icon: Icon, color, title, description, index }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: hovered ? `${color}08` : 'rgba(255,255,255,0.02)',
                border: `1px solid ${hovered ? color + '30' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: '20px', padding: '28px 24px',
                transition: 'all 0.3s ease',
                transform: hovered ? 'translateY(-5px)' : 'translateY(0)',
                boxShadow: hovered ? `0 20px 48px ${color}14` : 'none',
                backdropFilter: 'blur(12px)',
                position: 'relative', overflow: 'hidden',
                animation: `aboutFadeUp 0.5s ${index * 0.07}s ease both`,
            }}
        >
            <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '80px', height: '80px',
                background: `radial-gradient(circle at top right, ${color}12, transparent 70%)`,
                transition: 'opacity 0.3s ease',
                opacity: hovered ? 1 : 0.4,
            }} />
            <div style={{
                width: '48px', height: '48px', borderRadius: '14px',
                background: `${color}15`, border: `1px solid ${color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '18px',
                transform: hovered ? 'scale(1.1) rotate(-4deg)' : 'scale(1)',
                transition: 'transform 0.3s ease',
                boxShadow: hovered ? `0 8px 24px ${color}25` : 'none',
            }}>
                <Icon size={22} style={{ color }} />
            </div>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#f1f5f9', marginBottom: '8px', letterSpacing: '-0.01em' }}>
                {title}
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.65, margin: 0 }}>
                {description}
            </p>
        </div>
    );
};

/* ─── Timeline Item ─────────────────────────────────────────── */
const TimelineItem = ({ year, title, description, color, index, isLast }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: 0.3 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} style={{
            display: 'flex', gap: '20px', alignItems: 'flex-start',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : 'translateX(-24px)',
            transition: `opacity 0.5s ${index * 0.12}s ease, transform 0.5s ${index * 0.12}s ease`,
        }}>
            {/* Spine */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0, width: '40px' }}>
                <div style={{
                    width: '40px', height: '40px', borderRadius: '12px',
                    background: `${color}18`, border: `2px solid ${color}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '10px', fontWeight: 800, color,
                    letterSpacing: '0.04em', flexShrink: 0,
                    boxShadow: `0 0 20px ${color}30`,
                }}>
                    {year}
                </div>
                {!isLast && (
                    <div style={{
                        width: '2px', flex: 1, minHeight: '48px',
                        background: `linear-gradient(180deg, ${color}50, rgba(255,255,255,0.04))`,
                        marginTop: '8px', borderRadius: '1px',
                    }} />
                )}
            </div>
            {/* Content */}
            <div style={{ paddingBottom: isLast ? 0 : '32px', flex: 1 }}>
                <p style={{ fontSize: '13px', fontWeight: 800, color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                    {year}
                </p>
                <h4 style={{ fontSize: '17px', fontWeight: 800, color: '#f1f5f9', marginBottom: '6px', letterSpacing: '-0.02em' }}>
                    {title}
                </h4>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.65, margin: 0 }}>
                    {description}
                </p>
            </div>
        </div>
    );
};

/* ─── About Section ─────────────────────────────────────────── */
const About = () => {
    return (
        <section
            id="about"
            style={{
                background: 'linear-gradient(180deg, #0a0f1e 0%, #060c18 50%, #0a0f1e 100%)',
                padding: '110px 0 120px',
                position: 'relative', overflow: 'hidden',
            }}
        >
            {/* ── Background decoration ── */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                <div style={{
                    position: 'absolute', top: '10%', right: '-10%',
                    width: '700px', height: '700px',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 65%)',
                    borderRadius: '50%', filter: 'blur(50px)',
                    animation: 'aboutBlob1 12s ease-in-out infinite alternate',
                    willChange: 'transform',
                }} />
                <div style={{
                    position: 'absolute', bottom: '5%', left: '-8%',
                    width: '500px', height: '500px',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 65%)',
                    borderRadius: '50%', filter: 'blur(40px)',
                    animation: 'aboutBlob2 9s ease-in-out infinite alternate',
                    willChange: 'transform',
                }} />
                {/* Dot grid */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

                {/* ══ PART 1: Mission — split layout ══ */}
                <div style={{
                    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px',
                    alignItems: 'center', marginBottom: '120px',
                }} className="about-split">
                    {/* Left — text */}
                    <div style={{ animation: 'aboutFadeUp 0.6s ease both' }}>
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '5px 14px', borderRadius: '100px',
                            background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.2)',
                            color: '#93c5fd', fontSize: '11px', fontWeight: 700,
                            letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '24px',
                        }}>
                            <Target size={11} /> About FleetFlow
                        </div>

                        <h2 style={{
                            fontSize: 'clamp(2rem, 3.5vw, 3rem)', fontWeight: 900,
                            color: '#fff', letterSpacing: '-0.035em', lineHeight: 1.1, marginBottom: '20px',
                        }}>
                            Built for fleets that{' '}
                            <span style={{
                                background: 'linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa)',
                                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                            }}>
                                refuse to stand still
                            </span>
                        </h2>

                        <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.75, marginBottom: '20px' }}>
                            We started FleetFlow with a simple goal: eliminate the chaos of spreadsheets
                            and fragmented tools in fleet management. We believe operations teams deserve
                            software that's as fast and reliable as the fleets they run.
                        </p>
                        <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.75, marginBottom: '32px' }}>
                            By combining real-time data, AI-powered routing, and predictive maintenance,
                            we help businesses reduce costs, improve driver safety, and shrink their
                            carbon footprint — all from a single intelligent platform.
                        </p>

                        {/* Quick wins */}
                        {[
                            'AI-powered dispatch in under 340ms',
                            'SOC 2 certified, enterprise-grade security',
                            'Trusted across 50+ countries worldwide',
                        ].map((item, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                                <CheckCircle size={15} style={{ color: '#34d399', flexShrink: 0 }} />
                                <span style={{ fontSize: '14px', color: '#94a3b8', fontWeight: 500 }}>{item}</span>
                            </div>
                        ))}

                        <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                            <button style={{
                                padding: '12px 24px', borderRadius: '12px',
                                background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                                border: 'none', color: '#fff',
                                fontSize: '14px', fontWeight: 700,
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                                boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 14px 32px rgba(99,102,241,0.45)'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(99,102,241,0.35)'; }}
                            >
                                Our Story <ArrowRight size={15} />
                            </button>
                            <button style={{
                                padding: '12px 24px', borderRadius: '12px',
                                background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
                                color: '#94a3b8', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94a3b8'; }}
                            >
                                Meet the Team
                            </button>
                        </div>
                    </div>

                    {/* Right — Timeline */}
                    <div style={{
                        background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '28px', padding: '40px 36px',
                        backdropFilter: 'blur(16px)',
                        animation: 'aboutFadeUp 0.6s 0.15s ease both',
                    }}>
                        <p style={{
                            fontSize: '11px', fontWeight: 700, color: '#475569',
                            textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '28px',
                        }}>
                            Our Journey
                        </p>
                        {milestones.map((m, i) => (
                            <TimelineItem key={i} {...m} index={i} isLast={i === milestones.length - 1} />
                        ))}
                    </div>
                </div>

                {/* ══ PART 2: Impact Stats ══ */}
                <div style={{ textAlign: 'center', marginBottom: '64px', animation: 'aboutFadeUp 0.6s 0.1s ease both' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '5px 14px', borderRadius: '100px',
                        background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)',
                        color: '#6ee7b7', fontSize: '11px', fontWeight: 700,
                        letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px',
                    }}>
                        <TrendingUp size={11} /> Real-World Impact
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 900,
                        color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15,
                    }}>
                        Impact by the numbers
                    </h2>
                </div>

                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '14px',
                    marginBottom: '100px',
                }} className="about-stats-grid">
                    {impactStats.map(({ value, suffix, label, icon: Icon, color, decimals = 0 }, i) => (
                        <div
                            key={i}
                            style={{
                                background: 'rgba(255,255,255,0.025)',
                                border: '1px solid rgba(255,255,255,0.07)',
                                borderRadius: '20px', padding: '28px 16px',
                                textAlign: 'center', position: 'relative', overflow: 'hidden',
                                transition: 'all 0.3s ease',
                                animation: `aboutFadeUp 0.5s ${i * 0.08}s ease both`,
                                backdropFilter: 'blur(12px)',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.background = `${color}0a`;
                                e.currentTarget.style.borderColor = `${color}30`;
                                e.currentTarget.style.boxShadow = `0 20px 48px ${color}18`;
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.background = 'rgba(255,255,255,0.025)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div style={{
                                position: 'absolute', top: 0, right: 0,
                                width: '60px', height: '60px',
                                background: `radial-gradient(circle at top right, ${color}14, transparent 70%)`,
                            }} />
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '12px',
                                background: `${color}15`, border: `1px solid ${color}28`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 14px',
                            }}>
                                <Icon size={18} style={{ color }} />
                            </div>
                            <p style={{ fontSize: '1.75rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.04em', lineHeight: 1, margin: '0 0 6px' }}>
                                <Counter end={value} suffix={suffix} decimals={decimals} />
                            </p>
                            <p style={{ fontSize: '10px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>
                                {label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* ══ PART 3: Our Values ══ */}
                <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '5px 14px', borderRadius: '100px',
                        background: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.2)',
                        color: '#c4b5fd', fontSize: '11px', fontWeight: 700,
                        letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '16px',
                    }}>
                        <Heart size={11} /> What We Stand For
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 900,
                        color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15,
                    }}>
                        Our core{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #a78bfa, #c084fc)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                        }}>
                            values
                        </span>
                    </h2>
                </div>

                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px',
                    marginBottom: '80px',
                }} className="about-values-grid">
                    {values.map((v, i) => <ValueCard key={i} {...v} index={i} />)}
                </div>

                {/* ══ PART 4: CTA Banner ══ */}
                <div style={{
                    borderRadius: '28px', overflow: 'hidden',
                    background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(99,102,241,0.08), rgba(167,139,250,0.06))',
                    border: '1px solid rgba(99,102,241,0.2)',
                    padding: '56px 48px',
                    position: 'relative',
                    animation: 'aboutFadeUp 0.6s 0.3s ease both',
                }} className="about-cta">
                    {/* Glow behind */}
                    <div style={{
                        position: 'absolute', top: '-60px', right: '-60px',
                        width: '300px', height: '300px',
                        background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
                        pointerEvents: 'none',
                    }} />
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '32px' }} className="about-cta-inner">
                        <div style={{ maxWidth: '560px' }}>
                            <p style={{ fontSize: '11px', fontWeight: 700, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '12px' }}>
                                Join the movement
                            </p>
                            <h3 style={{
                                fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 900,
                                color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '12px',
                            }}>
                                Be part of the fleet intelligence revolution
                            </h3>
                            <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.65 }}>
                                From solo operators to enterprise fleets — FleetFlow scales with you.
                                Start your 14-day free trial, no credit card required.
                            </p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexShrink: 0 }}>
                            <button style={{
                                padding: '14px 32px', borderRadius: '14px',
                                background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                                border: 'none', color: '#fff', fontSize: '15px', fontWeight: 700,
                                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                                boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                whiteSpace: 'nowrap',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(99,102,241,0.5)'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(99,102,241,0.4)'; }}
                            >
                                Start Free Trial <ArrowRight size={16} />
                            </button>
                            <button style={{
                                padding: '12px 32px', borderRadius: '14px',
                                background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
                                color: '#94a3b8', fontSize: '14px', fontWeight: 600,
                                cursor: 'pointer', transition: 'all 0.2s ease', whiteSpace: 'nowrap',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#fff'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#94a3b8'; }}
                            >
                                Schedule Demo <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Keyframes ── */}
            <style>{`
                @keyframes aboutFadeUp {
                    from { opacity: 0; transform: translateY(28px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes aboutBlob1 {
                    from { transform: translate(0, 0) scale(1); }
                    to   { transform: translate(-60px, 40px) scale(1.12); }
                }
                @keyframes aboutBlob2 {
                    from { transform: translate(0, 0) scale(1); }
                    to   { transform: translate(50px, -40px) scale(1.1); }
                }
                @media (max-width: 1024px) {
                    .about-split { grid-template-columns: 1fr !important; gap: 48px !important; }
                    .about-stats-grid { grid-template-columns: repeat(3, 1fr) !important; }
                }
                @media (max-width: 768px) {
                    .about-values-grid { grid-template-columns: 1fr 1fr !important; }
                    .about-stats-grid  { grid-template-columns: repeat(2, 1fr) !important; }
                    .about-cta-inner   { flex-direction: column !important; }
                }
                @media (max-width: 480px) {
                    .about-values-grid { grid-template-columns: 1fr !important; }
                    .about-stats-grid  { grid-template-columns: 1fr 1fr !important; }
                    .about-cta { padding: 36px 24px !important; }
                }
            `}</style>
        </section>
    );
};

export default About;
