import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  BarChart,
  Bar,
} from 'recharts'
import {
  FiBookOpen,
  FiTarget,
  FiClock,
  FiStar,
  FiCheckCircle,
  FiPlay,
  FiAward,
} from 'react-icons/fi'

const summaryCards = [
  {
    id: 1,
    title: 'Modules Completed',
    value: '12',
    trend: '+8 this week',
    icon: FiBookOpen,
    accent: 'bg-sky-500/10 text-sky-600',
  },
  {
    id: 2,
    title: 'Quiz Accuracy',
    value: '86%',
    trend: 'Up 5%',
    icon: FiTarget,
    accent: 'bg-emerald-500/10 text-emerald-600',
  },
  {
    id: 3,
    title: 'Study Hours',
    value: '14h 30m',
    trend: 'This week',
    icon: FiClock,
    accent: 'bg-amber-500/10 text-amber-600',
  },
  {
    id: 4,
    title: 'Topics Mastered',
    value: '8 / 12',
    trend: 'Almost there',
    icon: FiStar,
    accent: 'bg-violet-500/10 text-violet-600',
  },
]

const performanceData = [
  { week: 'Week 1', score: 20, hours: 1 },
  { week: 'Week 2', score: 40, hours: 2 },
  { week: 'Week 3', score: 60, hours: 3 },
  { week: 'Week 4', score: 50, hours: 4 },
  { week: 'Week 5', score: 80, hours: 5 },
  { week: 'Week 6', score: 90, hours: 6 },
]

const topicMasteryData = [
  { name: 'Algorithms', value: 45 },
  { name: 'Machine Learning', value: 30 },
  { name: 'Databases', value: 15 },
  { name: 'Python', value: 10 },
]

const radarData = [
  { topic: 'Binary Search', accuracy: 85 },
  { topic: 'Neural Networks', accuracy: 75 },
  { topic: 'Data Structures', accuracy: 80 },
  { topic: 'Statistics', accuracy: 70 },
  { topic: 'NLP', accuracy: 65 },
]

const timeSpentData = [
  { module: 'Binary Search', hours: 7 },
  { module: 'Neural Networks', hours: 6 },
  { module: 'Data Structures', hours: 5 },
  { module: 'Regression Analysis', hours: 4 },
]

const recentActivity = [
  {
    id: 1,
    icon: FiCheckCircle,
    label: 'Completed quiz on "Machine Learning"',
    time: 'Yesterday',
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    id: 2,
    icon: FiPlay,
    label: 'Watched "Sorting Algorithms"',
    time: '2 days ago',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    id: 3,
    icon: FiAward,
    label: 'Mastered "Binary Search"',
    time: '3 days ago',
    color: 'bg-violet-100 text-violet-600',
  },
]

const donutColors = ['#0ea5e9', '#22c55e', '#facc15', '#a855f7']

function Analytics() {
  return (
   <div className="min-h-screen space-y-8 rounded-2xl bg-slate-950 bg-[radial-gradient(ellipse_at_top,_#1e1b4b,_#020617_60%)] p-4 sm:p-6 relative overflow-hidden">

  {/* Ambient orbs */}
  <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
  <div className="pointer-events-none absolute top-20 right-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/8 blur-3xl" />

  {/* Page header */}
  <header className="relative space-y-2">
    <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 backdrop-blur-sm">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
      </span>
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
        Live Dashboard
      </span>
    </div>
    <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight sm:text-3xl">
      Learning Analytics
    </h1>
    <p className="text-sm text-slate-400">
      Track your learning progress and performance
    </p>
    <div className="h-px w-full bg-gradient-to-r from-violet-500/30 via-sky-500/20 to-transparent mt-2" />
  </header>

  {/* Row 1 – summary metric cards */}
  <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {summaryCards.map((card) => {
      const Icon = card.icon
      return (
        <article
          key={card.id}
          className="group relative flex flex-col rounded-2xl border border-white/8 bg-white/4 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30 hover:bg-violet-500/8 hover:shadow-xl hover:shadow-violet-500/10 overflow-hidden"
        >
          {/* Hover glow overlay */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-violet-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-400">{card.title}</p>
              <p className="mt-2 text-3xl font-bold text-white">{card.value}</p>
            </div>
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-lg shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${card.accent}`}>
              <Icon />
            </span>
          </div>
          <p className="mt-3 text-xs font-medium text-slate-500">{card.trend}</p>
          {/* Bottom accent */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </article>
      )
    })}
  </section>

  {/* Row 2 – line chart + donut chart */}
  <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
    <article className="group flex flex-col rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-500/10">
      <h2 className="text-base font-semibold text-white">Performance Over Time</h2>
      <p className="mb-4 mt-1 text-xs text-slate-400">Weekly quiz scores and study hours.</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={performanceData} margin={{ top: 8, right: 16, left: -16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
            <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: 12, color: '#e2e8f0' }}
              cursor={{ stroke: '#334155' }}
            />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Line yAxisId="left" type="monotone" dataKey="score" name="Quiz Scores" stroke="#a78bfa" strokeWidth={2.5} dot={{ r: 3, fill: '#a78bfa' }} activeDot={{ r: 6, fill: '#a78bfa', stroke: '#1e1b4b', strokeWidth: 2 }} />
            <Line yAxisId="right" type="monotone" dataKey="hours" name="Study Hours" stroke="#38bdf8" strokeWidth={2.5} dot={{ r: 3, fill: '#38bdf8' }} activeDot={{ r: 6, fill: '#38bdf8', stroke: '#0c1a2e', strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </article>

    <article className="group flex flex-col rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-violet-500/30 hover:shadow-xl hover:shadow-violet-500/10">
      <h2 className="text-base font-semibold text-white">Topic Mastery</h2>
      <p className="mb-4 mt-1 text-xs text-slate-400">Distribution of mastery across key topics.</p>
      <div className="flex h-64 flex-col items-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: 12, color: '#e2e8f0' }} />
            <Pie data={topicMasteryData} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="80%" paddingAngle={4}>
              {topicMasteryData.map((entry, index) => (
                <Cell key={entry.name} fill={donutColors[index % donutColors.length]} stroke="transparent" />
              ))}
            </Pie>
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} layout="horizontal" verticalAlign="bottom" align="center" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </article>
  </section>

  {/* Row 3 – radar + bar + recent activity */}
  <section className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
    <article className="group flex flex-col rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10">
      <h2 className="text-base font-semibold text-white">Quiz Accuracy by Topic</h2>
      <p className="mb-4 mt-1 text-xs text-slate-400">Relative accuracy across different concepts.</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} outerRadius="70%">
            <PolarGrid stroke="#ffffff10" />
            <PolarAngleAxis dataKey="topic" tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748b' }} />
            <Radar name="Accuracy" dataKey="accuracy" stroke="#818cf8" fill="#818cf8" fillOpacity={0.15} strokeWidth={2} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: 12, color: '#e2e8f0' }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </article>

    <article className="group flex flex-col rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-500/10">
      <h2 className="text-base font-semibold text-white">Time Spent on Modules</h2>
      <p className="mb-4 mt-1 text-xs text-slate-400">Total hours spent per module.</p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={timeSpentData} layout="vertical" margin={{ top: 8, right: 16, left: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis dataKey="module" type="category" tick={{ fontSize: 11, fill: '#94a3b8' }} width={100} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: 12, color: '#e2e8f0' }} />
            <Bar dataKey="hours" radius={[0, 6, 6, 0]}>
              {timeSpentData.map((_, index) => (
                <Cell key={index} fill={`url(#barGrad${index})`} />
              ))}
            </Bar>
            <defs>
              {timeSpentData.map((_, index) => (
                <linearGradient key={index} id={`barGrad${index}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              ))}
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>

    <article className="group flex flex-col rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/10">
      <h2 className="text-base font-semibold text-white">Recent Activity</h2>
      <p className="mb-4 mt-1 text-xs text-slate-400">A quick snapshot of your latest learning actions.</p>
      <ul className="space-y-4 text-xs text-slate-400">
        {recentActivity.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.id} className="group/item flex items-start gap-3 rounded-xl p-2 transition-all duration-200 hover:bg-white/4">
              <span className={`mt-[2px] inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl shadow-md transition-all duration-200 group-hover/item:scale-110 ${item.color}`}>
                <Icon className="text-sm" />
              </span>
              <div className="space-y-0.5">
                <p className="font-semibold text-slate-200">{item.label}</p>
                <p className="text-[11px] text-slate-500">{item.time}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </article>
  </section>

</div>
  )
}

export default Analytics

