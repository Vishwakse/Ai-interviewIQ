import React, { useContext } from "react";
import { UserProvider } from "../components/ContextProvider";
import { useParams } from "react-router-dom";
import moment from "moment";

function InterviewById() {

  const { allInterviews } = useContext(UserProvider);

  const { id } = useParams();

  const interview = allInterviews?.find(
    (item) => item._id === id
  );

  const pageStyles = (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
      .ibid-font-display { font-family: 'Space Grotesk', sans-serif; }
      .ibid-font-body { font-family: 'Inter', sans-serif; }
      .ibid-font-mono { font-family: 'JetBrains Mono', monospace; }

      .ibid-backdrop {
        position: fixed;
        inset: 0;
        background:
          radial-gradient(50% 40% at 15% 0%, rgba(45,212,191,0.12), transparent 60%),
          radial-gradient(40% 35% at 90% 15%, rgba(56,189,248,0.08), transparent 60%),
          #0F1417;
        z-index: 0;
      }

      .ibid-card {
        background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
        border: 1px solid rgba(255,255,255,0.08);
        backdrop-filter: blur(10px);
      }
    `}</style>
  )

  if (!interview) {
    return (
      <div className="min-h-screen relative flex items-center justify-center text-slate-400 text-xl bg-[#0F1417] ibid-font-body">
        {pageStyles}
        <div className="ibid-backdrop"></div>
        <span className="relative z-10">Interview not found.</span>
      </div>
    );
  }

  const duration = moment(interview.endedAt).diff(
    moment(interview.startedAt),
    "minutes"
  );

  function scoreColor(score) {
    if (score >= 8) return "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30";

    if (score >= 6) return "bg-amber-500/15 text-amber-300 border border-amber-400/30";

    return "bg-red-500/15 text-red-300 border border-red-400/30";
  }

  return (
    <div className="min-h-screen relative bg-[#0F1417] p-6 text-slate-100 ibid-font-body">
      {pageStyles}
      <div className="ibid-backdrop"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Header */}

        <div className="ibid-card rounded-2xl p-6 mb-6">

          <div className="flex justify-between items-center flex-wrap gap-4">

            <div>

              <p className="uppercase tracking-[0.2em] text-[11px] text-teal-300/70 font-semibold mb-1">
                Session Report
              </p>

              <h1 className="ibid-font-display text-3xl font-bold text-white">
                Interview Report
              </h1>

              <p className="text-slate-400 mt-2">
                {interview.stack}
              </p>

            </div>

            <span className="bg-teal-500/15 text-teal-300 border border-teal-400/30 px-4 py-2 rounded-full font-medium">
              {interview.difficultyLevel}
            </span>

          </div>

        </div>

        {/* Summary */}

        <div className="grid md:grid-cols-4 gap-5 mb-6">

          <div className="ibid-card rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Technical Score
            </p>

            <span className={`mt-3 inline-block px-3 py-2 rounded-lg font-semibold ibid-font-mono ${scoreColor(interview.technicalScore)}`}>
              {interview.technicalScore}/10
            </span>

          </div>

          <div className="ibid-card rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Communication
            </p>

            <span className={`mt-3 inline-block px-3 py-2 rounded-lg font-semibold ibid-font-mono ${scoreColor(interview.communicationScore * 2)}`}>
              {interview.communicationScore}/5
            </span>

          </div>

          <div className="ibid-card rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Duration
            </p>

            <h2 className="ibid-font-mono text-2xl font-bold text-white mt-2">
              {duration} min
            </h2>

          </div>

          <div className="ibid-card rounded-2xl p-5">

            <p className="text-slate-400 text-sm">
              Date
            </p>

            <h2 className="ibid-font-mono text-xl font-bold text-white mt-2">
              {moment(interview.startedAt).format("DD MMM YYYY")}
            </h2>

          </div>

        </div>

        {/* Strong & Weak */}

        <div className="grid lg:grid-cols-2 gap-6 mb-6">

          <div className="ibid-card rounded-2xl border-emerald-400/20 p-6">

            <h2 className="ibid-font-display text-xl font-semibold text-emerald-300 mb-5">
              Strong Areas
            </h2>

            <div className="flex flex-wrap gap-3">

              {interview.strongAreas.length ? (
                interview.strongAreas.map((item, index) => (

                  <span
                    key={index}
                    className="bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 px-4 py-2 rounded-full text-sm"
                  >
                    {item}
                  </span>

                ))
              ) : (
                <p className="text-slate-500">
                  No strong areas detected.
                </p>
              )}

            </div>

          </div>

          <div className="ibid-card rounded-2xl border-red-400/20 p-6">

            <h2 className="ibid-font-display text-xl font-semibold text-red-300 mb-5">
              Weak Areas
            </h2>

            <div className="flex flex-wrap gap-3">

              {interview.weakAreas.length ? (
                interview.weakAreas.map((item, index) => (

                  <span
                    key={index}
                    className="bg-red-500/15 text-red-300 border border-red-400/30 px-4 py-2 rounded-full text-sm"
                  >
                    {item}
                  </span>

                ))
              ) : (
                <p className="text-slate-500">
                  No weak areas detected.
                </p>
              )}

            </div>

          </div>

        </div>

        {/* AI Feedback */}

        <div className="ibid-card rounded-2xl p-6 mb-6">

          <h2 className="ibid-font-display text-xl font-semibold text-white mb-4">
            AI Feedback
          </h2>

          <p className="text-slate-300 leading-8">
            {interview.feedback}
          </p>

        </div>

        {/* Conversation */}

        <div className="ibid-card rounded-2xl p-6">

          <h2 className="ibid-font-display text-xl font-semibold text-white mb-6">
            Interview Conversation
          </h2>

          <div className="space-y-5">

            {interview.conversation?.filter((message) => message.role !== "system")
            .map((message, index) => (

              <div
                key={index}
                className={`flex ${
                  message.role === "assistant"
                    ? "justify-start"
                    : "justify-end"
                }`}
              >

                <div
                  className={`max-w-3xl rounded-2xl px-5 py-4 ${
                    message.role === "assistant"
                      ? "bg-white/5 border border-white/10 text-slate-200"
                      : "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                  }`}
                >

                  <p className="text-sm font-semibold mb-2 ibid-font-body">
                    {message.role === "assistant"
                      ? "AI Interviewer"
                      : "You"}
                  </p>

                  <p className="leading-7 whitespace-pre-wrap">
                    {message.content}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default InterviewById;