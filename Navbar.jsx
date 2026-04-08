import { useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ThemeContext } from '../context/ThemeContext';
import { Coffee, ShoppingCart, LogOut, Sun, Moon, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { totalItems } = useContext(CartContext);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [logoAnimating, setLogoAnimating] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };
  const isAdmin = user?.role === 'Admin';

  const handleLogoClick = () => {
    setLogoAnimating(true);
    setTimeout(() => setLogoAnimating(false), 700);
    navigate(isAdmin ? '/admin' : '/menu');
  };

  return (
    <nav
      className="glass sticky-top"
      style={{
        borderBottom: '1px solid var(--clr-border)',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.12)' : 'none',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      <div className="container flex justify-between items-center" style={{ padding: '0.75rem 1.5rem' }}>

        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={handleLogoClick}
          style={{ textDecoration: 'none' }}
        >
          <div style={{
            background: 'var(--grad-primary)',
            padding: '0.5rem 0.6rem',
            borderRadius: 'var(--radius-sm)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            boxShadow: '0 4px 12px rgba(255,71,87,0.35)',
            animation: logoAnimating ? 'logoSpin 0.6s ease-in-out' : 'none',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'rotate(-8deg) scale(1.1)'; e.currentTarget.style.boxShadow = '0 6px 18px rgba(255,71,87,0.5)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'rotate(0) scale(1)'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(255,71,87,0.35)'; }}
          >
            <Coffee size={22} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem', lineHeight: 1.1 }}>Smart Canteen</h3>
            <p style={{ margin: 0, fontSize: '0.7rem', color: 'var(--clr-text-muted)', lineHeight: 1 }}>Online Food Order</p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">

          {/* User Info chip */}
          {user && (
            <div className="hide-mobile" style={{
              padding: '0.4rem 0.8rem',
              background: 'var(--clr-bg-light)',
              borderRadius: 'var(--radius-full)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: 0,
              border: '1px solid var(--clr-border)',
            }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--clr-text-main)', lineHeight: 1.2 }}>
                {user.name?.split(' ')[0]}
              </span>
              {user.department && (
                <span style={{ fontSize: '0.72rem', color: 'var(--clr-text-muted)', lineHeight: 1.2 }}>
                  {user.department} · {user.collegeType}
                </span>
              )}
            </div>
          )}

          {/* Admin Dashboard link */}
          {isAdmin && (
            <button
              className="btn btn-ghost btn-icon"
              title="Admin Dashboard"
              onClick={() => navigate('/admin')}
              style={{
                color: location.pathname.startsWith('/admin') ? 'var(--clr-primary)' : 'var(--clr-text-muted)',
                background: location.pathname.startsWith('/admin') ? 'rgba(255,71,87,0.1)' : 'transparent',
                transition: 'all 0.2s ease',
              }}
            >
              <LayoutDashboard size={20} />
            </button>
          )}

          {/* Cart for students */}
          {!isAdmin && (
            <button
              className="btn btn-ghost btn-icon"
              title="Your Cart"
              onClick={() => navigate('/cart')}
              style={{ position: 'relative' }}
            >
              <ShoppingCart
                size={20}
                style={{
                  color: location.pathname === '/cart' ? 'var(--clr-secondary)' : 'var(--clr-text-main)',
                  transition: 'transform 0.2s ease',
                }}
              />
              {totalItems > 0 && (
                <span style={{
                  position: 'absolute', top: '-4px', right: '-4px',
                  background: 'var(--clr-primary)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '18px', height: '18px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.65rem', fontWeight: 700,
                  border: '2px solid var(--clr-bg-card)',
                  animation: 'popIn 0.3s ease',
                }}>
                  {totalItems}
                </span>
              )}
            </button>
          )}

          {/* Dark mode toggle */}
          <button
            className="btn btn-ghost btn-icon"
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            onClick={toggleTheme}
            style={{ transition: 'transform 0.3s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'rotate(20deg)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'rotate(0deg)'}
          >
            {isDark
              ? <Sun size={20} style={{ color: '#feca57' }} />
              : <Moon size={20} style={{ color: '#a29bfe' }} />
            }
          </button>

          {/* Logout */}
          <button
            className="btn btn-ghost btn-icon"
            title="Logout"
            onClick={handleLogout}
            style={{ transition: 'color 0.2s ease' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--clr-primary)'}
            onMouseLeave={e => e.currentTarget.style.color = ''}
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
