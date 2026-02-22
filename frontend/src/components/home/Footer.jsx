import { Truck, Github, Twitter, Linkedin, Mail, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerNavigation = {
        Platform: [
            { name: 'Stats', href: '#stats' },
            { name: 'Features', href: '#features' },
            { name: 'Pricing', href: '#pricing' },
            { name: 'Team', href: '#team' },
        ],
        Company: [
            { name: 'About Us', href: '#about' },
            { name: 'Testimonials', href: '#testimonials' },
            { name: 'Mission Control', href: '/login' },
        ],
        Resources: [
            { name: 'Privacy Policy', href: '#' },
            { name: 'Terms & Conditions', href: '#' },
            { name: 'Support', href: '#' },
        ],
    };

    const socialLinks = [
        { icon: Github, href: '#', label: 'GitHub' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
        { icon: Mail, href: '#', label: 'Email' },
    ];

    return (
        <footer style={{
            background: 'linear-gradient(180deg, #0a0f1e 0%, #060c18 100%)',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            padding: '100px 0 40px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Decoration */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
                <div style={{
                    position: 'absolute', bottom: '-10%', left: '50%',
                    transform: 'translateX(-50%)',
                    width: '800px', height: '400px',
                    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.04) 0%, transparent 70%)',
                    borderRadius: '50%', filter: 'blur(60px)',
                }} />
            </div>

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '64px',
                    marginBottom: '80px'
                }}>
                    {/* Brand Section */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none', marginBottom: '32px' }}>
                            <div style={{
                                width: '48px', height: '48px', borderRadius: '15px',
                                background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 8px 20px rgba(99,102,241,0.3)',
                            }}>
                                <Truck size={24} color="#fff" />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <span style={{ fontSize: '26px', fontWeight: 900, color: '#fff', letterSpacing: '-0.02em', lineHeight: 1 }}>
                                    FleetFlow
                                </span>
                                <div style={{
                                    height: '3px',
                                    width: '100%',
                                    background: 'linear-gradient(90deg, #3b82f6, #6366f1, transparent)',
                                    borderRadius: '10px',
                                    boxShadow: '0 0 10px rgba(59,130,246,0.3)'
                                }} />
                                <span style={{
                                    fontSize: '9px', fontWeight: 800, color: '#60a5fa',
                                    letterSpacing: '0.15em', textTransform: 'uppercase',
                                    marginTop: '2px', opacity: 0.8
                                }}>
                                    V3.0 INTELLIGENCE HUB
                                </span>
                            </div>
                        </Link>
                        <p style={{
                            color: '#94a3b8', fontSize: '16px', lineHeight: 1.7,
                            maxWidth: '400px', marginBottom: '32px'
                        }}>
                            The intelligence engine for modern logistics. We're on a mission to make
                            global fleet operations autonomous, sustainable, and hyper-efficient.
                        </p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            {socialLinks.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    style={{
                                        width: '44px', height: '44px', borderRadius: '12px',
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.06)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: '#64748b', transition: 'all 0.3s ease',
                                        textDecoration: 'none',
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.background = 'rgba(59,130,246,0.1)';
                                        e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)';
                                        e.currentTarget.style.color = '#3b82f6';
                                        e.currentTarget.style.transform = 'translateY(-3px)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                                        e.currentTarget.style.color = '#64748b';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }}
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Categories */}
                    {Object.entries(footerNavigation).map(([category, links]) => (
                        <div key={category}>
                            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '24px' }}>
                                {category}
                            </h4>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {links.map(link => (
                                    <li key={link.name}>
                                        {link.href.startsWith('/') ? (
                                            <Link
                                                to={link.href}
                                                style={{
                                                    color: '#64748b', fontSize: '15px', fontWeight: 500,
                                                    textDecoration: 'none', transition: 'color 0.2s ease',
                                                    display: 'flex', alignItems: 'center', gap: '6px'
                                                }}
                                                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
                                            >
                                                {link.name}
                                            </Link>
                                        ) : (
                                            <a
                                                href={link.href}
                                                style={{
                                                    color: '#64748b', fontSize: '15px', fontWeight: 500,
                                                    textDecoration: 'none', transition: 'color 0.2s ease',
                                                    display: 'flex', alignItems: 'center', gap: '6px'
                                                }}
                                                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                                                onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
                                            >
                                                {link.name}
                                            </a>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Newsletter Section */}
                    <div style={{ gridColumn: 'span 2' }}>
                        <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '24px' }}>
                            Stay Updated
                        </h4>
                        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px', lineHeight: 1.6 }}>
                            Subscribe to our newsletter for the latest in fleet tech and logistics innovation.
                        </p>
                        <form style={{ display: 'flex', gap: '10px' }} onSubmit={e => e.preventDefault()}>
                            <div style={{ position: 'relative', flex: 1 }}>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    style={{
                                        width: '100%', padding: '14px 18px', borderRadius: '14px',
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.08)',
                                        color: '#fff', fontSize: '14px', outline: 'none',
                                        transition: 'all 0.3s ease',
                                    }}
                                    onFocus={e => e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'}
                                    onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                                />
                            </div>
                            <button style={{
                                padding: '0 24px', borderRadius: '14px',
                                background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                                border: 'none', color: '#fff', fontWeight: 700, fontSize: '14px',
                                cursor: 'pointer', transition: 'all 0.3s ease',
                                display: 'flex', alignItems: 'center', gap: '8px'
                            }}
                                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(99,102,241,0.3)'; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
                            >
                                Join <ArrowRight size={16} />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    paddingTop: '40px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    display: 'flex', flexDirection: 'column', md: 'row',
                    justifyContent: 'space-between', alignItems: 'center',
                    gap: '24px'
                }} className="footer-bottom">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <p style={{ color: '#475569', fontSize: '14px', margin: 0 }}>
                            © {currentYear} FleetFlow Inc.
                        </p>
                        <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.1)', display: 'none', md: 'block' }} />
                        <a href="#" style={{ color: '#475569', fontSize: '13px', textDecoration: 'none' }}>Privacy</a>
                        <a href="#" style={{ color: '#475569', fontSize: '13px', textDecoration: 'none' }}>Terms</a>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                        <p style={{ color: '#475569', fontSize: '13px', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                            System Status: All Operational
                        </p>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .footer-bottom { flex-direction: column; text-align: center; }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
