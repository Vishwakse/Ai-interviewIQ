import React from 'react'
import { navItems } from '../utils/navItems'
import { Link, useNavigate, useLocation } from 'react-router-dom'

function Sidebar() {

  const navigate = useNavigate()
  const location = useLocation()

  function logOut(){
    localStorage.clear()
    navigate("/")
  }

  return (
    <div className="w-64 h-screen bg-[#0F1417] border-r border-white/10 flex flex-col justify-between relative overflow-hidden">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
        .sidebar-font-display { font-family: 'Space Grotesk', sans-serif; }
        .sidebar-font-body { font-family: 'Inter', sans-serif; }

        .sidebar-backdrop {
          position: absolute;
          inset: 0;
          background: radial-gradient(70% 40% at 20% 0%, rgba(45,212,191,0.10), transparent 60%);
          z-index: 0;
        }

        .sidebar-mark {
          background: radial-gradient(circle at 35% 30%, #99f6e4, #2dd4bf 45%, #0e7490 85%);
          box-shadow: 0 0 14px rgba(45,212,191,0.45);
        }

        .nav-link {
          position: relative;
          transition: background-color 0.2s ease, color 0.2s ease, padding-left 0.2s ease;
        }
        .nav-link:hover {
          padding-left: 1.15rem;
        }
        .nav-link.active {
          background: linear-gradient(90deg, rgba(45,212,191,0.14), rgba(45,212,191,0.02));
          color: #5eead4;
        }
        .nav-link.active::before {
          content: "";
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          height: 60%;
          width: 3px;
          border-radius: 3px;
          background: #2dd4bf;
        }

        .logout-btn {
          transition: transform 0.15s ease, filter 0.15s ease;
        }
        .logout-btn:hover { transform: translateY(-1px); filter: brightness(1.1); }
        .logout-btn:active { transform: translateY(0); }
      `}</style>

      <div className="sidebar-backdrop"></div>

      <div className="relative z-10">

        <header className="px-6 py-6 border-b border-white/10 flex items-center gap-3">
          <div className="sidebar-mark w-9 h-9 rounded-full shrink-0"></div>
          <div>
            <h1 className="sidebar-font-display text-lg font-bold text-white tracking-tight leading-none">
              AI InterviewIQ
            </h1>
            <p className="text-xs text-slate-400 mt-1 sidebar-font-body">
              Interview Preparation
            </p>
          </div>
        </header>

        <nav className="mt-6 px-4">
          <ul className="space-y-1.5">

            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`nav-link flex items-center px-4 py-3 rounded-xl font-medium sidebar-font-body text-sm ${
                      isActive ? "active" : "text-slate-300 hover:bg-white/5 hover:text-teal-300"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              )
            })}

          </ul>
        </nav>

      </div>

      <div className="relative z-10 p-4 border-t border-white/10">

        <button
          onClick={logOut}
          className="logout-btn w-full bg-red-500/10 text-red-300 border border-red-400/30 hover:bg-red-500/20 py-3 rounded-xl font-medium cursor-pointer sidebar-font-body"
        >
          Log Out
        </button>

      </div>

    </div>
  )
}

export default Sidebar