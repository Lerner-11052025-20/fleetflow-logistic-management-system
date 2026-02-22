import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Truck, Menu, X, User as UserIcon, LogOut,
  LayoutDashboard, ChevronDown, Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLE_CONFIG, ROLE_DASHBOARD } from '../../utils/constants';

/* ─── animated underline nav link ───────────────────────────── */
const NavLink = ({ href, children, onClick, active }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        fontSize: '14px',
        fontWeight: 600,
        color: (active || hovered) ? '#fff' : '#94a3b8',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        textDecoration: 'none',
        padding: '8px 16px',
        borderRadius: '12px',
        zIndex: 2,
      }}
    >
      {children}
    </a>
  );
};

/* ─── Navbar ─────────────────────────────────────────────────── */
const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const dropdownRef = useRef(null);
  const navContainerRef = useRef(null);
  const [badgeStyle, setBadgeStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const roleConfig = ROLE_CONFIG.find(r => r.id === user?.role);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Stats', href: '#stats', id: 'stats' },
    { name: 'Features', href: '#features', id: 'features' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Pricing', href: '#pricing', id: 'pricing' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { name: 'Team', href: '#team', id: 'team' },
  ];

  /* ── active section observer ── */
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Trigger when section is in middle 20% of screen
      threshold: 0
    };

    const handleIntersect = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, options);

    navLinks.forEach(link => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [navLinks]);

  /* ── update badge position ── */
  useEffect(() => {
    const updateBadge = () => {
      if (!navContainerRef.current) return;
      const activeLink = navContainerRef.current.querySelector(`a[href="#${activeSection}"]`);
      if (activeLink) {
        const { offsetLeft, offsetWidth } = activeLink;
        setBadgeStyle({
          left: offsetLeft,
          width: offsetWidth,
          opacity: 1
        });
      } else {
        setBadgeStyle(prev => ({ ...prev, opacity: 0 }));
      }
    };

    updateBadge();
    window.addEventListener('resize', updateBadge);
    return () => window.removeEventListener('resize', updateBadge);
  }, [activeSection]);

  /* ── scroll listener (passive) ── */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min((y / maxScroll) * 100, 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── close dropdown on outside click ── */
  useEffect(() => {
    const onOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  /* ── lock body scroll when mobile menu open ── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleLogout = async () => {
    await logout();
    setProfileOpen(false);
    setMobileOpen(false);
    navigate('/');
  };


  /* ── shared styles ── */
  const navbarStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
    willChange: 'background, box-shadow',
    ...(scrolled ? {
      background: 'rgba(10,15,30,0.75)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      boxShadow: '0 4px 32px rgba(0,0,0,0.4)',
      padding: '10px 0',
    } : {
      background: 'transparent',
      borderBottom: '1px solid transparent',
      padding: '18px 0',
    }),
  };

  const logoContainerStyle = {
    width: '40px', height: '40px', borderRadius: '12px',
    background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 16px rgba(99,102,241,0.35)',
    flexShrink: 0,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  };

  return (
    <>
      <nav style={navbarStyle}>
        {/* ── Progress bar ── */}
        <div style={{
          position: 'absolute', top: 0, left: 0,
          height: '2px',
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #3b82f6, #818cf8, #a78bfa)',
          transition: 'width 0.1s linear',
          zIndex: 10,
        }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

            {/* ── Logo ── */}
            <Link
              to="/"
              style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }}
              onClick={() => setActiveSection('home')}
              onMouseEnter={e => {
                const box = e.currentTarget.querySelector('.logo-box');
                if (box) {
                  box.style.transform = 'rotate(-6deg) scale(1.1)';
                  box.style.boxShadow = '0 8px 28px rgba(99,102,241,0.5)';
                }
              }}
              onMouseLeave={e => {
                const box = e.currentTarget.querySelector('.logo-box');
                if (box) {
                  box.style.transform = 'rotate(0deg) scale(1)';
                  box.style.boxShadow = '0 4px 16px rgba(99,102,241,0.35)';
                }
              }}
            >
              <div className="logo-box" style={logoContainerStyle}>
                <Truck size={20} color="#fff" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', position: 'relative' }}>
                <span style={{
                  fontSize: '20px', fontWeight: 900, color: '#fff',
                  letterSpacing: '-0.02em', lineHeight: 1
                }}>
                  FleetFlow
                </span>
                {/* Signature Underline */}
                <div style={{
                  height: '2.5px',
                  width: '100%',
                  background: 'linear-gradient(90deg, #3b82f6, #6366f1, transparent)',
                  borderRadius: '100px',
                  marginTop: '4px',
                  boxShadow: '0 0 8px rgba(59,130,246,0.3)'
                }} />
                {/* Small V3 Badge */}
                <span style={{
                  fontSize: '8px', fontWeight: 800, color: '#60a5fa',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  marginTop: '2px', opacity: 0.8
                }}>
                  V3.0 INTELLIGENCE HUB
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <div
              ref={navContainerRef}
              style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '4px' }}
              className="navbar-desktop"
            >
              {/* Sliding Highlight Badge */}
              <div style={{
                position: 'absolute',
                top: 0, bottom: 0,
                left: `${badgeStyle.left}px`,
                width: `${badgeStyle.width}px`,
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.2)',
                borderRadius: '12px',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                opacity: badgeStyle.opacity,
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                zIndex: 1,
              }} />

              {navLinks.map(link => (
                <NavLink
                  key={link.name}
                  href={link.href}
                  active={activeSection === link.id}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* ── Desktop Right ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
              className="navbar-desktop">
              {user ? (
                /* ── Profile Dropdown ── */
                <div ref={dropdownRef} style={{ position: 'relative' }}>
                  <button
                    onClick={() => setProfileOpen(p => !p)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '6px 12px 6px 6px',
                      borderRadius: '14px',
                      background: profileOpen
                        ? 'rgba(59,130,246,0.12)'
                        : 'rgba(255,255,255,0.05)',
                      border: profileOpen
                        ? '1px solid rgba(59,130,246,0.3)'
                        : '1px solid rgba(255,255,255,0.09)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      if (!profileOpen) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.09)';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!profileOpen) {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)';
                      }
                    }}
                  >
                    {/* Avatar */}
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '10px',
                      background: `linear-gradient(135deg, ${roleConfig?.gradient
                        ? '#3b82f6, #6366f1'
                        : '#475569, #334155'})`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
                      flexShrink: 0,
                    }}>
                      <UserIcon size={14} color="#fff" />
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#f1f5f9' }}>
                      {user.fullName?.split(' ')[0]}
                    </span>
                    <ChevronDown size={13} color="#64748b" style={{
                      transition: 'transform 0.25s ease',
                      transform: profileOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }} />
                  </button>

                  {/* Dropdown Panel */}
                  {profileOpen && (
                    <div style={{
                      position: 'absolute', right: 0, top: 'calc(100% + 10px)',
                      width: '240px',
                      background: 'rgba(10,15,30,0.92)',
                      backdropFilter: 'blur(24px)',
                      WebkitBackdropFilter: 'blur(24px)',
                      border: '1px solid rgba(255,255,255,0.09)',
                      borderRadius: '18px',
                      boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
                      overflow: 'hidden', zIndex: 200,
                      animation: 'navDropIn 0.2s ease forwards',
                    }}>
                      {/* Header */}
                      <div style={{
                        padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.06)',
                        background: 'rgba(255,255,255,0.02)',
                      }}>
                        <p style={{ fontSize: '10px', fontWeight: 700, color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>
                          Signed in as
                        </p>
                        <p style={{ fontSize: '14px', fontWeight: 800, color: '#f1f5f9', margin: 0 }}>
                          {user.fullName}
                        </p>
                        <div style={{
                          display: 'inline-flex', alignItems: 'center', gap: '5px',
                          marginTop: '6px', padding: '2px 8px',
                          borderRadius: '100px',
                          background: 'rgba(59,130,246,0.12)',
                          border: '1px solid rgba(59,130,246,0.2)',
                        }}>
                          <Zap size={9} color="#60a5fa" />
                          <span style={{ fontSize: '10px', fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {roleConfig?.label || 'Member'}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div style={{ padding: '8px' }}>
                        <DropdownItem
                          icon={LayoutDashboard}
                          label="Go to Dashboard"
                          color="#60a5fa"
                          onClick={() => {
                            setProfileOpen(false);
                            navigate(ROLE_DASHBOARD[user.role] || '/dashboard');
                          }}
                        />
                        <DropdownItem
                          icon={LogOut}
                          label="Sign Out"
                          color="#f87171"
                          danger
                          onClick={handleLogout}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* ── Auth Buttons ── */
                <>
                  <Link
                    to="/login"
                    style={{
                      fontSize: '13px', fontWeight: 700, color: '#94a3b8',
                      textDecoration: 'none', padding: '8px 16px', borderRadius: '10px',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#f1f5f9'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'transparent'; }}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    style={{
                      fontSize: '13px', fontWeight: 700, color: '#fff',
                      textDecoration: 'none', padding: '9px 22px', borderRadius: '11px',
                      background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                      boxShadow: '0 4px 16px rgba(79,70,229,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-1px)';
                      e.currentTarget.style.boxShadow = '0 8px 28px rgba(79,70,229,0.55), inset 0 1px 0 rgba(255,255,255,0.15)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(79,70,229,0.35), inset 0 1px 0 rgba(255,255,255,0.15)';
                    }}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              onClick={() => setMobileOpen(p => !p)}
              className="navbar-mobile-btn"
              style={{
                display: 'none',
                width: '40px', height: '40px', borderRadius: '11px',
                background: mobileOpen ? 'rgba(59,130,246,0.12)' : 'rgba(255,255,255,0.06)',
                border: mobileOpen ? '1px solid rgba(59,130,246,0.25)' : '1px solid rgba(255,255,255,0.09)',
                alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', transition: 'all 0.2s ease',
                color: '#94a3b8',
              }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} color="#60a5fa" /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Drawer Backdrop ── */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 98,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            animation: 'navFadeIn 0.2s ease',
          }}
        />
      )}

      {/* ── Mobile Drawer ── */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: '280px', zIndex: 99,
        background: 'rgba(7,12,24,0.98)',
        backdropFilter: 'blur(32px)',
        WebkitBackdropFilter: 'blur(32px)',
        borderLeft: '1px solid rgba(255,255,255,0.07)',
        transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.32s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column',
        boxShadow: mobileOpen ? '-20px 0 60px rgba(0,0,0,0.5)' : 'none',
        overflowY: 'auto',
        willChange: 'transform',
      }}>
        {/* Drawer Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Truck size={15} color="#fff" />
            </div>
            <span style={{ fontSize: '16px', fontWeight: 800, color: '#fff' }}>FleetFlow</span>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              width: '32px', height: '32px', borderRadius: '9px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.09)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#64748b',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* User Info (if logged in) */}
        {user && (
          <div style={{
            margin: '16px',
            padding: '14px',
            borderRadius: '14px',
            background: 'rgba(59,130,246,0.07)',
            border: '1px solid rgba(59,130,246,0.15)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '11px',
                background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(79,70,229,0.35)',
              }}>
                <UserIcon size={16} color="#fff" />
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: 800, color: '#f1f5f9', margin: 0 }}>{user.fullName}</p>
                <p style={{ fontSize: '10px', fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>
                  {roleConfig?.label || 'Member'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Nav Links */}
        <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <p style={{ fontSize: '10px', fontWeight: 700, color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '8px 8px 4px' }}>
            Navigation
          </p>
          {navLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                padding: '14px 18px', borderRadius: '14px',
                color: activeSection === link.id ? '#fff' : '#94a3b8',
                background: activeSection === link.id ? 'rgba(59,130,246,0.1)' : 'transparent',
                fontSize: '16px', fontWeight: 700,
                textDecoration: 'none',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                animation: `navSlideIn 0.4s ${i * 0.05}s cubic-bezier(0.16, 1, 0.3, 1) both`,
              }}
            >
              <div style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: activeSection === link.id ? '#60a5fa' : 'rgba(255,255,255,0.2)',
                transition: 'all 0.3s ease'
              }} />
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Auth Actions */}
        <div style={{ marginTop: 'auto', padding: '16px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {user ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link
                to={ROLE_DASHBOARD[user.role] || '/dashboard'}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  padding: '13px', borderRadius: '13px',
                  background: 'rgba(59,130,246,0.12)',
                  border: '1px solid rgba(59,130,246,0.2)',
                  color: '#93c5fd', fontSize: '14px', fontWeight: 700,
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                <LayoutDashboard size={16} />
                Go to Dashboard
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  padding: '13px', borderRadius: '13px',
                  background: 'rgba(239,68,68,0.07)',
                  border: '1px solid rgba(239,68,68,0.18)',
                  color: '#f87171', fontSize: '14px', fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  width: '100%',
                }}
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'block', textAlign: 'center',
                  padding: '13px', borderRadius: '13px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  color: '#e2e8f0', fontSize: '14px', fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'block', textAlign: 'center',
                  padding: '13px', borderRadius: '13px',
                  background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                  color: '#fff', fontSize: '14px', fontWeight: 700,
                  textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(79,70,229,0.4)',
                }}
              >
                Get Started Free
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* ── Responsive + Keyframes ── */}
      <style>{`
                .navbar-desktop { display: flex !important; }
                .navbar-mobile-btn { display: none !important; }

                @media (max-width: 768px) {
                    .navbar-desktop { display: none !important; }
                    .navbar-mobile-btn { display: flex !important; }
                }

                @keyframes navDropIn {
                    from { opacity: 0; transform: translateY(-8px) scale(0.97); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes navFadeIn {
                    from { opacity: 0; }
                    to   { opacity: 1; }
                }
                @keyframes navSlideIn {
                    from { opacity: 0; transform: translateX(16px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
            `}</style>
    </>
  );
};

/* ─── Dropdown Item Helper ──────────────────────────────────── */
const DropdownItem = ({ icon: Icon, label, color, danger, onClick }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
        padding: '10px 12px', borderRadius: '11px', cursor: 'pointer',
        background: hovered
          ? (danger ? 'rgba(239,68,68,0.08)' : 'rgba(59,130,246,0.08)')
          : 'transparent',
        border: '1px solid',
        borderColor: hovered
          ? (danger ? 'rgba(239,68,68,0.18)' : 'rgba(59,130,246,0.18)')
          : 'transparent',
        color: hovered ? color : '#94a3b8',
        fontSize: '13px', fontWeight: 600,
        transition: 'all 0.18s ease',
        textAlign: 'left',
      }}
    >
      <Icon size={15} style={{ color: hovered ? color : '#64748b', flexShrink: 0, transition: 'color 0.18s ease' }} />
      {label}
    </button>
  );
};

export default Navbar;
