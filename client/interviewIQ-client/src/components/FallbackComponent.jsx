import React from 'react'

function FallbackComponent() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F1417] text-white relative overflow-hidden">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap');
        .fb-font-display { font-family: 'Space Grotesk', sans-serif; }
        .fb-font-body { font-family: 'Inter', sans-serif; }
        .fb-font-mono { font-family: 'JetBrains Mono', monospace; }

        .fb-backdrop {
          position: absolute;
          inset: 0;
          background: radial-gradient(50% 40% at 50% 30%, rgba(45,212,191,0.14), transparent 65%);
          z-index: 0;
        }
      `}</style>

      <div className="fb-backdrop"></div>

      <div className="relative z-10 text-center px-6">
        <p className="fb-font-mono text-sm text-teal-300/70 tracking-[0.3em] mb-3">
          404
        </p>
        <h1 className="fb-font-display text-4xl sm:text-5xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="fb-font-body text-slate-400 mt-3">
          The page you're looking for doesn't exist or has moved.
        </p>
      </div>

    </div>
  )
}

export default FallbackComponent