import { useNavigate } from 'react-router-dom'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  BarChart,
  Bar,
} from 'recharts'
import {
  FiTarget,
  FiAlertTriangle,
  FiBookOpen,
  FiTrendingUp,
  FiActivity,
  FiCpu,
} from 'react-icons/fi'

const examPredictionData = [{ name: 'Predicted Score', value: 78, fill: '#22c55e' }]

const weakTopics = [
  { name: 'Neural Networks', accuracy: 62 },
  { name: 'Regression Analysis', accuracy: 58 },
  { name: 'NLP', accuracy: 60 },
]

const trendData = [
  { week: 'Week 1', actual: 30, predicted: 35 },
  { week: 'Week 2', actual: 40, predicted: 45 },
  { week: 'Week 3', actual: 50, predicted: 55 },
  { week: 'Week 4', actual: 55, predicted: 62 },
  { week: 'Week 5', actual: 65, predicted: 72 },
  { week: 'Week 6', actual: 70, predicted: 78 },
  { week: 'Week 7', actual: 0, predicted: 82 },
  { week: 'Week 8', actual: 0, predicted: 86 },
]

const studyPaceData = [
  { label: 'You', hours: 14 },
  { label: 'Top learners', hours: 18 },
]

function Predict({ onStartModule }) {
  const navigate = useNavigate()
  const predictedScore = 78
  const status =
    predictedScore >= 85 ? 'Excellent' : predictedScore >= 70 ? 'Good' : 'Needs improvement'
  const statusColor =
    predictedScore >= 85
      ? 'text-emerald-600 bg-emerald-50'
      : predictedScore >= 70
        ? 'text-amber-600 bg-amber-50'
        : 'text-rose-600 bg-rose-50'

  return (
    <div className="min-h-screen rounded-2xl bg-slate-950 bg-[radial-gradient(ellipse_at_top,_#1e1b4b,_#020617_60%)] py-6 relative overflow-hidden">

  {/* Ambient orbs */}
  <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
  <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
  <div className="pointer-events-none absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-emerald-600/8 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-blue-600/8 blur-3xl" />

  <div className="mx-auto max-w-7xl px-6 space-y-6 relative z-10">

    {/* Page header */}
    <header className="space-y-2">
      <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 backdrop-blur-sm">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
          AI Powered Predictions
        </span>
      </div>
      <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight sm:text-3xl">
        AI Learning Predictions
      </h1>
      <p className="text-sm text-slate-400">
        Insights generated from your learning progress and performance
      </p>
      <div className="h-px w-full bg-gradient-to-r from-violet-500/30 via-sky-500/20 to-transparent" />
    </header>

    {/* Grid */}
    <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">

      {/* Predicted exam score */}
      <article className="col-span-12 group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10 sm:flex-row sm:items-center sm:justify-between lg:col-span-6">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/8 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-emerald-500/8 blur-2xl" />

        <div className="relative max-w-md space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5">
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-400">Exam Forecast</span>
          </div>
          <h2 className="text-base font-bold text-white">Predicted Exam Performance</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Based on your recent quiz performance, study hours, and module completion, your predicted exam score is{' '}
            <span className="font-bold text-white">{predictedScore}%</span>.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
            <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover:scale-110 ${statusColor}`}>
              <FiTarget className="text-sm" />
            </span>
            <span className={`capitalize ${statusColor.replace('bg-', 'text-')}`}>{status}</span>
          </div>
        </div>

        <div className="relative mt-6 w-full max-w-xs sm:mt-0 sm:w-1/3">
          <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={examPredictionData} startAngle={180} endAngle={0}>
                <RadialBar dataKey="value" cornerRadius={999} background={{ fill: '#ffffff08' }} clockWise fill="#34d399" />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: 12, color: '#e2e8f0' }} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="pointer-events-none -mt-24 flex flex-col items-center justify-center text-center">
            <p className="text-xs text-slate-500">Predicted score</p>
            <p className="text-3xl font-bold bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent">{predictedScore}%</p>
          </div>
        </div>
      </article>

      {/* Weak topics */}
      <article className="col-span-12 group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-rose-500/30 hover:shadow-2xl hover:shadow-rose-500/10 lg:col-span-6">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-rose-500/6 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-rose-500/20 bg-rose-500/10 px-2.5 py-0.5 mb-3">
          <span className="h-1 w-1 rounded-full bg-rose-400" />
          <span className="text-[10px] font-semibold uppercase tracking-widest text-rose-400">Needs Work</span>
        </div>
        <h2 className="text-base font-bold text-white">Topics That Need Improvement</h2>
        <p className="mb-5 mt-1 text-xs text-slate-400">Areas where your accuracy is below your overall average.</p>

        <ul className="space-y-4">
          {weakTopics.map((topic) => (
            <li key={topic.name} className="space-y-2 group/item">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-200">{topic.name}</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${
                  topic.accuracy >= 70
                    ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                    : topic.accuracy >= 60
                      ? 'border-amber-500/20 bg-amber-500/10 text-amber-400'
                      : 'border-rose-500/20 bg-rose-500/10 text-rose-400'
                }`}>
                  {topic.accuracy}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-white/6 overflow-hidden">
                <div
                  className={`h-1.5 rounded-full transition-all duration-700 ease-out ${
                    topic.accuracy >= 70
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                      : topic.accuracy >= 60
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                        : 'bg-gradient-to-r from-rose-500 to-pink-400'
                  }`}
                  style={{ width: `${topic.accuracy}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-amber-500/20 bg-amber-500/8 px-3.5 py-2.5">
          <FiAlertTriangle className="text-sm shrink-0 text-amber-400" />
          <p className="text-xs text-amber-300/80">
            Focus on <span className="font-bold text-amber-300">Neural Networks</span> to improve overall performance.
          </p>
        </div>
      </article>

      {/* Projected learning progress */}
      <article className="col-span-12 group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-sky-500/30 hover:shadow-2xl hover:shadow-sky-500/10 lg:col-span-6">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/6 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 mb-3">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sky-400" />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-sky-400">Live Trajectory</span>
        </div>
        <h2 className="text-base font-bold text-white">Projected Learning Progress</h2>
        <p className="mb-4 mt-1 text-xs text-slate-400">Comparison of your current performance with AI-predicted trajectory.</p>

        <div className="w-full h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 8, right: 16, left: -16 }}>
              <defs>
                <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="predictedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} domain={[0, 100]} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: 12, color: '#e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Line type="monotone" dataKey="actual" name="Actual Performance" stroke="#38bdf8" strokeWidth={2.5} dot={{ r: 3, fill: '#38bdf8' }} activeDot={{ r: 6, fill: '#38bdf8', stroke: '#0c1a2e', strokeWidth: 2 }} />
              <Line type="monotone" dataKey="predicted" name="Predicted Performance" stroke="#a78bfa" strokeWidth={2.5} strokeDasharray="6 4" dot={{ r: 3, fill: '#a78bfa' }} activeDot={{ r: 6, fill: '#a78bfa', stroke: '#1e1b4b', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </article>

      {/* Recommended next module */}
      <article className="col-span-12 group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/10 lg:col-span-6">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/6 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-violet-500/10 blur-2xl" />

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-0.5 mb-3">
          <span className="h-1 w-1 rounded-full bg-violet-400" />
          <span className="text-[10px] font-semibold uppercase tracking-widest text-violet-400">AI Recommended</span>
        </div>
        <h2 className="text-base font-bold text-white">Recommended Next Module</h2>
        <p className="mb-4 mt-1 text-xs text-slate-400">The AI recommends your next best learning step based on weak areas and progress history.</p>

        <div className="flex items-start gap-4 rounded-xl border border-violet-500/20 bg-violet-500/8 p-4 backdrop-blur-sm">
          <span className="mt-0.5 inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-lg shadow-violet-500/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
            <FiBookOpen className="text-base" />
          </span>
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-violet-400">Module</p>
            <p className="text-sm font-bold text-white">Backpropagation in Neural Networks</p>
            <p className="text-xs text-slate-400 leading-relaxed">This topic will strengthen your weakest area and improve your ability to train deep models effectively.</p>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => { if (onStartModule) { onStartModule() } else { navigate('/dashboard') } }}
            className="group/btn relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-violet-500/50 active:scale-[0.97] focus:outline-none"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover/btn:translate-x-full" />
            <FiTrendingUp className="text-sm" />
            <span>Start Module</span>
            <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>
      </article>

      {/* Study pace */}
      <article className="col-span-12 group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-sky-500/30 hover:shadow-2xl hover:shadow-sky-500/10 lg:col-span-6">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/6 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sky-500/20 bg-sky-500/10 px-2.5 py-0.5 mb-3">
          <span className="h-1 w-1 rounded-full bg-sky-400" />
          <span className="text-[10px] font-semibold uppercase tracking-widest text-sky-400">Pace Analysis</span>
        </div>
        <h2 className="text-base font-bold text-white">Study Pace vs Top Students</h2>
        <p className="mb-4 mt-1 text-xs text-slate-400">See how your weekly study time compares to top performers.</p>

        <div className="w-full h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={studyPaceData} layout="vertical" margin={{ top: 8, right: 16, left: 24 }}>
              <defs>
                <linearGradient id="paceGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="label" type="category" tick={{ fontSize: 11, fill: '#94a3b8' }} width={100} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(value) => `${value} hours/week`}
                contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '12px', fontSize: 12, color: '#e2e8f0' }}
              />
              <Bar dataKey="hours" radius={[0, 6, 6, 0]} fill="url(#paceGrad)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-sky-500/20 bg-sky-500/8 px-3.5 py-2.5">
          <FiActivity className="text-sm text-sky-400 shrink-0" />
          <p className="text-xs text-slate-400">
            You study <span className="font-bold text-white mx-0.5">14 hrs/week</span> ·
            Top learners average <span className="font-bold text-white mx-0.5">18 hrs/week</span>
          </p>
        </div>
      </article>

      {/* AI Insight panel */}
      <article className="col-span-12 group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/10 via-blue-500/6 to-transparent p-6 backdrop-blur-md shadow-lg shadow-violet-500/10 ring-1 ring-violet-500/10 transition-all duration-300 hover:border-violet-400/30 hover:shadow-violet-500/20 lg:col-span-6">
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-violet-500/10 blur-2xl transition-all duration-300 group-hover:bg-violet-500/15" />
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-400/40 to-transparent" />

        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-lg shadow-violet-500/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
            <FiCpu className="text-lg" />
          </span>
          <div>
            <h2 className="text-base font-bold text-white">AI Insight</h2>
            <p className="text-xs text-violet-300/80">Generated from your recent activity, quiz results, and topic mastery.</p>
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-violet-500/30 via-sky-500/20 to-transparent" />

        <p className="text-sm text-slate-300 leading-relaxed">
          You perform best when studying{' '}
          <span className="font-bold text-white">Data Structures</span> topics.
          Increasing your weekly study time by{' '}
          <span className="font-bold text-white">2 hours</span> may improve your
          predicted exam score to about{' '}
          <span className="font-bold bg-gradient-to-r from-violet-300 to-sky-300 bg-clip-text text-transparent">85%</span>.
        </p>

        <div className="flex flex-wrap gap-2 mt-1">
          {[
            { label: "Data Structures", color: "border-violet-500/20 bg-violet-500/10 text-violet-300" },
            { label: "+2 hrs/week", color: "border-sky-500/20 bg-sky-500/10 text-sky-300" },
            { label: "85% predicted", color: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300" },
          ].map((tag) => (
            <span key={tag.label} className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${tag.color}`}>
              {tag.label}
            </span>
          ))}
        </div>
      </article>

    </section>
  </div>
</div>
  )
}

export default Predict

