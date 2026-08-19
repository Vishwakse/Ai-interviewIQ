import React, { useContext } from "react";
import { UserProvider } from "../components/ContextProvider";
import moment from "moment";
import { Link } from "react-router-dom";

function History() {
  const { allInterviews } = useContext(UserProvider);

  const pageStyles = (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
      .hist-font-display { font-family: 'Space Grotesk', sans-serif; }
      .hist-font-body { font-family: 'Inter', sans-serif; }
      .hist-font-mono { font-family: 'JetBrains Mono', monospace; }

      .hist-backdrop {
        position: fixed;
        inset: 0;
        background:
          radial-gradient(55% 45% at 15% 0%, rgba(45,212,191,0.12), transparent 60%),
          radial-gradient(45% 35% at 90% 15%, rgba(56,189,248,0.08), transparent 60%),
          #0F1417;
        z-index: 0;
      }

      .hist-card {
        background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
        border: 1px solid rgba(255,255,255,0.08);
        backdrop-filter: blur(10px);
        transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
      }
      .hist-card:hover {
        transform: translateY(-6px);
        border-color: rgba(45,212,191,0.35);
        box-shadow: 0 20px 40px -20px rgba(45,212,191,0.25);
      }

      .hist-stat-pill {
        background: linear-gradient(135deg, rgba(45,212,191,0.9), rgba(14,116,144,0.9));
        box-shadow: 0 8px 24px -8px rgba(45,212,191,0.5);
      }

      .hist-cta {
        background: linear-gradient(90deg, #0e7490, #2dd4bf);
        transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
      }
      .hist-cta:hover {
        transform: translateY(-1px) scale(1.02);
        filter: brightness(1.08);
        box-shadow: 0 12px 30px -10px rgba(45,212,191,0.5);
      }
    `}</style>
  )

  if (!allInterviews?.length) {
    return (
      <div className="min-h-screen relative flex items-center justify-center text-white hist-font-body">
        {pageStyles}
        <div className="hist-backdrop"></div>
        <div className="relative z-10 hist-card rounded-3xl px-10 py-8 shadow-2xl">
          <h2 className="hist-font-display text-3xl font-bold text-white text-center">
            No Interview History
          </h2>
          <p className="text-slate-400 mt-3 text-center">
            Start your first AI interview to see your reports here.
          </p>
        </div>
      </div>
    );
  }

  function scoreColor(score) {
    if (score >= 8)
      return "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30";

    if (score >= 6)
      return "bg-amber-500/15 text-amber-300 border border-amber-400/30";

    return "bg-red-500/15 text-red-300 border border-red-400/30";
  }

  return (
    <div className="min-h-screen relative px-8 py-10 text-white hist-font-body">
      {pageStyles}
      <div className="hist-backdrop"></div>

      <div className="relative z-10">

        {/* Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">

          <div>
            <p className="uppercase tracking-[0.2em] text-[11px] text-teal-300/70 font-semibold mb-2 hist-font-body">
              Your Progress
            </p>
            <h1 className="hist-font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
              Interview History
            </h1>

            <p className="text-slate-400 mt-3 text-base md:text-lg">
              Review all your previous AI interview sessions.
            </p>
          </div>

          <div className="mt-5 md:mt-0 hist-stat-pill rounded-2xl px-6 py-4">
            <p className="text-sm text-teal-50/90">
              Total Interviews
            </p>

            <h2 className="hist-font-mono text-3xl font-bold text-white">
              {allInterviews.length}
            </h2>
          </div>

        </div>

        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">

          {allInterviews.map((interview) => (
            <div
              key={interview._id}
              className="hist-card rounded-3xl p-6 shadow-2xl"
            >

              {/* Stack */}

              <div className="flex justify-between items-start mb-6">

                <div>

                  <h2 className="hist-font-display text-2xl font-bold text-white">
                    {interview.stack}
                  </h2>

                  <p className="text-teal-300 mt-1 text-sm">
                    {interview.difficultyLevel}
                  </p>

                </div>

                <span className="text-sm text-slate-400 hist-font-mono">
                  {moment(interview.startedAt).format("DD MMM YYYY")}
                </span>

              </div>

              {/* Duration */}

              <div className="mb-6">

                <p className="text-slate-400 text-sm">
                  Duration
                </p>

                <h3 className="hist-font-mono text-2xl font-bold text-white mt-1">
                  {interview.duration || "--"} min
                </h3>

              </div>

              {/* Scores */}

              <div className="grid grid-cols-2 gap-4 mb-7">

                <div className="bg-black/20 rounded-2xl border border-white/10 p-5 text-center">

                  <p className="text-slate-400 text-sm">
                    Technical
                  </p>

                  <span
                    className={`inline-block mt-3 px-4 py-2 rounded-xl font-bold hist-font-mono ${scoreColor(
                      interview.technicalScore
                    )}`}
                  >
                    {interview.technicalScore}/10
                  </span>

                </div>

                <div className="bg-black/20 rounded-2xl border border-white/10 p-5 text-center">

                  <p className="text-slate-400 text-sm">
                    Communication
                  </p>

                  <span
                    className={`inline-block mt-3 px-4 py-2 rounded-xl font-bold hist-font-mono ${scoreColor(
                      interview.communicationScore * 2
                    )}`}
                  >
                    {interview.communicationScore}/5
                  </span>

                </div>

              </div>

              {/* Button */}

              <Link
                to={`/history/${interview._id}`}
                className="hist-cta flex items-center justify-center w-full py-3 rounded-2xl font-semibold text-white"
              >
                📄 View Report
              </Link>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default History;