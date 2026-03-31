import { useNavigate } from 'react-router-dom'
import UploadCard from '../components/UploadCard.jsx'

function UploadPDF() {
  const navigate = useNavigate()

  const handleGenerate = () => {
    console.log('Generating modules...')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-slate-950 bg-[radial-gradient(ellipse_at_top,_#1e1b4b,_#020617_60%)] px-4 py-10 relative overflow-hidden">

  {/* Ambient background orbs */}
  <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
  <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" />

  <div className="mx-auto flex max-w-5xl flex-col gap-8 relative z-10">

    {/* Header */}
    <header className="flex flex-col gap-3 text-white">

      {/* Step badge */}
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1 backdrop-blur-sm">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-400" />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-violet-300">
          Step 1 · Upload
        </span>
      </div>

      <h1 className="text-3xl font-bold sm:text-4xl bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-tight">
        Upload Learning Materials
      </h1>

      <p className="max-w-xl text-sm leading-relaxed text-slate-400">
        Add previous year questions and your notes. We'll transform them into
        <span className="text-violet-300 font-medium"> structured learning modules </span>
        with videos, summaries, and quick assessments.
      </p>

      {/* Decorative divider */}
      <div className="mt-1 h-px w-full bg-gradient-to-r from-violet-500/30 via-sky-500/20 to-transparent" />
    </header>

    {/* Upload cards grid */}
    <div className="grid gap-5 md:grid-cols-2">

      {/* Card 1 */}
      <div className="group relative flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/8 bg-white/4 px-6 py-10 text-center backdrop-blur-md transition-all duration-300 hover:border-violet-500/40 hover:bg-violet-500/8 hover:shadow-xl hover:shadow-violet-500/10 cursor-pointer">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-violet-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 shadow-xl shadow-violet-500/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-violet-500/50 group-hover:rotate-3">
          <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-semibold text-white">Previous Year Questions</p>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed">Help the AI understand exam patterns and frequently asked topics.</p>
        </div>

        <div className="flex flex-col items-center gap-2 w-full">
          <div className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-600/60 bg-slate-800/40 py-3 text-xs text-slate-400 transition-all duration-200 group-hover:border-violet-400/40 group-hover:bg-violet-500/8 group-hover:text-violet-300">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.338-2.32 5.75 5.75 0 011.674 10.245" />
            </svg>
            Drag & drop or <span className="font-semibold text-violet-400 ml-0.5">browse</span>
          </div>
          <div className="flex gap-2">
            {["PDF only", "Max 50MB"].map(tag => (
              <span key={tag} className="rounded-full border border-slate-700/60 bg-slate-800/60 px-2.5 py-0.5 text-[10px] font-medium text-slate-500">{tag}</span>
            ))}
          </div>
        </div>

        <input type="file" accept="application/pdf" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
      </div>

      {/* Card 2 */}
      <div className="group relative flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/8 bg-white/4 px-6 py-10 text-center backdrop-blur-md transition-all duration-300 hover:border-sky-500/40 hover:bg-sky-500/8 hover:shadow-xl hover:shadow-sky-500/10 cursor-pointer">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-sky-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 shadow-xl shadow-sky-500/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-sky-500/50 group-hover:rotate-3">
          <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.966 8.966 0 00-6 2.292m0-14.25v14.25" />
          </svg>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-semibold text-white">Study Notes</p>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed">Provide your class notes or reference materials for personalization.</p>
        </div>

        <div className="flex flex-col items-center gap-2 w-full">
          <div className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-600/60 bg-slate-800/40 py-3 text-xs text-slate-400 transition-all duration-200 group-hover:border-sky-400/40 group-hover:bg-sky-500/8 group-hover:text-sky-300">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.338-2.32 5.75 5.75 0 011.674 10.245" />
            </svg>
            Drag & drop or <span className="font-semibold text-sky-400 ml-0.5">browse</span>
          </div>
          <div className="flex gap-2">
            {["PDF only", "Max 50MB"].map(tag => (
              <span key={tag} className="rounded-full border border-slate-700/60 bg-slate-800/60 px-2.5 py-0.5 text-[10px] font-medium text-slate-500">{tag}</span>
            ))}
          </div>
        </div>

        <input type="file" accept="application/pdf" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
      </div>

    </div>

    {/* Generate button */}
    <div className="mt-2 flex justify-end">
      <button
        type="button"
        onClick={handleGenerate}
        className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-violet-500/50 active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-violet-500/60"
      >
        {/* Shimmer sweep */}
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover:translate-x-full" />

        <svg className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
        </svg>
        <span>Generate Learning Modules</span>
        <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </button>
    </div>

  </div>
</div>
  )
}

export default UploadPDF

