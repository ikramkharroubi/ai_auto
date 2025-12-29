export function VideoPlayer({ title }: { title: string }) {
  return (
    <div className="relative w-full aspect-video overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800">
      {/* Decorative elements */}
      <div className="absolute top-8 right-8 w-32 h-32 rounded-full bg-yellow-400/20 blur-3xl" />
      <div className="absolute top-12 right-12 w-24 h-24 rounded-full bg-blue-400/20 blur-2xl" />
      <div className="absolute bottom-8 right-8 w-32 h-32 rounded-full bg-yellow-400/20 blur-3xl" />
      <div className="absolute bottom-12 right-12 w-24 h-24 rounded-full bg-blue-400/20 blur-2xl" />
      
      {/* Logo in bottom left */}
      <div className="absolute bottom-8 left-8 flex items-center gap-2">
        <div className="w-8 h-8 rounded-[5px] bg-white/10 backdrop-blur-sm flex items-center justify-center">
          <span className="text-white font-bold text-sm">A</span>
        </div>
        <span className="text-white font-semibold text-sm">AutoSense</span>
      </div>

      {/* Title and play button centered */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h1 className="text-3xl font-bold text-white mb-6 text-center px-8">
          {title}
        </h1>
        <button className="w-16 h-16 rounded-[5px] bg-white/90 hover:bg-white flex items-center justify-center transition-all shadow-2xl hover:scale-110">
          <svg className="w-8 h-8 text-slate-900 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
