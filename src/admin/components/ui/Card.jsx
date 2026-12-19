export function Card({ className = '', ...props }) {
  return <section className={`rounded-xl border border-white/10 bg-[#101111] shadow-sm ${className}`} {...props} />
}

export function CardHeader({ className = '', ...props }) {
  return <div className={`space-y-1.5 p-5 ${className}`} {...props} />
}

export function CardTitle({ className = '', ...props }) {
  return <h2 className={`font-semibold tracking-tight text-white ${className}`} {...props} />
}

export function CardDescription({ className = '', ...props }) {
  return <p className={`text-sm text-white/55 ${className}`} {...props} />
}

export function CardContent({ className = '', ...props }) {
  return <div className={`p-5 pt-0 ${className}`} {...props} />
}
