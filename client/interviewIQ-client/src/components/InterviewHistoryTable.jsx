import { useContext } from "react";
import { UserProvider } from "./ContextProvider";
import moment from 'moment'
import { Link } from "react-router-dom";

const scoreBadge = (score) =>
  score >= 8 ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
  : score >= 6 ? "bg-amber-500/15 text-amber-300 border border-amber-400/30"
  : "bg-red-500/15 text-red-300 border border-red-400/30";

const difficultyBadge = (difficulty) => {
  switch (difficulty) {
    case "Easy":
      return "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30";
    case "Medium":
      return "bg-amber-500/15 text-amber-300 border border-amber-400/30";
    case "Hard":
      return "bg-rose-500/15 text-rose-300 border border-rose-400/30";
  }
};

export default function InterviewHistoryTable() {
  const {allInterviews} = useContext(UserProvider)
  const latestInterviews = allInterviews?.slice(-5).reverse() || []

  return (
  <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md text-slate-100">

    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
      .iht-font-display { font-family: 'Space Grotesk', sans-serif; }
      .iht-font-body { font-family: 'Inter', sans-serif; }
      .iht-font-mono { font-family: 'JetBrains Mono', monospace; }

      .iht-row {
        transition: background-color 0.2s ease;
      }
      .iht-row:hover {
        background: rgba(45,212,191,0.05);
      }

      .iht-view-link {
        transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
      }
      .iht-view-link:hover {
        transform: translateX(2px);
      }
    `}</style>

    <div className="overflow-x-auto">

      <table className="w-full iht-font-body">

        <thead className="sticky top-0 bg-white/[0.04] border-b border-white/10">

          <tr className="text-xs uppercase tracking-wider text-slate-400">

            <th className="px-5 py-4 text-left font-semibold">#</th>

            <th className="px-5 py-4 text-left font-semibold">
              Tech Stack
            </th>

            <th className="px-5 py-4 text-left font-semibold">
              Difficulty
            </th>

            <th className="px-5 py-4 text-left font-semibold">
              Date
            </th>

            <th className="px-5 py-4 text-center font-semibold">
              Technical
            </th>

            <th className="px-5 py-4 text-center font-semibold">
              Communication
            </th>

            <th className="px-5 py-4 text-center font-semibold">
              Duration
            </th>

            <th className="px-5 py-4 text-center font-semibold">
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {latestInterviews.map((interview, i) => (

            <tr
              key={interview._id}
              className="iht-row border-b border-white/5"
            >

              <td className="px-5 py-4 text-slate-500 font-medium iht-font-mono">
                {i + 1}
              </td>

              <td className="px-5 py-4">

                <div className="font-semibold text-white iht-font-display">
                  {interview.stack}
                </div>

              </td>

              <td className="px-5 py-4">

                <span
                  className={`inline-flex rounded-lg px-3 py-1 text-xs font-semibold ${difficultyBadge(
                    interview.difficultyLevel
                  )}`}
                >
                  {interview.difficultyLevel}
                </span>

              </td>

              <td className="px-5 py-4 text-slate-400 iht-font-mono text-sm">

                {moment(interview.startedAt).format("DD MMM YYYY")}

              </td>

              <td className="px-5 py-4 text-center">

                <span
                  className={`inline-flex rounded-lg px-3 py-1 text-xs font-semibold iht-font-mono ${scoreBadge(
                    interview.technicalScore
                  )}`}
                >
                  {interview.technicalScore}/10
                </span>

              </td>

              <td className="px-5 py-4 text-center">

                <span
                  className={`inline-flex rounded-lg px-3 py-1 text-xs font-semibold iht-font-mono ${scoreBadge(
                    interview.communicationScore * 2
                  )}`}
                >
                  {interview.communicationScore}/5
                </span>

              </td>

              <td className="px-5 py-4 text-center text-slate-400 iht-font-mono text-sm">

                {interview.duration} min

              </td>

              <td className="px-5 py-4 text-center">

                <Link
                to={`/history/${interview._id}`}
                className="iht-view-link inline-flex items-center justify-center gap-2 rounded-lg border border-teal-400/30 bg-teal-400/10 px-4 py-2 text-sm font-medium text-teal-300 hover:bg-teal-400 hover:text-[#0F1417] cursor-pointer no-underline"
                >
                View

                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
);
}