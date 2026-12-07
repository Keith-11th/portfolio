function TerminalWindow({ title, children, className = '' }) {
  return (
    <div className={`panel panel-hover rounded-lg overflow-hidden flex flex-col ${className}`}>
      <div className="flex items-center gap-2 px-4 py-2.5 bg-black/40 border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
        <span className="w-3 h-3 rounded-full bg-yellow-400/80"></span>
        <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
        <span className="ml-3 text-xs text-gray-400 truncate">{title}</span>
      </div>
      <div className="p-6 flex-1 flex flex-col">{children}</div>
    </div>
  )
}

export default TerminalWindow
