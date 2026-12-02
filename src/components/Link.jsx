export const href = (to) => `#${to}`;
export function Link({ to, className = '', children, ...rest }) {
  return <a href={href(to)} className={className} {...rest}>{children}</a>;
}
export const Arrow = ({ dir = 'right' }) => (
  <svg className="arrow" width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true" style={dir === 'left' ? { transform: 'scaleX(-1)' } : null}>
    <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);
export function Button({ to, variant = 'solid', children, arrow, className = '', ...rest }) {
  const cls = `btn btn-${variant} ${className}`;
  const inner = <><span>{children}</span>{arrow && <Arrow />}</>;
  return to ? <Link to={to} className={cls} {...rest}>{inner}</Link> : <button className={cls} {...rest}>{inner}</button>;
}
export const Eyebrow = ({ children, rule }) => <p className={`eyebrow ${rule ? 'eyebrow-rule' : ''}`}>{children}</p>;
