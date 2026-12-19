const Input = ({ className = '', ...props }) => (
  <input
    className={`flex h-10 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white outline-none placeholder:text-white/35 focus-visible:ring-2 focus-visible:ring-primary ${className}`}
    {...props}
  />
)

export default Input
