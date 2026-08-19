import React from 'react'

function PopUp({setIsChangeDetailsForm,RenderComponent}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
        .popup-font-display { font-family: 'Space Grotesk', sans-serif; }
        .popup-font-body { font-family: 'Inter', sans-serif; }

        @keyframes popup-in {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .popup-panel {
          animation: popup-in 0.22s ease-out;
          background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), #12181B;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .popup-header {
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .popup-close {
          transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
        }
        .popup-close:hover { transform: rotate(90deg); }

        @media (prefers-reduced-motion: reduce) {
          .popup-panel { animation: none; }
          .popup-close:hover { transform: none; }
        }
      `}</style>

      <div className="popup-panel relative w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden">

        <div className="popup-header flex justify-between items-center px-6 py-4">

          <h2 className="popup-font-display text-lg font-semibold text-white">
            Edit Profile
          </h2>

          <button
            onClick={() => setIsChangeDetailsForm(false)}
            className="popup-close h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:bg-white/10 hover:text-teal-300 cursor-pointer"
          >
            ✕
          </button>

        </div>

        <div className="p-1">
          <RenderComponent setIsChangeDetailsForm={setIsChangeDetailsForm}/>
        </div>

      </div>

    </div>
  )
}

export default PopUp