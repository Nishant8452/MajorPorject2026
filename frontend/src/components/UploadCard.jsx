function UploadCard({ title, description }) {
  const handleDrop = (event) => {
    event.preventDefault()
    const file = event.dataTransfer.files?.[0]
    if (file) {
      console.log(`Dropped file for ${title}:`, file.name)
    }
  }

  const handleChange = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      console.log(`Selected file for ${title}:`, file.name)
    }
  }

  const preventDefault = (event) => {
    event.preventDefault()
  }

  return (
   <label
  onDrop={handleDrop}
  onDragOver={preventDefault}
  className="group relative flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-slate-200 bg-gradient-to-b from-white to-slate-50/80 px-8 py-12 text-center shadow-lg shadow-slate-100/60 transition-all duration-300 cursor-pointer hover:border-sky-400 hover:from-sky-50/60 hover:to-blue-50/40 hover:shadow-sky-100/60 hover:scale-[1.01] active:scale-[0.99]"
>
  {/* Animated glow ring */}
  <div className="absolute inset-0 rounded-3xl bg-sky-400/0 transition-all duration-300 group-hover:bg-sky-400/5" />

  {/* Icon container */}
  <div className="relative inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-200 transition-all duration-300 group-hover:scale-110 group-hover:shadow-sky-300 group-hover:rotate-3">
    <svg
      className="h-7 w-7 text-white"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.338-2.32 5.75 5.75 0 011.674 10.245"
      />
    </svg>
  </div>

  {/* Text */}
  <div className="space-y-1">
    <p className="text-base font-semibold text-slate-800 transition-colors duration-200 group-hover:text-sky-700">
      {title}
    </p>
    {description && (
      <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
        {description}
      </p>
    )}
  </div>

  {/* CTA */}
  <div className="flex items-center gap-1.5 text-xs text-slate-400">
    <span>Drag &amp; drop your PDF here, or</span>
    <span className="font-semibold text-sky-500 underline underline-offset-2 decoration-dotted transition-colors duration-200 group-hover:text-sky-600">
      browse
    </span>
  </div>

  {/* Badges */}
  <div className="flex items-center gap-2 mt-1">
    {["PDF only", "Up to 50MB", "Secure"].map((tag) => (
      <span
        key={tag}
        className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-slate-200/60"
      >
        {tag}
      </span>
    ))}
  </div>

  {/* Hidden input */}
  <input
    type="file"
    accept="application/pdf"
    onChange={handleChange}
    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
  />
</label>
  )
}

export default UploadCard

