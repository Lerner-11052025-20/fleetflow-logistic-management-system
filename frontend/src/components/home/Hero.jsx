import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap, BarChart3, Truck, MapPin, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';


/* ─── Particle Canvas ─────────────────────────────────────── */
const ParticleCanvas = () => {
    const canvasRef = useRef(null);
    const frameRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        let W = canvas.width = window.innerWidth;
        let H = canvas.height = window.innerHeight;

        const PARTICLE_COUNT = Math.min(60, Math.floor(W / 20));
        const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            r: Math.random() * 1.5 + 0.5,
            alpha: Math.random() * 0.4 + 0.1,
        }));

        const draw = () => {
            ctx.clearRect(0, 0, W, H);

            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(96,165,250,${0.08 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw particles
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(96,165,250,${p.alpha})`;
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > W) p.vx *= -1;
                if (p.y < 0 || p.y > H) p.vy *= -1;
            });

            frameRef.current = requestAnimationFrame(draw);
        };

        draw();

        const onResize = () => {
            W = canvas.width = window.innerWidth;
            H = canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', onResize);

        return () => {
            cancelAnimationFrame(frameRef.current);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 1,
                willChange: 'transform',
            }}
        />
    );
};



/* ─── Hero ────────────────────────────────────────────────── */
const Hero = () => {
    const heroRef = useRef(null);

    const features = [
        { icon: MapPin, text: 'Real-Time GPS Tracking' },
        { icon: BarChart3, text: 'AI-Powered Analytics' },
        { icon: CheckCircle, text: 'Automated Maintenance Alerts' },
        { icon: Zap, text: 'Instant Dispatch Optimization' },
    ];

    return (
        <section
            id="home"
            ref={heroRef}
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                paddingTop: '80px',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #060b18 0%, #0a0f1e 40%, #0d1529 100%)',
            }}
        >
            {/* ── Particle Layer ── */}
            <ParticleCanvas />

            {/* ── Background Mesh Blobs ── */}
            <div style={{
                position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none'
            }}>
                <div style={{
                    position: 'absolute', top: '10%', left: '-10%',
                    width: '600px', height: '600px',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                    transform: 'will-change: transform',
                    animation: 'heroBlob1 8s ease-in-out infinite alternate',
                }} />
                <div style={{
                    position: 'absolute', bottom: '5%', right: '-5%',
                    width: '500px', height: '500px',
                    background: 'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)',
                    borderRadius: '50%',
                    filter: 'blur(40px)',
                    animation: 'heroBlob2 10s ease-in-out infinite alternate',
                }} />
                <div style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: 'translate(-50%,-50%)',
                    width: '800px', height: '800px',
                    background: 'radial-gradient(circle, rgba(96,165,250,0.04) 0%, transparent 60%)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                }} />
            </div>

            {/* ── Grid Lines ── */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
                backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
            }} />

            {/* ── Main Content ── */}
            <div style={{
                maxWidth: '1280px', margin: '0 auto',
                padding: '0 24px', position: 'relative', zIndex: 10,
                width: '100%',
            }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>

                    {/* Badge */}
                    <div
                        className="hero-badge"
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            padding: '6px 16px', borderRadius: '100px',
                            background: 'rgba(59,130,246,0.1)',
                            border: '1px solid rgba(59,130,246,0.25)',
                            color: '#93c5fd', fontSize: '12px', fontWeight: 600,
                            letterSpacing: '0.05em', textTransform: 'uppercase',
                            marginBottom: '32px',
                            animation: 'heroFadeDown 0.6s ease forwards',
                            backdropFilter: 'blur(12px)',
                        }}
                    >
                        <Zap size={12} style={{ color: '#60a5fa' }} />
                        Next-Gen Fleet Intelligence Platform
                        <span style={{
                            display: 'inline-block', width: '6px', height: '6px',
                            borderRadius: '50%', background: '#34d399',
                            animation: 'heroPulse 2s ease infinite',
                        }} />
                    </div>

                    {/* Headline */}
                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 6vw, 5rem)',
                        fontWeight: 900,
                        lineHeight: 1.08,
                        color: '#fff',
                        marginBottom: '24px',
                        letterSpacing: '-0.03em',
                        animation: 'heroFadeUp 0.7s 0.15s ease both',
                        maxWidth: '900px',
                    }}>
                        Manage Your Fleet with{' '}
                        <span style={{
                            background: 'linear-gradient(135deg, #60a5fa 0%, #818cf8 50%, #a78bfa 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            display: 'inline-block',
                            filter: 'drop-shadow(0 0 32px rgba(96,165,250,0.4))',
                        }}>
                            Precision & Speed
                        </span>
                    </h1>

                    {/* Sub */}
                    <p style={{
                        maxWidth: '620px', color: '#94a3b8',
                        fontSize: 'clamp(1rem, 2vw, 1.15rem)',
                        lineHeight: 1.7, marginBottom: '40px',
                        animation: 'heroFadeUp 0.7s 0.25s ease both',
                    }}>
                        The all-in-one logistics intelligence platform. Track trips, manage vehicles,
                        and supercharge operations with real-time analytics and AI-powered dispatching.
                    </p>

                    {/* Feature Chips */}
                    <div style={{
                        display: 'flex', flexWrap: 'wrap', gap: '10px',
                        justifyContent: 'center', marginBottom: '44px',
                        animation: 'heroFadeUp 0.7s 0.35s ease both',
                    }}>
                        {features.map(({ icon: Icon, text }, i) => (
                            <div key={i} style={{
                                display: 'flex', alignItems: 'center', gap: '7px',
                                padding: '7px 14px', borderRadius: '100px',
                                background: 'rgba(255,255,255,0.04)',
                                border: '1px solid rgba(255,255,255,0.08)',
                                color: '#cbd5e1', fontSize: '13px', fontWeight: 500,
                                backdropFilter: 'blur(8px)',
                                transition: 'all 0.25s ease',
                                cursor: 'default',
                            }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = 'rgba(59,130,246,0.08)';
                                    e.currentTarget.style.borderColor = 'rgba(59,130,246,0.3)';
                                    e.currentTarget.style.color = '#93c5fd';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                                    e.currentTarget.style.color = '#cbd5e1';
                                }}
                            >
                                <Icon size={13} style={{ color: '#60a5fa' }} />
                                {text}
                            </div>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div style={{
                        display: 'flex', flexWrap: 'wrap', gap: '16px',
                        justifyContent: 'center', marginBottom: '72px',
                        animation: 'heroFadeUp 0.7s 0.4s ease both',
                    }}>
                        <Link
                            to="/register"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '10px',
                                padding: '15px 32px', borderRadius: '14px',
                                background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                                color: '#fff', fontWeight: 700, fontSize: '15px',
                                textDecoration: 'none',
                                boxShadow: '0 8px 32px rgba(79,70,229,0.4), inset 0 1px 0 rgba(255,255,255,0.15)',
                                transition: 'all 0.25s ease',
                                willChange: 'transform',
                                position: 'relative', overflow: 'hidden',
                            }}
                            className="hero-cta-primary"
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 16px 48px rgba(79,70,229,0.55), inset 0 1px 0 rgba(255,255,255,0.15)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 8px 32px rgba(79,70,229,0.4), inset 0 1px 0 rgba(255,255,255,0.15)';
                            }}
                        >
                            Get Started Free
                            <ArrowRight size={18} />
                        </Link>

                        <a
                            href="#features"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '10px',
                                padding: '15px 32px', borderRadius: '14px',
                                background: 'rgba(255,255,255,0.05)',
                                color: '#e2e8f0', fontWeight: 700, fontSize: '15px',
                                textDecoration: 'none',
                                border: '1px solid rgba(255,255,255,0.12)',
                                backdropFilter: 'blur(12px)',
                                transition: 'all 0.25s ease',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.09)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            Explore Features
                        </a>
                    </div>

                    {/* ── Close content wrapper ── */}
                </div>
            </div>

            {/* Scroll indicator — pinned to bottom center */}
            <div style={{
                position: 'absolute',
                bottom: '32px',
                left: 0, right: 0,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                color: '#475569', fontSize: '11px', fontWeight: 600, letterSpacing: '0.14em',
                textTransform: 'uppercase',
                animation: 'heroFadeUp 0.7s 0.9s ease both',
                zIndex: 10,
                textAlign: 'center',
            }}>
                <span style={{ color: '#64748b' }}>Scroll to explore</span>
                <div style={{
                    width: '22px', height: '38px', borderRadius: '11px',
                    border: '2px solid rgba(255,255,255,0.12)',
                    display: 'flex', justifyContent: 'center', paddingTop: '6px',
                    margin: '0 auto',
                }}>
                    <div style={{
                        width: '3px', height: '8px', borderRadius: '2px',
                        background: 'linear-gradient(180deg, #3b82f6, #6366f1)',
                        animation: 'heroScrollDot 1.6s ease infinite',
                    }} />
                </div>
            </div>

            {/* ── Keyframes ── */}
            <style>{`
                @keyframes heroFadeDown {
                    from { opacity: 0; transform: translateY(-12px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes heroFadeUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes heroPulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50%       { opacity: 0.5; transform: scale(1.3); }
                }
                @keyframes heroScrollDot {
                    0%   { opacity: 1; transform: translateY(0); }
                    80%  { opacity: 0; transform: translateY(12px); }
                    100% { opacity: 0; transform: translateY(12px); }
                }
                @keyframes heroBlob1 {
                    from { transform: translate(0, 0) scale(1); }
                    to   { transform: translate(40px, 30px) scale(1.1); }
                }
                @keyframes heroBlob2 {
                    from { transform: translate(0, 0) scale(1); }
                    to   { transform: translate(-30px, -40px) scale(1.08); }
                }
            `}</style>
        </section>
    );
};

export default Hero;
