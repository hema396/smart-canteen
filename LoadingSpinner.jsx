const LoadingSpinner = ({ message = 'Loading...' }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '4rem 2rem',
    gap: '1.5rem'
  }}>
    <div style={{
      width: '56px',
      height: '56px',
      borderRadius: '50%',
      border: '4px solid var(--clr-border)',
      borderTopColor: 'var(--clr-primary)',
      animation: 'spin 0.8s linear infinite'
    }} />
    <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.95rem' }}>{message}</p>
  </div>
);

export const FoodCardSkeleton = () => (
  <div style={{
    background: 'var(--clr-bg-card)',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    border: '1px solid var(--clr-border)',
  }}>
    <div className="skeleton" style={{ height: '160px' }} />
    <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div className="skeleton" style={{ height: '20px', width: '70%' }} />
      <div className="skeleton" style={{ height: '16px', width: '40%' }} />
      <div className="skeleton" style={{ height: '38px', borderRadius: 'var(--radius-sm)' }} />
    </div>
  </div>
);

export default LoadingSpinner;
