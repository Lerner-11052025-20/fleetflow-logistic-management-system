import { useState, useEffect, useRef } from 'react';
import {
    Truck, Users, BarChart3, Wrench, MapPin, Zap, Shield,
    Bell, Navigation, Fuel, Clock, ChevronRight, ArrowRight,
} from 'lucide-react';

/* ─── Feature data ─────────────────────────────────────────── */
const features = [
    {
        id: 'vehicles',
        icon: Truck,
        color: '#60a5fa',
        gradient: 'linear-gradient(135deg, #1e3a5f, #1a2744)',
        tag: 'Core',
        title: 'Vehicle Registry',
        subtitle: 'Complete fleet at a glance',
        description:
            'Track your entire fleet with detailed specs, maintenance history, and real-time availability. Every vehicle — from trucks to vans — managed in one intelligent hub.',
        bullets: [
            'Live GPS location per vehicle',
            'Full service & repair history',
            'Fuel efficiency benchmarking',
            'Custom vehicle grouping & tags',
        ],
        stat: { value: '12K+', label: 'Vehicles Managed' },
    },
    {
        id: 'drivers',
        icon: Users,
        color: '#34d399',
        gradient: 'linear-gradient(135deg, #0f3028, #112b22)',
        tag: 'HR & Ops',
        title: 'Driver Management',
        subtitle: 'The right driver, every trip',
        description:
            'Assign drivers to trips, monitor their schedules, and ensure safety compliance across all your operations with smart availability matching.',
        bullets: [
            'Availability & shift scheduling',
            'License & compliance tracking',
            'Performance scorecards',
            'Instant driver notifications',
        ],
        stat: { value: '4.8K+', label: 'Active Drivers' },
    },
    {
        id: 'analytics',
        icon: BarChart3,
        color: '#a78bfa',
        gradient: 'linear-gradient(135deg, #2d1d5e, #1e1540)',
        tag: 'Intelligence',
        title: 'Operational Analytics',
        subtitle: 'Data that drives decisions',
        description:
            'Gain deep insights into fleet performance, fuel consumption, and trip efficiency through AI-powered visual dashboards updated in real time.',
        bullets: [
            'Real-time KPI dashboards',
            'Fuel & cost trend reports',
            'Route efficiency heatmaps',
            'Custom exportable reports',
        ],
        stat: { value: '98%', label: 'On-Time Delivery' },
    },
    {
        id: 'maintenance',
        icon: Wrench,
        color: '#f59e0b',
        gradient: 'linear-gradient(135deg, #3d2800, #2d1e00)',
        tag: 'Reliability',
        title: 'Maintenance Tracking',
        subtitle: 'Prevent before you repair',
        description:
            'Automate maintenance schedules and reduce costly downtime. Predictive alerts notify you before breakdowns happen, keeping your fleet always road-ready.',
        bullets: [
            'Predictive failure alerts',
            'Automated service reminders',
            'Vendor & parts management',
            'Downtime cost analytics',
        ],
        stat: { value: '31%', label: 'Cost Reduction' },
    },
    {
        id: 'dispatch',
        icon: Navigation,
        color: '#f472b6',
        gradient: 'linear-gradient(135deg, #3d0f2a, #2b0a1d)',
        tag: 'Automation',
        title: 'Smart Dispatch',
        subtitle: 'Instant, intelligent routing',
        description:
            'AI-powered dispatch automatically assigns the best driver and optimizes routes in milliseconds — reducing manual work and improving delivery SLAs.',
        bullets: [
            'Auto driver-trip matching',
            'Multi-stop route optimizer',
            'Live traffic integration',
            'SLA breach predictions',
        ],
        stat: { value: '340ms', label: 'Avg Dispatch Time' },
    },
    {
        id: 'alerts',
        icon: Bell,
        color: '#38bdf8',
        gradient: 'linear-gradient(135deg, #0c2d45, #082032)',
        tag: 'Notifications',
        title: 'Smart Alerts',
        subtitle: 'Never miss a critical event',
        description:
            'Configurable alerts for speeding, geofence breaches, idle time, fuel anomalies, and more — delivered instantly to any device, any channel.',
        bullets: [
            'Geofence breach detection',
            'Speeding & idling alerts',
            'Fuel theft warnings',
            'Push / email / SMS delivery',
        ],
        stat: { value: '500K+', label: 'Alerts Processed' },
    },
];

/* ─── Mini feature pill ─────────────────────────────────────── */
const Pill = ({ icon: Icon, label, color }) => (
    <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        padding: '4px 10px', borderRadius: '100px',
        background: `${color}12`, border: `1px solid ${color}28`,
        fontSize: '11px', fontWeight: 600, color,
        letterSpacing: '0.04em',
    }}>
        <Icon size={10} />
        {label}
    </div>
);

/* ─── Main Feature card ─────────────────────────────────────── */
const FeatureCard = ({ feature, index, isActive, onClick }) => {
    const { icon: Icon, color, gradient, tag, title, subtitle, description, bullets, stat } = feature;

    return (
        <div
            onClick={() => onClick(index)}
            style={{
                borderRadius: '24px',
                border: `1px solid ${isActive ? color + '40' : 'rgba(255,255,255,0.06)'}`,
                background: isActive ? gradient : 'rgba(255,255,255,0.02)',
                padding: '28px 24px',
                cursor: 'pointer',
                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                position: 'relative', overflow: 'hidden',
                transform: isActive ? 'translateY(-4px)' : 'translateY(0)',
                boxShadow: isActive ? `0 24px 60px ${color}18, 0 0 0 1px ${color}20` : 'none',
                backdropFilter: 'blur(12px)',
                animation: `featFadeUp 0.5s ${index * 0.07}s ease both`,
                flex: '1 1 0', minWidth: 0,
            }}
        >
            {/* Active glow line at top */}
            {isActive && (
                <div style={{
                    position: 'absolute', top: 0, left: '10%', right: '10%', height: '2px',
                    background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                    borderRadius: '0 0 2px 2px',
                }} />
            )}

            {/* Corner radial */}
            <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '120px', height: '120px',
                background: `radial-gradient(circle at top right, ${color}${isActive ? '18' : '08'}, transparent 70%)`,
                pointerEvents: 'none',
                transition: 'opacity 0.35s ease',
            }} />

            {/* Tag */}
            <div style={{ marginBottom: '16px' }}>
                <Pill icon={Zap} label={tag} color={color} />
            </div>

            {/* Icon */}
            <div style={{
                width: '52px', height: '52px', borderRadius: '16px',
                background: isActive ? `${color}25` : `${color}12`,
                border: `1px solid ${color}${isActive ? '40' : '20'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '18px',
                transition: 'all 0.35s ease',
                boxShadow: isActive ? `0 8px 28px ${color}30` : 'none',
                transform: isActive ? 'scale(1.1) rotate(-4deg)' : 'scale(1) rotate(0)',
            }}>
                <Icon size={24} style={{ color }} />
            </div>

            {/* Text */}
            <h3 style={{
                fontSize: '17px', fontWeight: 800, color: '#f1f5f9',
                marginBottom: '4px', letterSpacing: '-0.02em', lineHeight: 1.2,
            }}>
                {title}
            </h3>
            <p style={{
                fontSize: '11px', color: isActive ? color : '#475569',
                fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em',
                marginBottom: '12px', transition: 'color 0.35s ease',
            }}>
                {subtitle}
            </p>
            <p style={{
                fontSize: '13px', color: '#64748b', lineHeight: 1.65, marginBottom: '16px',
                display: isActive ? 'block' : '-webkit-box',
                WebkitLineClamp: isActive ? 'none' : 3,
                WebkitBoxOrient: 'vertical',
                overflow: isActive ? 'visible' : 'hidden',
                transition: 'all 0.35s ease',
            }}>
                {description}
            </p>

            {/* Bullets — visible on active */}
            {isActive && (
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {bullets.map((b, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#94a3b8' }}>
                            <ChevronRight size={12} style={{ color, flexShrink: 0 }} />
                            {b}
                        </li>
                    ))}
                </ul>
            )}

            {/* Stat badge */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                paddingTop: '16px',
                borderTop: `1px solid ${isActive ? color + '20' : 'rgba(255,255,255,0.05)'}`,
                transition: 'border-color 0.35s ease',
            }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 900, color: isActive ? color : '#64748b', letterSpacing: '-0.03em', transition: 'color 0.35s ease' }}>
                    {stat.value}
                </span>
                <span style={{ fontSize: '10px', color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    {stat.label}
                </span>
            </div>
        </div>
    );
};

/* ─── Features Section ─────────────────────────────────────── */
const Features = () => {
    const [activeIndex, setActiveIndex] = useState(2); // Analytics highlighted by default
    const [visibleCards, setVisibleCards] = useState(new Set());
    const sectionRef = useRef(null);
    const autoTimer = useRef(null);

    // Auto-cycle through features every 3.5s
    useEffect(() => {
        const start = () => {
            autoTimer.current = setInterval(() => {
                setActiveIndex(prev => (prev + 1) % features.length);
            }, 3500);
        };
        start();
        return () => clearInterval(autoTimer.current);
    }, []);

    const handleCardClick = (index) => {
        setActiveIndex(index);
        // Reset auto-cycle timer on manual click
        clearInterval(autoTimer.current);
        autoTimer.current = setInterval(() => {
            setActiveIndex(prev => (prev + 1) % features.length);
        }, 3500);
    };

    // IntersectionObserver for section reveal
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) observer.disconnect(); },
            { threshold: 0.15 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="features"
            ref={sectionRef}
            style={{
                background: 'linear-gradient(180deg, #0a0f1e 0%, #070c1b 60%, #0a0f1e 100%)',
                padding: '100px 0 120px',
                position: 'relative', overflow: 'hidden',
            }}
        >
            {/* ── Background decoration ── */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                {/* Ambient blobs */}
                <div style={{
                    position: 'absolute', top: '8%', left: '-8%',
                    width: '600px', height: '600px',
                    background: 'radial-gradient(circle, rgba(96,165,250,0.05) 0%, transparent 65%)',
                    borderRadius: '50%', filter: 'blur(40px)',
                    animation: 'featBlob1 8s ease-in-out infinite alternate',
                    willChange: 'transform',
                }} />
                <div style={{
                    position: 'absolute', bottom: '5%', right: '-5%',
                    width: '500px', height: '500px',
                    background: 'radial-gradient(circle, rgba(167,139,250,0.06) 0%, transparent 65%)',
                    borderRadius: '50%', filter: 'blur(40px)',
                    animation: 'featBlob2 10s ease-in-out infinite alternate',
                    willChange: 'transform',
                }} />
                {/* Dot grid */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }} />
                {/* Top gradient fade */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: '120px',
                    background: 'linear-gradient(180deg, #0a0f1e, transparent)',
                }} />
            </div>

            <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

                {/* ── Header ── */}
                <div style={{ textAlign: 'center', marginBottom: '72px', animation: 'featFadeUp 0.6s ease both' }}>
                    {/* Badge */}
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '5px 16px', borderRadius: '100px',
                        background: 'rgba(96,165,250,0.08)',
                        border: '1px solid rgba(96,165,250,0.2)',
                        color: '#93c5fd', fontSize: '11px', fontWeight: 700,
                        letterSpacing: '0.12em', textTransform: 'uppercase',
                        marginBottom: '24px',
                    }}>
                        <Zap size={11} />
                        Platform Features
                    </div>

                    <h2 style={{
                        fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 900,
                        color: '#fff', letterSpacing: '-0.035em', lineHeight: 1.1,
                        marginBottom: '16px', maxWidth: '700px', margin: '0 auto 16px',
                    }}>
                        Everything you need to{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #60a5fa 0%, #818cf8 50%, #a78bfa 100%)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                            display: 'block',
                        }}>
                            scale your logistics
                        </span>
                    </h2>
                    <p style={{
                        color: '#64748b', fontSize: '15px', lineHeight: 1.7,
                        maxWidth: '540px', margin: '16px auto 0',
                    }}>
                        FleetFlow provides a comprehensive suite of tools designed to streamline
                        fleet operations for businesses of all sizes.
                    </p>
                </div>

                {/* ── Progress indicator dots ── */}
                <div style={{
                    display: 'flex', justifyContent: 'center', gap: '8px',
                    marginBottom: '40px',
                }}>
                    {features.map((f, i) => (
                        <button
                            key={i}
                            onClick={() => handleCardClick(i)}
                            style={{
                                width: i === activeIndex ? '28px' : '8px',
                                height: '8px',
                                borderRadius: '4px',
                                background: i === activeIndex ? features[i].color : 'rgba(255,255,255,0.12)',
                                border: 'none', cursor: 'pointer', padding: 0,
                                transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                                boxShadow: i === activeIndex ? `0 0 10px ${features[i].color}60` : 'none',
                            }}
                        />
                    ))}
                </div>

                {/* ── Feature Cards Row ── */}
                <div style={{
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'stretch',
                }} className="features-flex">
                    {features.map((feature, i) => (
                        <FeatureCard
                            key={feature.id}
                            feature={feature}
                            index={i}
                            isActive={i === activeIndex}
                            onClick={handleCardClick}
                        />
                    ))}
                </div>

                {/* ── CTA strip ── */}
                <div style={{
                    marginTop: '64px',
                    padding: '32px 40px',
                    borderRadius: '24px',
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    backdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    gap: '24px',
                    animation: 'featFadeUp 0.6s 0.4s ease both',
                }} className="feat-cta-strip">
                    <div>
                        <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#f1f5f9', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
                            Ready to modernize your fleet operations?
                        </h3>
                        <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                            Join 500+ companies already running smarter with FleetFlow.
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexShrink: 0 }}>
                        <button style={{
                            padding: '12px 24px', borderRadius: '12px',
                            background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                            border: 'none', color: '#fff',
                            fontSize: '14px', fontWeight: 700,
                            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                            boxShadow: '0 8px 24px rgba(99,102,241,0.35)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            letterSpacing: '-0.01em',
                        }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 14px 32px rgba(99,102,241,0.45)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 8px 24px rgba(99,102,241,0.35)';
                            }}
                        >
                            Start Free Trial
                            <ArrowRight size={15} />
                        </button>
                        <button style={{
                            padding: '12px 24px', borderRadius: '12px',
                            background: 'transparent',
                            border: '1px solid rgba(255,255,255,0.12)',
                            color: '#94a3b8', fontSize: '14px', fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                        }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                e.currentTarget.style.color = '#fff';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.color = '#94a3b8';
                            }}
                        >
                            View All Features
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Keyframes ── */}
            <style>{`
                @keyframes featFadeUp {
                    from { opacity: 0; transform: translateY(28px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes featBlob1 {
                    from { transform: translate(0, 0) scale(1); }
                    to   { transform: translate(60px, 40px) scale(1.12); }
                }
                @keyframes featBlob2 {
                    from { transform: translate(0, 0) scale(1); }
                    to   { transform: translate(-50px, -30px) scale(1.1); }
                }
                @media (max-width: 1100px) {
                    .features-flex { flex-wrap: wrap !important; }
                    .features-flex > * { flex: 1 1 calc(33% - 14px) !important; min-width: 240px !important; }
                }
                @media (max-width: 720px) {
                    .features-flex > * { flex: 1 1 calc(50% - 14px) !important; }
                }
                @media (max-width: 480px) {
                    .features-flex > * { flex: 1 1 100% !important; }
                    .feat-cta-strip { flex-direction: column !important; align-items: flex-start !important; }
                }
            `}</style>
        </section>
    );
};

export default Features;
