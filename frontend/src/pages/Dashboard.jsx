import { useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  HiOutlineBookOpen,
  HiOutlineChartBar,
  HiOutlinePlayCircle,
  HiOutlineFire,
  HiOutlineSparkles,
} from 'react-icons/hi2'
import DashboardLayout from '../layout/DashboardLayout.jsx'
import Analytics from './Analytics.jsx'
import Predict from './Predict.jsx'

const modules = [
  {
    id: 1,
    title: 'Binary Search',
    notes:
      'Understand divide-and-conquer strategy, mid-point calculation, and time complexity O(log n).',
    bulletPoints: [
      'Search in a sorted array by repeatedly dividing the search interval in half.',
      'Compare the target with the middle element to decide which half to explore.',
      'Runs in O(log n) time, much faster than linear search for large inputs.',
    ],
    score: 82,
    watched: 65,
    remark:
      'Good grasp of binary search. Revisit edge cases for even/odd lengths and overflow-safe mid calculation.',
  },
  {
    id: 2,
    title: 'Dynamic Programming Basics',
    notes:
      'Identify overlapping subproblems, define states, and build bottom-up solutions from base cases.',
    bulletPoints: [
      'Break a problem into subproblems that share repeated structure.',
      'Define a DP state that captures the minimum information needed.',
      'Use memoization or tabulation to avoid recomputation.',
    ],
    score: 60,
    watched: 40,
    remark:
      'You have started DP but skipped some parts. Watch the examples on state definition and transition more carefully.',
  },
  {
    id: 3,
    title: 'Graph Traversal (BFS & DFS)',
    notes:
      'Traverse nodes level by level with BFS or depth-first with DFS, and know when each strategy is preferred.',
    bulletPoints: [
      'BFS explores neighbors level by level using a queue.',
      'DFS explores deeply along a path using a stack or recursion.',
      'Choose BFS for shortest path in unweighted graphs; DFS for exhaustive search.',
    ],
    score: 45,
    watched: 30,
    remark:
      'Early in this module. Focus on how BFS and DFS differ in traversal order and typical problem patterns.',
  },
]

const QUESTION_BANK = [
  {
    id: 1,
    question: 'Binary Search Complexity?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
  },
  {
    id: 2,
    question: 'Time complexity of Merge Sort?',
    options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n^2)'],
  },
  {
    id: 3,
    question: 'Best data structure for BFS traversal?',
    options: ['Stack', 'Queue', 'Priority Queue', 'Hash Map'],
  },
  {
    id: 4,
    question: 'Space complexity of recursive DFS on a tree with height h?',
    options: ['O(1)', 'O(log n)', 'O(h)', 'O(n^2)'],
  },
  {
    id: 5,
    question: 'Which technique avoids recomputing subproblems?',
    options: ['Greedy', 'Backtracking', 'Divide & Conquer', 'Dynamic Programming'],
  },
]

const MODULE_STATUS_BY_ID = {
  1: 'Completed',
  2: 'In Progress',
  3: 'Not Started',
}

const learningTrendData = [
  { week: 'Week 1', score: 45 },
  { week: 'Week 2', score: 52 },
  { week: 'Week 3', score: 60 },
  { week: 'Week 4', score: 66 },
  { week: 'Week 5', score: 72 },
]

function ProgressSection() {
  const getStatusVariant = (moduleId) => {
    const status = MODULE_STATUS_BY_ID[moduleId] || 'Not Started'

    if (status === 'Completed') {
      return {
        label: status,
        className: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
      }
    }

    if (status === 'In Progress') {
      return {
        label: status,
        className: 'bg-amber-50 text-amber-700 ring-amber-100',
      }
    }

    return {
      label: 'Not Started',
      className: 'bg-slate-100 text-slate-600 ring-slate-200',
    }
  }

  return (
   <div className="min-h-screen space-y-6 bg-slate-950 bg-[radial-gradient(ellipse_at_top,_#1e1b4b,_#020617_60%)] p-4 sm:p-6 relative overflow-hidden">

  {/* Ambient orbs */}
  <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
  <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
  <div className="pointer-events-none absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-emerald-600/8 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-blue-600/8 blur-3xl" />

  <div className="relative z-10 space-y-6">

    {/* Header */}
    <div className="space-y-2">
      <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 backdrop-blur-sm">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">Live Tracking</span>
      </div>
      <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight sm:text-3xl">
        Learning Progress
      </h2>
      <p className="text-sm text-slate-400">
        See how you're progressing across modules, quizzes, and study streaks.
      </p>
      <div className="h-px w-full bg-gradient-to-r from-violet-500/30 via-sky-500/20 to-transparent" />
    </div>

    {/* Summary stats */}
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {[
        { icon: HiOutlineBookOpen, label: "Modules Completed", value: "3 / 10", color: "from-sky-500 to-blue-600", glow: "hover:shadow-sky-500/10 hover:border-sky-500/30", bg: "from-sky-500/6" },
        { icon: HiOutlineChartBar, label: "Average Score", value: "62%", color: "from-emerald-500 to-teal-600", glow: "hover:shadow-emerald-500/10 hover:border-emerald-500/30", bg: "from-emerald-500/6" },
        { icon: HiOutlinePlayCircle, label: "Videos Watched", value: "4", color: "from-violet-500 to-indigo-600", glow: "hover:shadow-violet-500/10 hover:border-violet-500/30", bg: "from-violet-500/6" },
        { icon: HiOutlineFire, label: "Learning Streak", value: "5 days", color: "from-rose-500 to-pink-600", glow: "hover:shadow-rose-500/10 hover:border-rose-500/30", bg: "from-rose-500/6" },
      ].map(({ icon: Icon, label, value, color, glow, bg }) => (
        <div key={label} className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${glow}`}>
          <div className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${bg} via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${color} shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</p>
            <p className="text-xl font-bold text-white">{value}</p>
          </div>
        </div>
      ))}
    </section>

    {/* Overall course completion */}
    <section className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-5 backdrop-blur-md transition-all duration-300 hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-500/10">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-white">Overall Course Completion</p>
          <p className="mt-0.5 text-xs text-slate-400">You're making steady progress — keep it up!</p>
        </div>
        <div className="text-right">
          <span className="text-lg font-bold bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">35%</span>
          <p className="text-[10px] text-slate-500">completed</p>
        </div>
      </div>
      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/6">
        <div className="h-full w-[35%] rounded-full bg-gradient-to-r from-violet-500 via-sky-400 to-emerald-400 shadow-sm shadow-sky-500/40 transition-all duration-1000" />
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-slate-600">
        <span>0%</span>
        <span>100%</span>
      </div>
    </section>

    {/* Modules grid */}
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Modules</h3>
        <p className="text-xs text-slate-500">Personal scores across each module</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {modules.map((module) => {
          const status = getStatusVariant(module.id)
          return (
            <section
              key={module.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 px-5 py-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-xl hover:shadow-violet-500/10"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 rounded-full bg-violet-500/8 blur-2xl" />

              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    Module {module.id}
                  </p>
                  <h4 className="mt-1 text-sm font-bold text-white">{module.title}</h4>
                </div>
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${status.className}`}>
                  {status.label}
                </span>
              </div>

              <div className="relative mt-4 space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Test Score</span>
                    <span className="font-bold text-emerald-400">{module.score}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-white/6 overflow-hidden">
                    <div
                      className="h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700"
                      style={{ width: `${module.score}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Video Watched</span>
                    <span className="font-bold text-sky-400">{module.watched}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-white/6 overflow-hidden">
                    <div
                      className="h-1.5 rounded-full bg-gradient-to-r from-sky-500 to-blue-400 transition-all duration-700"
                      style={{ width: `${module.watched}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="relative mt-4 text-xs text-slate-400 leading-relaxed border-t border-white/6 pt-3">
                {module.remark}
              </p>
            </section>
          )
        })}
      </div>
    </section>

    {/* Learning trend chart */}
    <section className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-5 backdrop-blur-md transition-all duration-300 hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-500/10">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 mb-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sky-400" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">Weekly Trend</span>
          </div>
          <h3 className="text-base font-bold text-white">Learning Progress Over Time</h3>
          <p className="mt-0.5 text-xs text-slate-400">Quiz performance across the last few weeks.</p>
        </div>
      </div>

      <div className="mt-4 h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={learningTrendData} margin={{ left: -20, right: 10, top: 5 }}>
            <defs>
              <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
            <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} />
            <Tooltip
              formatter={(value) => [`${value}%`, 'Quiz Score']}
              contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: 12, color: '#e2e8f0' }}
            />
            <Line type="monotone" dataKey="score" stroke="#38bdf8" strokeWidth={2.5} dot={{ r: 4, fill: '#38bdf8', strokeWidth: 0 }} activeDot={{ r: 7, fill: '#38bdf8', stroke: '#0c1a2e', strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>

    {/* Insight card */}
    <section className="group relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-blue-500/6 to-transparent p-5 backdrop-blur-md shadow-lg shadow-violet-500/10 ring-1 ring-violet-500/10 transition-all duration-300 hover:border-violet-400/30 hover:shadow-violet-500/20">
      <div className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-violet-500/10 blur-2xl transition-all duration-300 group-hover:bg-violet-500/15" />
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />

      <div className="flex items-start gap-4">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-lg shadow-violet-500/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
          <HiOutlineSparkles className="h-5 w-5" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-white">Learning Insight</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Your performance in{' '}
            <span className="font-bold text-white">Binary Search</span> is strong. Focus more on{' '}
            <span className="font-bold bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">Graph Traversal</span>{' '}
            to improve your overall score.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {[
              { label: "Binary Search ✓", color: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300" },
              { label: "Graph Traversal ↑", color: "border-violet-500/20 bg-violet-500/10 text-violet-300" },
            ].map((tag) => (
              <span key={tag.label} className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${tag.color}`}>
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>

  </div>
</div>
  )
}

function PdfSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: 'Hi! I’ll help you understand each module. Ask anything about the current topic.',
    },
  ])
  const [input, setInput] = useState('')

  const currentModule = modules[currentIndex]

  const handleNextModule = () => {
    const nextIndex = (currentIndex + 1) % modules.length
    setCurrentIndex(nextIndex)
    console.log('Switched to next module:', modules[nextIndex].title)
  }

  const handleSend = (event) => {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    const nextMessages = [
      ...messages,
      { id: messages.length + 1, role: 'user', text: trimmed },
      {
        id: messages.length + 2,
        role: 'assistant',
        text: `Great question about "${currentModule.title}". In the full app, I would analyze your PDFs to answer in detail.`,
      },
    ]
    setMessages(nextMessages)
    console.log('Chat message sent:', trimmed)
    setInput('')
  }

  return (
<div className="min-h-screen space-y-6 bg-slate-950 bg-[radial-gradient(ellipse_at_top,_#1e1b4b,_#020617_60%)] p-4 sm:p-6 relative overflow-hidden">

  {/* Ambient orbs */}
  <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
  <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
  <div className="pointer-events-none absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-blue-600/8 blur-3xl" />

  <div className="relative z-10 space-y-6">

    {/* Page header */}
    <div className="space-y-2">
      <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 backdrop-blur-sm">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
          AI Generated
        </span>
      </div>
      <h2 className="text-2xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight sm:text-3xl">
        Generated Learning Modules
      </h2>
      <p className="max-w-2xl text-sm text-slate-400 leading-relaxed">
        These modules are generated from your uploaded PDFs. Move through modules,
        watch the video, check quick notes, chat with the assistant, and take a quick MCQ test.
      </p>
      <div className="h-px w-full bg-gradient-to-r from-violet-500/30 via-sky-500/20 to-transparent" />
    </div>

    {/* Main grid */}
    <div className="grid gap-5 lg:grid-cols-[minmax(0,2.2fr)_minmax(280px,1fr)] xl:grid-cols-[minmax(0,2.5fr)_minmax(320px,1fr)]">

      {/* Left: Video + notes + actions */}
      <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 backdrop-blur-md shadow-xl shadow-black/20 transition-all duration-300 hover:border-violet-500/30 hover:shadow-violet-500/10">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-violet-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Card header */}
        <div className="relative flex items-start justify-between gap-3 border-b border-white/6 px-5 py-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-0.5 mb-1.5">
              <span className="h-1 w-1 rounded-full bg-violet-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400">
                Module {currentIndex + 1} of {modules.length}
              </span>
            </div>
            <h3 className="text-sm font-bold text-white">{currentModule.title}</h3>
            <p className="mt-0.5 text-xs text-slate-500">Auto-generated micro-lesson</p>
          </div>
          <span className="shrink-0 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
            Live
          </span>
        </div>

        {/* Video */}
        <div className="relative aspect-video bg-slate-950 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 z-10 ring-1 ring-inset ring-white/5" />
          <iframe
            width="100%" height="100%"
            src="https://www.youtube.com/embed/7eh4d6sabA0?si=wI4nYZjl8HryGJFw"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full"
          />
        </div>

        {/* Notes + actions */}
        <div className="relative flex flex-1 flex-col gap-4 px-5 py-4">
          <div className="rounded-xl border border-white/6 bg-white/4 px-4 py-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="h-1 w-1 rounded-full bg-sky-400" />
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-sky-400">
                Quick Notes
              </h4>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{currentModule.notes}</p>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-[11px] text-slate-600">Generated from uploaded PDFs · v0.1</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => console.log('Start quiz')}
                className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:scale-[1.04] hover:shadow-violet-500/50 active:scale-[0.97]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover/btn:translate-x-full" />
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                MCQ Test
              </button>
              <button
                type="button"
                onClick={handleNextModule}
                className="group/btn inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold text-slate-300 backdrop-blur-sm transition-all duration-200 hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-300 active:scale-[0.97]"
              >
                Next module
                <svg className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Right: AI Chat */}
      <section className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 backdrop-blur-md shadow-xl shadow-black/20 transition-all duration-300 hover:border-sky-500/30 hover:shadow-sky-500/10">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-sky-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Chat header */}
        <header className="relative flex items-center gap-3 border-b border-white/6 px-4 py-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-md shadow-sky-500/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
            <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-white">AI Study Assistant</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <p className="text-[10px] text-emerald-400 font-medium">Online · Ready to help</p>
            </div>
          </div>
        </header>

        {/* Messages */}
        <div className="relative flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs scrollbar-none">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed transition-all duration-200 ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/20'
                  : 'border border-white/8 bg-white/6 text-slate-300 backdrop-blur-sm'
              }`}>
                {message.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="relative border-t border-white/6 px-3 py-3">
          <div className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/6 px-3 py-2 backdrop-blur-sm transition-all duration-200 focus-within:border-violet-500/40 focus-within:bg-violet-500/8">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about this module..."
              className="flex-1 bg-transparent text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none"
            />
            <button
              type="submit"
              className="group/send inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm shadow-violet-500/20 transition-all duration-200 hover:scale-105 hover:shadow-violet-500/40 active:scale-95"
            >
              Send
              <svg className="h-3 w-3 transition-transform duration-200 group-hover/send:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </div>
        </form>
      </section>
    </div>

    {/* Module summary */}
    <section className="group relative overflow-hidden rounded-2xl border border-white/8 bg-white/4 px-5 py-5 backdrop-blur-md shadow-xl shadow-black/20 transition-all duration-300 hover:border-violet-500/30 hover:shadow-violet-500/10 sm:px-6">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-violet-500/8 blur-2xl" />
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />

      <div className="relative flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between mb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-0.5 mb-1.5">
            <span className="h-1 w-1 rounded-full bg-violet-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-violet-400">Module Summary</span>
          </div>
          <h3 className="text-sm font-bold text-white">{currentModule.title}</h3>
        </div>
        <p className="text-[11px] text-slate-500">
          Updates when you click{' '}
          <span className="font-bold text-slate-400">Next module</span>
        </p>
      </div>

      <ul className="relative grid gap-2 sm:grid-cols-2">
        {currentModule.bulletPoints?.map((point, index) => (
          <li key={index} className="flex gap-3 rounded-xl border border-white/5 bg-white/3 px-3 py-2.5 transition-all duration-200 hover:border-violet-500/20 hover:bg-violet-500/6">
            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-600 shadow-sm shadow-violet-500/30">
              <span className="h-1 w-1 rounded-full bg-white" />
            </span>
            <span className="text-xs text-slate-300 leading-relaxed">{point}</span>
          </li>
        ))}
      </ul>
    </section>

  </div>
</div>
  )
}

function PlaceholderSection({ label }) {
  return (
   <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/8 bg-slate-950 bg-[radial-gradient(ellipse_at_center,_#1e1b4b,_#020617_70%)] px-6 py-14 text-center">

  {/* Ambient orbs */}
  <div className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
  <div className="pointer-events-none absolute top-1/2 left-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/8 blur-3xl" />

  {/* Top + bottom shimmer lines */}
  <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />
  <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/30 to-transparent" />

  {/* Floating particles */}
  <div className="pointer-events-none absolute top-8 left-12 h-1.5 w-1.5 rounded-full bg-violet-400/40 animate-bounce" style={{ animationDuration: '2.6s' }} />
  <div className="pointer-events-none absolute top-12 right-16 h-1 w-1 rounded-full bg-sky-400/40 animate-bounce" style={{ animationDelay: '0.7s', animationDuration: '3s' }} />
  <div className="pointer-events-none absolute bottom-10 left-20 h-1.5 w-1.5 rounded-full bg-emerald-400/30 animate-bounce" style={{ animationDelay: '1.3s', animationDuration: '2.8s' }} />
  <div className="pointer-events-none absolute bottom-8 right-12 h-1 w-1 rounded-full bg-amber-400/40 animate-bounce" style={{ animationDelay: '0.4s', animationDuration: '3.3s' }} />

  {/* Rotating ring */}
  <div className="relative mb-6 flex items-center justify-center">
    <div className="absolute h-20 w-20 rounded-full border border-dashed border-violet-500/20 animate-spin" style={{ animationDuration: '10s' }} />
    <div className="absolute h-28 w-28 rounded-full border border-dashed border-sky-500/10 animate-spin" style={{ animationDuration: '16s', animationDirection: 'reverse' }} />

    {/* Center icon */}
    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 shadow-xl shadow-violet-500/30 transition-all duration-300 hover:scale-110 hover:rotate-3">
      <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
      {/* Ping dot */}
      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
      </span>
    </div>
  </div>

  {/* Badge */}
  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 backdrop-blur-sm">
    <span className="relative flex h-1.5 w-1.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
    </span>
    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
      Coming Soon
    </span>
  </div>

  {/* Title */}
  <h3 className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight">
    {label} <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">Page</span>
  </h3>

  {/* Divider */}
  <div className="my-4 h-px w-24 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

  {/* Description */}
  <p className="max-w-xs text-xs text-slate-400 leading-relaxed">
    This area will soon show richer analytics and progress insights generated from your learning activity.
  </p>

  {/* Progress dots */}
  <div className="mt-6 flex items-center gap-2">
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className="h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 animate-pulse"
        style={{
          width: i === 0 ? '24px' : '6px',
          animationDelay: `${i * 0.3}s`,
          opacity: i === 0 ? 1 : i === 1 ? 0.6 : 0.3
        }}
      />
    ))}
  </div>

  {/* Feature pills */}
  <div className="mt-5 flex flex-wrap justify-center gap-2">
    {['Analytics', 'AI Insights', 'Progress Charts'].map((tag, i) => {
      const colors = [
        'border-violet-500/20 bg-violet-500/10 text-violet-400',
        'border-sky-500/20 bg-sky-500/10 text-sky-400',
        'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
      ]
      return (
        <span key={tag} className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${colors[i]}`}>
          {tag}
        </span>
      )
    })}
  </div>
</div>
  )
}

function GameSection({ onBackToDashboard }) {
  const [questionSet] = useState(() => {
    const shuffled = [...QUESTION_BANK].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, 3)
  })
  const [currentIndex, setCurrentIndex] = useState(0)

  const currentQuestion = questionSet[currentIndex]

  const handlePlayAgain = () => {
    setCurrentIndex((prev) => (prev + 1) % questionSet.length)
  }

  return (
   <div className="flex min-h-full items-center justify-center py-6 relative overflow-hidden bg-slate-950 bg-[radial-gradient(ellipse_at_top,_#1e1b4b,_#020617_60%)]">

  {/* Ambient orbs */}
  <div className="pointer-events-none absolute -top-32 -left-32 h-80 w-80 rounded-full bg-violet-600/10 blur-3xl" />
  <div className="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-amber-500/8 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/8 blur-3xl" />

  <div className="relative z-10 w-full max-w-xl">

    {/* Floating particles */}
    <div className="pointer-events-none absolute -top-4 left-8 h-2 w-2 rounded-full bg-violet-400/40 animate-bounce" style={{ animationDelay: '0s', animationDuration: '2.5s' }} />
    <div className="pointer-events-none absolute -top-2 right-16 h-1.5 w-1.5 rounded-full bg-amber-400/40 animate-bounce" style={{ animationDelay: '0.8s', animationDuration: '3s' }} />
    <div className="pointer-events-none absolute top-1/2 -left-4 h-2 w-2 rounded-full bg-sky-400/30 animate-bounce" style={{ animationDelay: '1.5s', animationDuration: '2.8s' }} />
    <div className="pointer-events-none absolute bottom-10 -right-3 h-1.5 w-1.5 rounded-full bg-emerald-400/40 animate-bounce" style={{ animationDelay: '0.4s', animationDuration: '3.2s' }} />

    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/40 backdrop-blur-xl ring-1 ring-white/5">

      {/* Top accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/6 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30 transition-all duration-300 hover:scale-110 hover:rotate-3">
            <span className="text-base">⚡</span>
            <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
            </span>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Concept Speed Challenge
            </p>
            <p className="text-[11px] text-slate-500">Answer quickly to keep your streak alive</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs text-slate-500">Score:</span>
          <span className="text-sm font-bold text-white">0</span>
          <div className="flex h-2 w-16 overflow-hidden rounded-full bg-white/8">
            <span className="h-2 w-1/3 bg-gradient-to-r from-emerald-500 to-emerald-400" />
            <span className="h-2 w-1/3 bg-gradient-to-r from-amber-400 to-yellow-400" />
            <span className="h-2 w-1/3 bg-gradient-to-r from-rose-500 to-pink-400" />
          </div>
        </div>
      </div>

      {/* Question + options */}
      <div className="px-6 py-7">

        {/* Question number badge */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
              Question in Progress
            </span>
          </div>
        </div>

        {/* Question text */}
        <div className="relative mb-6">
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/5 via-sky-500/5 to-violet-500/5" />
          <p className="relative rounded-2xl border border-white/6 bg-white/4 px-5 py-4 text-center text-base font-bold text-white leading-relaxed backdrop-blur-sm">
            {currentQuestion.question}
          </p>
        </div>

        {/* Options */}
        <div className="grid gap-3 sm:grid-cols-2">
          {currentQuestion.options.map((option, index) => {
            const letters = ['A', 'B', 'C', 'D']
            const colors = [
              'hover:border-violet-500/50 hover:bg-violet-500/10 hover:shadow-violet-500/20 hover:text-violet-200',
              'hover:border-sky-500/50 hover:bg-sky-500/10 hover:shadow-sky-500/20 hover:text-sky-200',
              'hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:shadow-emerald-500/20 hover:text-emerald-200',
              'hover:border-amber-500/50 hover:bg-amber-500/10 hover:shadow-amber-500/20 hover:text-amber-200',
            ]
            const badgeColors = [
              'bg-violet-500/20 text-violet-300 group-hover:bg-violet-500/30',
              'bg-sky-500/20 text-sky-300 group-hover:bg-sky-500/30',
              'bg-emerald-500/20 text-emerald-300 group-hover:bg-emerald-500/30',
              'bg-amber-500/20 text-amber-300 group-hover:bg-amber-500/30',
            ]
            return (
              <button
                key={index}
                type="button"
                className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/8 bg-white/4 px-4 py-3.5 text-sm font-medium text-slate-300 backdrop-blur-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] ${colors[index]}`}
              >
                {/* Shimmer on hover */}
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/6 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold transition-all duration-200 group-hover:scale-110 ${badgeColors[index]}`}>
                  {letters[index]}
                </span>
                <span className="relative">{option}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Result panel */}
      <div className="border-t border-white/6 bg-white/3 px-6 py-5">
        <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-white/4 px-5 py-5 backdrop-blur-sm">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-sky-500/5" />
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/30 to-transparent" />

          {/* Game complete badge */}
          <div className="flex justify-center mb-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1">
              <span className="text-sm">🏆</span>
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                Game Complete
              </span>
            </div>
          </div>

          {/* Score display */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <p className="text-sm text-slate-400">Final Score:</p>
            <p className="text-3xl font-black bg-gradient-to-r from-violet-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
              0
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="rounded-xl border border-white/6 bg-white/4 px-3 py-2.5 text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Accuracy</p>
              <p className="text-base font-bold text-white">0 / 0</p>
            </div>
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/8 px-3 py-2.5 text-center">
              <p className="text-[10px] font-bold uppercase tracking-widest text-amber-500 mb-1">🔥 Streak Bonus</p>
              <p className="text-base font-bold text-amber-400">+0</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handlePlayAgain}
              className="group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-violet-500/50 active:scale-[0.97]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover/btn:translate-x-full" />
              <svg className="h-4 w-4 transition-transform duration-300 group-hover/btn:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              Play Again
            </button>
            <button
              type="button"
              onClick={onBackToDashboard}
              className="group/btn inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm font-bold text-slate-300 backdrop-blur-sm transition-all duration-200 hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-300 active:scale-[0.97]"
            >
              <svg className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Dashboard
            </button>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />
    </div>
  </div>
</div>
  )
}

function Dashboard() {
  const [section, setSection] = useState('pdf')

  return (
    <DashboardLayout
      activeSection={section}
      onSectionChange={setSection}
    >
      {(section) => {
        if (section === 'pdf') {
          return <PdfSection />
        }

        if (section === 'progress') {
          return <ProgressSection />
        }

        if (section === 'analytics') {
          return <Analytics />
        }

        if (section === 'predict') {
          return <Predict onStartModule={() => setSection('pdf')} />
        }

        if (section === 'game') {
          return <GameSection onBackToDashboard={() => setSection('pdf')} />
        }

        if (section === 'new-session') {
          return <PlaceholderSection label="New session" />
        }

        return null
      }}
    </DashboardLayout>
  )
}

export default Dashboard

