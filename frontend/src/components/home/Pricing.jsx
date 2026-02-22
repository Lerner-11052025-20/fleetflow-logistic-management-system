import { useState } from 'react';
import { Check, Zap, Shield, Crown, ArrowRight, Star } from 'lucide-react';

const Pricing = () => {
    const [isYearly, setIsYearly] = useState(false);

    const plans = [
        {
            name: 'Starter',
            description: 'Essential tools for small fleet owners.',
            monthlyPrice: 49,
            yearlyPrice: 39,
            icon: Zap,
            color: '#60a5fa',
            features: [
                'Up to 10 vehicles',
                'Real-time GPS tracking',
                'Basic maintenance logs',
                'Standard support',
                'Mobile app access'
            ],
            cta: 'Start Free Trial',
            popular: false
        },
        {
            name: 'Pro',
            description: 'Advanced features for growing logistics teams.',
            monthlyPrice: 149,
            yearlyPrice: 119,
            icon: Shield,
            color: '#818cf8',
            features: [
                'Up to 50 vehicles',
                'AI Route Optimization',
                'Predictive Maintenance',
                'Fuel Analytics Dashboard',
                'Priority 24/7 support',
                'Driver Performance Scoring'
            ],
            cta: 'Scale Now',
            popular: true
        },
        {
            name: 'Enterprise',
            description: 'Full-scale intelligence for global operations.',
            monthlyPrice: 499,
            yearlyPrice: 399,
            icon: Crown,
            color: '#a78bfa',
            features: [
                'Unlimited vehicles',
                'Custom API integration',
                'Multi-region fleet hub',
                'Dedicated account manager',
                'Advanced security compliance',
                'White-glove onboarding',
                'Custom ML models'
            ],
            cta: 'Contact Sales',
            popular: false
        }
    ];

    return (
        <section id="pricing" style={{
            background: 'linear-gradient(180deg, #0a0f1e 0%, #070c1b 50%, #0a0f1e 100%)',
            padding: '120px 0',
            position: 'relative', overflow: 'hidden'
        }}>
            {/* Background Decoration */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                <div style={{
                    position: 'absolute', top: '30%', left: '50%',
                    transform: 'translateX(-50%)',
                    width: '600px', height: '600px',
                    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(60px)',
                }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '64px' }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        padding: '5px 14px', borderRadius: '100px',
                        background: 'rgba(59, 130, 246, 0.08)',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                        color: '#93c5fd', fontSize: '11px', fontWeight: 700,
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                        marginBottom: '20px',
                    }}>
                        <Star size={11} /> Transparent Pricing
                    </div>
                    <h2 style={{
                        fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 900,
                        color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.1,
                        marginBottom: '24px',
                    }}>
                        Plans built for <br />
                        <span style={{
                            background: 'linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                        }}>every business scale</span>
                    </h2>

                    {/* Pricing Toggle */}
                    <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px',
                        marginTop: '32px'
                    }}>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: !isYearly ? '#fff' : '#64748b', transition: 'color 0.2s' }}>Monthly</span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            style={{
                                width: '56px', height: '28px', borderRadius: '100px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                position: 'relative', cursor: 'pointer', outline: 'none',
                                padding: 0
                            }}
                        >
                            <div style={{
                                position: 'absolute', top: '3px',
                                left: isYearly ? '31px' : '3px',
                                width: '20px', height: '20px', borderRadius: '50%',
                                background: '#3b82f6',
                                transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                boxShadow: '0 0 12px rgba(59, 130, 246, 0.5)'
                            }} />
                        </button>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: isYearly ? '#fff' : '#64748b', transition: 'color 0.2s' }}>
                            Yearly <span style={{ color: '#34d399', fontSize: '12px', fontWeight: 700, marginLeft: '4px' }}>-20%</span>
                        </span>
                    </div>
                </div>

                {/* Pricing Grid */}
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '24px', alignItems: 'stretch'
                }} className="pricing-grid">
                    {plans.map((plan, i) => (
                        <PricingCard key={plan.name} plan={plan} isYearly={isYearly} index={i} />
                    ))}
                </div>

                <p style={{
                    textAlign: 'center', marginTop: '48px', color: '#475569', fontSize: '14px'
                }}>
                    All plans include a 14-day free trial. No credit card required. <br />
                    Looking for a custom solution? <a href="#contact" style={{ color: '#3b82f6', fontWeight: 700, textDecoration: 'none' }}>Talk to us</a>.
                </p>
            </div>

            <style>{`
                @keyframes pricingFadeUp {
                    from { opacity: 0; transform: translateY(24px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @media (max-width: 768px) {
                    .pricing-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </section>
    );
};

const PricingCard = ({ plan, isYearly, index }) => {
    const [hovered, setHovered] = useState(false);
    const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: hovered ? `${plan.color}08` : 'rgba(255,255,255,0.02)',
                border: `1px solid ${hovered ? plan.color + '40' : (plan.popular ? 'rgba(59, 130, 246, 0.3)' : 'rgba(255,255,255,0.06)')}`,
                borderRadius: '28px', padding: '40px',
                position: 'relative', overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: hovered ? 'translateY(-12px)' : 'translateY(0)',
                boxShadow: hovered ? `0 24px 64px ${plan.color}18` : (plan.popular ? '0 8px 32px rgba(99, 102, 241, 0.1)' : 'none'),
                backdropFilter: 'blur(16px)',
                display: 'flex', flexDirection: 'column',
                animation: `pricingFadeUp 0.6s ${index * 0.1}s ease both`
            }}
        >
            {/* Popular Badge */}
            {plan.popular && (
                <div style={{
                    position: 'absolute', top: '16px', right: '16px',
                    padding: '6px 14px', borderRadius: '100px',
                    background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                    color: '#fff', fontSize: '12px', fontWeight: 800,
                    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                    letterSpacing: '0.05em'
                }}>
                    MOST POPULAR
                </div>
            )}

            {/* Corner Glow */}
            <div style={{
                position: 'absolute', top: 0, right: 0,
                width: '140px', height: '140px',
                background: `radial-gradient(circle at top right, ${plan.color}15, transparent 70%)`,
                transition: 'opacity 0.3s ease',
                opacity: hovered ? 1 : 0.4
            }} />

            {/* Header */}
            <div style={{
                width: '56px', height: '56px', borderRadius: '16px',
                background: `${plan.color}15`, border: `1px solid ${plan.color}35`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '24px', color: plan.color,
                transform: hovered ? 'scale(1.1) rotate(-4deg)' : 'scale(1)',
                transition: 'transform 0.4s ease'
            }}>
                <plan.icon size={26} />
            </div>

            <h3 style={{ fontSize: '24px', fontWeight: 900, color: '#fff', marginBottom: '8px', letterSpacing: '-0.02em' }}>
                {plan.name}
            </h3>
            <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '32px', lineHeight: 1.6, flexGrow: 1 }}>
                {plan.description}
            </p>

            {/* Pricing */}
            <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span style={{ fontSize: '18px', fontWeight: 700, color: '#94a3b8' }}>$</span>
                    <span style={{ fontSize: '48px', fontWeight: 900, color: '#fff', letterSpacing: '-0.04em' }}>
                        {price}
                    </span>
                    <span style={{ fontSize: '16px', fontWeight: 600, color: '#475569' }}>
                        /mo
                    </span>
                </div>
                {isYearly && (
                    <p style={{ fontSize: '12px', color: '#34d399', fontWeight: 700, marginTop: '4px' }}>
                        Billed annually (${price * 12}/yr)
                    </p>
                )}
            </div>

            {/* Features */}
            <div style={{ marginBottom: '40px' }}>
                <p style={{ fontSize: '13px', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px' }}>
                    What's Included
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {plan.features.map(feat => (
                        <div key={feat} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <div style={{
                                width: '18px', height: '18px', borderRadius: '50%',
                                background: `${plan.color}15`, display: 'flex',
                                alignItems: 'center', justifyContent: 'center', marginTop: '2px'
                            }}>
                                <Check size={10} color={plan.color} strokeWidth={4} />
                            </div>
                            <span style={{ fontSize: '14px', color: '#94a3b8', fontWeight: 500 }}>{feat}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <button style={{
                width: '100%', padding: '16px', borderRadius: '16px',
                background: plan.popular ? 'linear-gradient(135deg, #3b82f6, #6366f1)' : 'rgba(255,255,255,0.05)',
                border: plan.popular ? 'none' : '1px solid rgba(255,255,255,0.1)',
                color: '#fff', fontSize: '15px', fontWeight: 800,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'all 0.3s ease',
                boxShadow: plan.popular ? '0 10px 24px rgba(99, 102, 241, 0.3)' : 'none'
            }}
                onMouseEnter={e => {
                    if (plan.popular) {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 16px 32px rgba(99, 102, 241, 0.45)';
                    } else {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                    }
                }}
                onMouseLeave={e => {
                    if (plan.popular) {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 10px 24px rgba(99, 102, 241, 0.3)';
                    } else {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                    }
                }}
            >
                {plan.cta} <ArrowRight size={16} />
            </button>
        </div>
    );
};

export default Pricing;
