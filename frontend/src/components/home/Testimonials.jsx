import { useState, useEffect, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, Globe, Building2 } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: 'Sarah Chen',
        role: 'Director of Operations',
        company: 'GlobalLogix US',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=2071&auto=format&fit=crop',
        quote: "FleetFlow's AI dispatching has been a game-changer for our North American operations. We've seen a 30% reduction in fuel costs and our dispatch metrics are consistently under 400ms. It's the intelligence layer we've been missing.",
        rating: 5,
        impact: '30% Fuel Savings'
    },
    {
        id: 2,
        name: 'Marcus Weber',
        role: 'Fleet Manager',
        company: 'EuroTrans GmbH',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
        quote: "The predictive maintenance alerts have saved us thousands in unplanned downtime. Being able to address issues before they even happen on the road keeps our drivers safe and our schedule on track across Europe.",
        rating: 5,
        impact: '40% Less Downtime'
    },
    {
        id: 3,
        name: 'Elena Rodriguez',
        role: 'Supply Chain VP',
        company: 'LatAm Logistics',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
        quote: "Scaling across 12 countries was daunting until we implemented FleetFlow. The unified dashboard gives us perfect visibility, and the security compliance standards are exactly what an enterprise like ours requires.",
        rating: 5,
        impact: 'Global Visibility'
    }
];

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const autoPlayRef = useRef(null);

    useEffect(() => {
        const startAutoPlay = () => {
            autoPlayRef.current = setInterval(() => {
                setActiveIndex((prev) => (prev + 1) % testimonials.length);
            }, 6000);
        };
        startAutoPlay();
        return () => clearInterval(autoPlayRef.current);
    }, []);

    const resetAutoPlay = () => {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);
    };

    const next = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
        resetAutoPlay();
    };

    const prev = () => {
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        resetAutoPlay();
    };

    return (
        <section id="testimonials" style={{
            background: 'linear-gradient(180deg, #0a0f1e 0%, #060c18 60%, #0a0f1e 100%)',
            padding: '120px 0',
            position: 'relative', overflow: 'hidden'
        }}>
            {/* Background Decoration */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                {/* Ambient Glows */}
                <div style={{
                    position: 'absolute', top: '10%', left: '-5%',
                    width: '500px', height: '500px',
                    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(50px)',
                }} />
                <div style={{
                    position: 'absolute', bottom: '10%', right: '-5%',
                    width: '400px', height: '400px',
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.04) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(50px)',
                }} />
                {/* Grid Overlay */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.01) 1px, transparent 1px)',
                    backgroundSize: '80px 80px',
                }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '5px 14px', borderRadius: '100px',
                        background: 'rgba(59, 130, 246, 0.08)',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        color: '#93c5fd', fontSize: '11px', fontWeight: 700,
                        letterSpacing: '0.12em', textTransform: 'uppercase',
                        marginBottom: '20px',
                    }}>
                        <CheckCircle2 size={11} /> Customer Success
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 900,
                        color: '#fff', letterSpacing: '-0.035em', lineHeight: 1.1,
                        marginBottom: '16px',
                    }}>
                        Trusted by the world's <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                        }}>most ambitious fleets</span>
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '16px', maxWidth: '540px', margin: '0 auto', lineHeight: 1.6 }}>
                        Join 500+ logistics leaders who have modernized their operations with FleetFlow.
                    </p>
                </div>

                {/* Testimonial Active Slider */}
                <div style={{
                    position: 'relative', maxWidth: '1000px', margin: '0 auto',
                    marginBottom: '64px'
                }}>
                    <div style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '32px', padding: '64px 48px',
                        backdropFilter: 'blur(24px)',
                        position: 'relative', overflow: 'hidden',
                        transition: 'all 0.5s ease',
                        animation: 'testiFadeUp 0.8s ease'
                    }}>
                        {/* Quote Mark Decoration */}
                        <div style={{
                            position: 'absolute', top: '32px', left: '32px',
                            color: 'rgba(99, 102, 241, 0.1)', transform: 'rotate(-4deg)'
                        }}>
                            <Quote size={80} weight="fill" />
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                            {/* Image & Persona */}
                            <div style={{ flex: '0 0 280px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ position: 'relative' }}>
                                    <div style={{
                                        width: '280px', height: '320px', borderRadius: '24px',
                                        overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)'
                                    }}>
                                        <img
                                            src={testimonials[activeIndex].image}
                                            alt={testimonials[activeIndex].name}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                    {/* Impact Badge */}
                                    <div style={{
                                        position: 'absolute', bottom: '-12px', right: '-12px',
                                        background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                                        borderRadius: '14px', padding: '12px 20px',
                                        boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)',
                                        color: '#fff', fontSize: '13px', fontWeight: 800,
                                        display: 'flex', alignItems: 'center', gap: '8px'
                                    }}>
                                        <Building2 size={16} />
                                        {testimonials[activeIndex].impact}
                                    </div>
                                </div>

                                <div>
                                    <h4 style={{ fontSize: '20px', fontWeight: 800, color: '#fff', margin: 0 }}>
                                        {testimonials[activeIndex].name}
                                    </h4>
                                    <p style={{ fontSize: '14px', color: '#64748b', margin: '4px 0 0' }}>
                                        {testimonials[activeIndex].role}
                                    </p>
                                    <p style={{ fontSize: '13px', color: '#3b82f6', fontWeight: 700, margin: '2px 0 0' }}>
                                        {testimonials[activeIndex].company}
                                    </p>
                                </div>
                            </div>

                            {/* Quote Content */}
                            <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
                                <div style={{ display: 'flex', gap: '4px' }}>
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={18} fill={i < testimonials[activeIndex].rating ? "#f59e0b" : "none"} color="#f59e0b" />
                                    ))}
                                </div>
                                <p style={{
                                    fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', fontWeight: 500,
                                    color: '#f1f5f9', lineHeight: 1.6, fontStyle: 'italic',
                                    margin: 0
                                }}>
                                    "{testimonials[activeIndex].quote}"
                                </p>
                                <div style={{ display: 'flex', gap: '16px' }}>
                                    <button
                                        onClick={prev}
                                        style={{
                                            width: '48px', height: '48px', borderRadius: '14px',
                                            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                                            color: '#fff', cursor: 'pointer', transition: 'all 0.2s ease',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <button
                                        onClick={next}
                                        style={{
                                            width: '48px', height: '48px', borderRadius: '14px',
                                            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                                            color: '#fff', cursor: 'pointer', transition: 'all 0.2s ease',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trusted Logos (Mini version for clean UI) */}
                <div style={{
                    display: 'flex', flexWrap: 'wrap', gap: '32px 64px',
                    justifyContent: 'center', alignItems: 'center',
                    opacity: 0.4
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '18px', fontWeight: 800 }}>
                        <Globe size={24} /> WORLD LOGISTICS
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '18px', fontWeight: 800 }}>
                        <Building2 size={24} /> ENTERPRISE SCALE
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '18px', fontWeight: 800 }}>
                        <Star size={24} /> PREFERRED PARTNER
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes testiFadeUp {
                    from { opacity: 0; transform: translateY(32px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
