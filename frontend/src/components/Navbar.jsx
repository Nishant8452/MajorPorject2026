function Navbar() {
  return (
   <header className="relative flex items-center justify-between h-16 px-6 border-b border-violet-900/30 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 shadow-lg shadow-black/30">

  {/* Left */}
  <div>
    <h1 className="text-lg font-bold bg-gradient-to-r from-violet-400 via-sky-300 to-blue-400 bg-clip-text text-transparent tracking-tight">
      AI Learning Platform
    </h1>
    <p className="text-xs text-slate-500">
      Welcome, <span className="font-semibold text-violet-400">Student</span>
    </p>
  </div>

  {/* Right */}
  <div className="flex items-center gap-3">

    {/* Session badge */}
    <div className="hidden sm:flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-3.5 py-1.5 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/20 hover:shadow-md hover:shadow-violet-500/20 cursor-default group">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
      </span>
      <span className="text-xs font-medium text-slate-400 group-hover:text-violet-300 transition-colors duration-200">
        Session: <span className="text-violet-300 font-semibold">Intro to Algorithms</span>
      </span>
    </div>

    {/* Avatar */}
    <button
      type="button"
      className="group relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 via-purple-500 to-blue-600 text-xs font-bold text-white shadow-lg shadow-violet-500/40 ring-2 ring-violet-500/30 transition-all duration-200 hover:scale-110 hover:shadow-violet-500/60 hover:ring-violet-400/60 active:scale-95"
    >
      S
      <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-emerald-400 shadow-sm shadow-emerald-400/60" />
    </button>

  </div>

  {/* Bottom shimmer line */}
  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />

  {/* Top subtle glow */}
  <div className="absolute inset-0 bg-gradient-to-b from-violet-500/5 to-transparent pointer-events-none" />

</header>
  )
}

export default Navbar

