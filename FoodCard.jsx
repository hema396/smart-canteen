import { useContext, useState, useRef } from 'react';
import { CartContext } from '../context/CartContext';
import { getFoodEmoji, resolveFoodImage } from '../utils';
import { Plus, Minus, Star } from 'lucide-react';

const categoryColors = {
  Snacks: { bg: 'rgba(255,165,2,0.15)', color: '#e67e22', grad: 'linear-gradient(135deg,rgba(255,165,2,0.2),rgba(255,165,2,0.05))' },
  Drinks: { bg: 'rgba(116,185,255,0.15)', color: '#0984e3', grad: 'linear-gradient(135deg,rgba(116,185,255,0.2),rgba(116,185,255,0.05))' },
  Meals:  { bg: 'rgba(46,213,115,0.15)',  color: '#1abc76', grad: 'linear-gradient(135deg,rgba(46,213,115,0.2),rgba(46,213,115,0.05))' },
};

// Particle burst on add
function triggerParticleBurst(container) {
  const emojis = ['✨', '🌟', '💥', '⭐', '🎉'];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.textContent = emojis[i % emojis.length];
    const angle = (i / 8) * 2 * Math.PI;
    const dist = 45 + Math.random() * 35;
    const px = Math.cos(angle) * dist + 'px';
    const py = Math.sin(angle) * dist + 'px';
    Object.assign(el.style, {
      position: 'absolute',
      left: '50%', top: '50%',
      fontSize: '1.1rem',
      pointerEvents: 'none',
      zIndex: 99,
      '--px': px,
      '--py': py,
      animation: 'particleBurst 0.6s ease-out forwards',
      animationDelay: `${i * 0.04}s`,
    });
    container.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }
}

const FoodCard = ({ food }) => {
  const { cart, addToCart, updateQuantity } = useContext(CartContext);
  const cartItem = cart.find(i => i._id === food._id);
  const quantity = cartItem?.quantity || 0;
  const isAvailable = food.available !== false;
  const catColor = categoryColors[food.category] || categoryColors.Snacks;
  const emoji = getFoodEmoji(food.name, food.image);
  const imageUrl = resolveFoodImage(food.image);

  const [isHovered, setIsHovered] = useState(false);
  const [addAnim, setAddAnim] = useState(false);
  const [countAnim, setCountAnim] = useState(false);
  const burstRef = useRef(null);

  const handleAdd = () => {
    addToCart(food);
    setAddAnim(true);
    setTimeout(() => setAddAnim(false), 600);
    if (burstRef.current) triggerParticleBurst(burstRef.current);
  };

  const handleInc = () => {
    addToCart(food);
    setCountAnim(true);
    setTimeout(() => setCountAnim(false), 300);
  };

  return (
    <div
      className="glow-border"
      style={{
        background: 'var(--clr-bg-card)',
        borderRadius: 'var(--radius-md)',
        overflow: 'visible',
        border: '1px solid var(--clr-border)',
        boxShadow: isHovered && isAvailable ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease',
        transform: isHovered && isAvailable ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
        opacity: isAvailable ? 1 : 0.7,
        position: 'relative',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image / Emoji Area */}
      <div style={{
        height: '160px',
        position: 'relative',
        background: isAvailable ? catColor.grad : 'var(--clr-bg-light)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
      }}>
        {/* Animated background circles */}
        {isAvailable && (
          <>
            <div style={{
              position: 'absolute', width: '120px', height: '120px',
              background: `radial-gradient(circle, ${catColor.bg} 0%, transparent 70%)`,
              borderRadius: '50%',
              top: '-20px', right: '-20px',
              transition: 'transform 0.4s ease',
              transform: isHovered ? 'scale(1.5)' : 'scale(1)',
            }} />
            <div style={{
              position: 'absolute', width: '80px', height: '80px',
              background: `radial-gradient(circle, ${catColor.bg} 0%, transparent 70%)`,
              borderRadius: '50%',
              bottom: '-10px', left: '-10px',
              transition: 'transform 0.4s ease',
              transform: isHovered ? 'scale(1.4)' : 'scale(1)',
            }} />
          </>
        )}

        {imageUrl ? (
          <img
            src={imageUrl}
            alt={food.name}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transition: 'transform 0.4s ease',
              transform: isHovered ? 'scale(1.08)' : 'scale(1)',
            }}
            onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
        ) : null}

        <div style={{
          fontSize: isHovered ? '4.5rem' : '4rem',
          lineHeight: 1,
          display: imageUrl ? 'none' : 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%', height: '100%',
          filter: isAvailable ? 'none' : 'grayscale(80%)',
          transition: 'font-size 0.3s cubic-bezier(0.34,1.56,0.64,1)',
          position: isAvailable ? 'relative' : 'static',
          zIndex: 1,
        }}>
          {emoji}
        </div>

        {/* Out of Stock overlay */}
        {!isAvailable && (
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{
              background: '#ff4757', color: 'white',
              padding: '0.3rem 0.8rem',
              borderRadius: 'var(--radius-full)',
              fontWeight: 700, fontSize: '0.8rem',
              letterSpacing: '0.05em'
            }}>OUT OF STOCK</span>
          </div>
        )}

        {/* Category badge */}
        <span style={{
          position: 'absolute', top: '10px', left: '10px',
          background: catColor.bg,
          color: catColor.color,
          backdropFilter: 'blur(8px)',
          padding: '0.2rem 0.6rem',
          borderRadius: 'var(--radius-full)',
          fontSize: '0.72rem', fontWeight: 700,
          border: `1px solid ${catColor.color}30`,
          transition: 'transform 0.2s ease',
          transform: isHovered ? 'scale(1.05)' : 'scale(1)',
        }}>
          {food.category}
        </span>

        {/* Popular badge (items with high price = featured) */}
        {food.price >= 60 && isAvailable && (
          <span style={{
            position: 'absolute', top: '10px', right: '10px',
            background: 'linear-gradient(135deg, #ffd93d, #ff6b35)',
            color: 'white',
            padding: '0.2rem 0.55rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.7rem', fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: '0.2rem',
            animation: 'glowPulse 2s ease-in-out infinite',
            boxShadow: '0 2px 8px rgba(255,165,2,0.4)',
          }}>
            <Star size={10} fill="white" /> Popular
          </span>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div className="flex justify-between items-center">
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{food.name}</h3>
          <span style={{
            fontWeight: 800, fontSize: '1.05rem',
            color: 'var(--clr-primary)',
            transition: 'transform 0.2s ease',
            display: 'inline-block',
            transform: isHovered ? 'scale(1.1)' : 'scale(1)',
          }}>₹{food.price}</span>
        </div>

        {/* Add / Quantity control */}
        {isAvailable ? (
          quantity === 0 ? (
            <div ref={burstRef} style={{ position: 'relative' }}>
              <button
                className="btn btn-secondary btn-full btn-ripple"
                style={{
                  fontSize: '0.9rem', padding: '0.6rem',
                  animation: addAnim ? 'jellyBounce 0.6s ease forwards' : 'none',
                  transition: 'transform 0.2s ease',
                }}
                onClick={handleAdd}
              >
                <Plus size={16} /> Add to Cart
              </button>
            </div>
          ) : (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--clr-bg-light)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.3rem',
              border: '1px solid var(--clr-border)',
              animation: 'fadeInScale 0.25s ease',
            }}>
              <button
                className="btn btn-ghost btn-icon btn-sm"
                onClick={() => updateQuantity(food._id, -1)}
                style={{ padding: '0.4rem' }}
              >
                <Minus size={14} />
              </button>
              <span style={{
                fontWeight: 700, fontSize: '1rem', color: 'var(--clr-primary)',
                display: 'inline-block',
                animation: countAnim ? 'popIn 0.3s ease' : 'none',
              }}>{quantity}</span>
              <div ref={burstRef} style={{ position: 'relative' }}>
                <button
                  className="btn btn-secondary btn-icon btn-sm"
                  onClick={handleInc}
                  style={{ padding: '0.4rem' }}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          )
        ) : (
          <button className="btn btn-ghost btn-full" disabled style={{ fontSize: '0.9rem', padding: '0.6rem', cursor: 'not-allowed' }}>
            Unavailable
          </button>
        )}
      </div>
    </div>
  );
};

export default FoodCard;
