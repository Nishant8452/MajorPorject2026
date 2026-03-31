import { useState } from 'react'

const navItems = [
  { id: 'pdf', label: 'PDF' },
  { id: 'progress', label: 'Progress' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'predict', label: 'Predict' },
  { id: 'game', label: 'Game' },
  { id: 'new-session', label: 'New Session' },
]

function Sidebar({ activeSection, onChangeSection }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
  className={`relative flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 transition-all duration-300 ease-in-out border-r border-slate-800/60 shadow-2xl shadow-black/40 ${
    collapsed ? 'w-20' : 'w-64'
  }`}
>
  {/* Top header */}
  <div className="flex items-center justify-between px-4 h-16 border-b border-slate-800/60 backdrop-blur-sm">
    <div className={`flex items-center gap-2.5 overflow-hidden transition-all duration-300 ${collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-900/50">
        <span className="text-[10px] font-bold text-white">AI</span>
      </div>
      <span className="text-sm font-semibold tracking-wide text-white whitespace-nowrap">
        AI Learn
      </span>
    </div>

    {collapsed && (
      <div className="flex h-7 w-7 mx-auto shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-900/50">
        <span className="text-[10px] font-bold text-white">AI</span>
      </div>
    )}

    <button
      type="button"
      onClick={() => setCollapsed((prev) => !prev)}
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-700/60 bg-slate-800/60 text-slate-400 transition-all duration-200 hover:border-slate-600 hover:bg-slate-700 hover:text-white active:scale-95 ${collapsed ? 'mx-auto' : ''}`}
    >
      <svg
        className={`h-3.5 w-3.5 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`}
        fill="none" stroke="currentColor" viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
      </svg>
    </button>
  </div>

  {/* Nav */}
  <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto scrollbar-none">
    {navItems.map((item) => {
      const isActive = activeSection === item.id
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onChangeSection(item.id)}
          className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
            isActive
              ? 'bg-gradient-to-r from-sky-500/20 to-blue-500/10 text-white shadow-sm shadow-sky-900/30'
              : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
          }`}
        >
          {/* Active left accent bar */}
          {isActive && (
            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-gradient-to-b from-sky-400 to-blue-500 shadow-sm shadow-sky-400/50" />
          )}

          {/* Icon badge */}
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-all duration-200 ${
              isActive
                ? 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-900/50 scale-105'
                : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700 group-hover:text-slate-200'
            }`}
          >
            {item.icon ?? item.label.charAt(0)}
          </span>

          {/* Label */}
          <span
            className={`overflow-hidden whitespace-nowrap transition-all duration-300 ${
              collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
            }`}
          >
            {item.label}
          </span>

          {/* Active dot when collapsed */}
          {isActive && collapsed && (
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shadow-sm shadow-sky-400" />
          )}

          {/* Tooltip on collapsed hover */}
          {collapsed && (
            <div className="pointer-events-none absolute left-full ml-3 z-50 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-100 opacity-0 shadow-xl transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 translate-x-[-4px]">
              {item.label}
            </div>
          )}
        </button>
      )
    })}
  </nav>

  {/* Footer */}
  <div className={`border-t border-slate-800/60 p-3 transition-all duration-300`}>
    <div className={`flex items-center gap-3 rounded-xl p-2 transition-all duration-200 hover:bg-slate-800/60 cursor-pointer`}>
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-xs font-bold text-white shadow-md shadow-purple-900/50">
        U
      </div>
      <div className={`overflow-hidden transition-all duration-300 ${collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
        <p className="text-xs font-semibold text-slate-200 whitespace-nowrap">User Name</p>
        <p className="text-[10px] text-slate-500 whitespace-nowrap">Free plan</p>
      </div>
    </div>
  </div>
</aside>
  )
}

export default Sidebar

