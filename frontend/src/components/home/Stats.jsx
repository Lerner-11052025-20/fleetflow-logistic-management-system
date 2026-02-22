import { useEffect, useRef, useState } from 'react';
import {
    Truck, Shield, Zap, Globe, BarChart3,
    Clock, Users, TrendingUp, Award, CheckCircle, Map, Fuel,
} from 'lucide-react';

/* ─── Animated Counter ─────────────────────────────────────── */
const Counter = ({ end, suffix = '', decimals = 0 }) => {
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
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const ease = 1 - Math.pow(1 - progress, 3);
                    const val = ease * end;
                    setCount(decimals > 0 ? parseFloat(val.toFixed(decimals)) : Math.floor(val));
                    if (progress < 1) requestAnimationFrame(animate);
                };
                requestAnimationFrame(animate);
            }
        }, { threshold: 0.4 });
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end, decimals]);

    return (
        <span ref={ref}>
            {decimals > 0 ? count.toFixed(decimals) : count.toLocaleString()}{suffix}
        </span>
    );
};

/* ─── Single Stat Card ─────────────────────────────────────── */
const StatCard = ({ icon: Icon, value, suffix, label, color, decimals = 0, delay = 0 }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: hovered ? `${color}0a` : 'rgba(255,255,255,0.025)',
                border: `1px solid ${hovered ? color + '33' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: '20px',
                padding: '28px 20px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
                transition: 'all 0.3s ease',
                cursor: 'default',
                position: 'relative', overflow: 'hidden',
                backdropFilter: 'blur(16px)',
                transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
                boxShadow: hovered ? `0 20px 48px ${color}20` : 'none',
                animation: `statFadeUp 0.55s ${delay}s ease both`,
            }}
        >
            {/* Corner glow */}
            <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '80px', height: '80px',
                background: `radial-gradient(circle at top right, ${color}15, transparent 70%)`,
                borderRadius: '0 20px 0 0',
                pointerEvents: 'none',
                opacity: hovered ? 1 : 0.5,
                transition: 'opacity 0.3s ease',
            }} />

            {/* Icon */}
            <div style={{
                width: '48px', height: '48px', borderRadius: '14px',
                background: `${color}18`,
                border: `1px solid ${color}35`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transform: hovered ? 'scale(1.1) rotate(-4deg)' : 'scale(1) rotate(0deg)',
                transition: 'transform 0.3s ease',
                boxShadow: hovered ? `0 8px 24px ${color}25` : 'none',
            }}>
                <Icon size={22} style={{ color }} />
            </div>

            {/* Value */}
            <div style={{
                fontSize: '2.25rem', fontWeight: 900, color: '#fff',
                letterSpacing: '-0.04em', lineHeight: 1,
            }}>
                <Counter end={value} suffix={suffix} decimals={decimals} />
            </div>

            {/* Label */}
            <p style={{
                fontSize: '11px', fontWeight: 700, color: '#64748b',
                textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0,
                transition: 'color 0.3s ease',
                ...(hovered && { color: `${color}cc` }),
            }}>
                {label}
            </p>
        </div>
    );
};

/* ─── Feature Row ──────────────────────────────────────────── */
const FeatureRow = ({ icon: Icon, title, description, color, index }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                display: 'flex', alignItems: 'flex-start', gap: '16px',
                padding: '20px', borderRadius: '16px',
                background: hovered ? 'rgba(255,255,255,0.04)' : 'transparent',
                border: `1px solid ${hovered ? 'rgba(255,255,255,0.1)' : 'transparent'}`,
                transition: 'all 0.25s ease',
                animation: `statFadeUp 0.5s ${index * 0.08}s ease both`,
            }}
        >
            <div style={{
                width: '42px', height: '42px', borderRadius: '12px',
                background: `${color}15`, border: `1px solid ${color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                transition: 'transform 0.25s ease',
                transform: hovered ? 'scale(1.1)' : 'scale(1)',
            }}>
                <Icon size={19} style={{ color }} />
            </div>
            <div>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#f1f5f9', margin: '0 0 4px' }}>{title}</p>
                <p style={{ fontSize: '13px', color: '#64748b', margin: 0, lineHeight: 1.55 }}>{description}</p>
            </div>
        </div>
    );
};

/* ─── Stats Section ────────────────────────────────────────── */
const Stats = () => {
    const primaryStats = [
        { icon: Truck, value: 12000, suffix: '+', decimals: 0, label: 'Vehicles Tracked', color: '#60a5fa' },
        { icon: Shield, value: 99.9, suffix: '%', decimals: 1, label: 'Uptime SLA', color: '#34d399' },
        { icon: Zap, value: 340, suffix: 'ms', decimals: 0, label: 'Avg Response', color: '#f59e0b' },
        { icon: Globe, value: 50, suffix: '+', decimals: 0, label: 'Countries', color: '#a78bfa' },
    ];

    const secondaryStats = [
        { icon: Users, value: 4800, suffix: '+', label: 'Active Drivers', color: '#f472b6' },
        { icon: TrendingUp, value: 98, suffix: '%', label: 'On-Time Deliveries', color: '#34d399' },
        { icon: Map, value: 2400, suffix: '+', label: 'Routes Optimized', color: '#60a5fa' },
        { icon: Fuel, value: 31, suffix: '%', label: 'Fuel Cost Saved', color: '#f59e0b' },
        { icon: BarChart3, value: 3200, suffix: '+', label: 'Trips Per Day', color: '#a78bfa' },
        { icon: Award, value: 99, suffix: '%', label: 'Client Satisfaction', color: '#fb923c' },
        { icon: Clock, value: 18, suffix: 'ms', label: 'Dispatch Speed', color: '#38bdf8' },
        { icon: CheckCircle, value: 500, suffix: 'K+', label: 'Issues Resolved', color: '#34d399' },
    ];

    const featureRows = [
        { icon: BarChart3, color: '#60a5fa', title: 'Real-Time Fleet Intelligence', description: 'Live dashboards with AI-driven insights — monitor every vehicle\'s status, fuel, and route in one place.' },
        { icon: Zap, color: '#f59e0b', title: 'Instant Dispatch Optimization', description: 'Smart algorithms assign the best driver and route automatically, cutting dispatch time by up to 80%.' },
        { icon: Shield, color: '#34d399', title: 'Enterprise-Grade Security', description: 'SOC 2 compliant infrastructure with end-to-end encryption, role-based access, and full audit trails.' },
        { icon: TrendingUp, color: '#a78bfa', title: 'Predictive Maintenance Alerts', description: 'ML models predict breakdowns before they happen, reducing downtime and unplanned repair costs.' },
    ];

    return (
        <section id="stats" style={{
            background: 'linear-gradient(180deg, #0a0f1e 0%, #060c18 50%, #0a0f1e 100%)',
            padding: '100px 0',
            position: 'relative', overflow: 'hidden',
        }}>
            {/* ── Background decoration ── */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                <div style={{
                    position: 'absolute', top: '20%', left: '5%',
                    width: '400px', height: '400px',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(30px)',
                }} />
                <div style={{
                    position: 'absolute', bottom: '10%', right: '5%',
                    width: '350px', height: '350px',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(30px)',
                }} />
                {/* Grid */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

                {/* ── Section Header ── */}
                <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '5px 14px', borderRadius: '100px',
                        background: 'rgba(59,130,246,0.08)',
                        border: '1px solid rgba(59,130,246,0.2)',
                        color: '#93c5fd', fontSize: '11px', fontWeight: 700,
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                        marginBottom: '20px',
                    }}>
                        <BarChart3 size={11} />
                        Platform Performance
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900,
                        color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15,
                        marginBottom: '14px',
                    }}>
                        Numbers That{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                        }}>
                            Speak for Themselves
                        </span>
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '15px', maxWidth: '520px', margin: '0 auto', lineHeight: 1.65 }}>
                        Trusted by logistics teams across 50+ countries — here's what powers their operations every single day.
                    </p>
                </div>

                {/* ── Primary 4-stat row ── */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '16px', marginBottom: '20px',
                }}
                    className="stats-grid-4"
                >
                    {primaryStats.map((s, i) => (
                        <StatCard key={i} {...s} delay={i * 0.08} />
                    ))}
                </div>

                {/* ── Divider ── */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '16px',
                    margin: '48px 0',
                }}>
                    <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />
                    <span style={{ fontSize: '11px', color: '#334155', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                        More Platform Metrics
                    </span>
                    <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />
                </div>

                {/* ── Secondary 8-stat grid ── */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '12px', marginBottom: '72px',
                }}
                    className="stats-grid-4"
                >
                    {secondaryStats.map((s, i) => (
                        <div
                            key={i}
                            style={{
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.06)',
                                borderRadius: '14px',
                                padding: '18px 16px',
                                display: 'flex', alignItems: 'center', gap: '14px',
                                transition: 'all 0.25s ease',
                                animation: `statFadeUp 0.5s ${0.3 + i * 0.06}s ease both`,
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = `${s.color}0a`;
                                e.currentTarget.style.borderColor = `${s.color}28`;
                                e.currentTarget.style.transform = 'translateY(-3px)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <div style={{
                                width: '38px', height: '38px', borderRadius: '10px', flexShrink: 0,
                                background: `${s.color}15`, border: `1px solid ${s.color}28`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <s.icon size={17} style={{ color: s.color }} />
                            </div>
                            <div>
                                <p style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '-0.03em', lineHeight: 1 }}>
                                    <Counter end={s.value} suffix={s.suffix} />
                                </p>
                                <p style={{ fontSize: '10px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.07em', margin: '3px 0 0' }}>
                                    {s.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Feature Rows ── */}
                <div style={{
                    display: 'grid', gridTemplateColumns: '1fr 1fr',
                    gap: '8px',
                }} className="stats-grid-2">
                    {featureRows.map((f, i) => (
                        <FeatureRow key={i} {...f} index={i} />
                    ))}
                </div>
            </div>

            {/* ── Keyframes ── */}
            <style>{`
                @keyframes statFadeUp {
                    from { opacity: 0; transform: translateY(24px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @media (max-width: 900px) {
                    .stats-grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
                }
                @media (max-width: 520px) {
                    .stats-grid-4 { grid-template-columns: 1fr !important; }
                    .stats-grid-2 { grid-template-columns: 1fr !important; }
                }
                @media (max-width: 768px) {
                    .stats-grid-2 { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </section>
    );
};

export default Stats;
