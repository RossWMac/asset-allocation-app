export function GlassCard({ children, className = '', hover = false, style, ...props }) {
  return (
    <div 
      className={`glass-panel ${hover ? 'glass-panel-hover' : ''} ${className}`}
      style={{ padding: '2rem', ...style }}
      {...props}
    >
      {children}
    </div>
  )
}
