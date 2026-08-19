import React, { useState } from "react";
import {
  techStackItems,
  difficultyLevel,
  experience,
  duration,
} from "../utils/setupItems";
import { useNavigate } from "react-router-dom";

function InterviewSetup() {

  const navigate = useNavigate();

  const [setup, setSetup] = useState({
    stack: "",
    experience: "",
    difficulty: "",
    duration: "",
  });

  function updateSetup(key, value) {
    setSetup((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function startInterview() {

    if (
      !setup.stack ||
      !setup.experience ||
      !setup.difficulty ||
      !setup.duration
    ) {
      return;
    }

    navigate("/interview/live", {
      state: setup,
    });
  }

  const optionClass = (isSelected) =>
    `rounded-xl border p-4 font-medium transition-all duration-300 cursor-pointer setup-font-body
      ${
        isSelected
          ? "setup-option-active"
          : "bg-white/[0.02] border-white/10 text-slate-300 hover:bg-teal-400/5 hover:border-teal-400/30"
      }`

  return (
    <div className="min-h-screen relative bg-[#0F1417] py-10 px-6 text-slate-100">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
        .setup-font-display { font-family: 'Space Grotesk', sans-serif; }
        .setup-font-body { font-family: 'Inter', sans-serif; }

        .setup-backdrop {
          position: fixed;
          inset: 0;
          background:
            radial-gradient(50% 40% at 50% 0%, rgba(45,212,191,0.12), transparent 60%),
            #0F1417;
          z-index: 0;
        }

        .setup-card {
          background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(10px);
        }

        .setup-option-active {
          background: linear-gradient(90deg, #0e7490, #2dd4bf);
          color: white;
          border-color: transparent;
          box-shadow: 0 8px 20px -8px rgba(45,212,191,0.5);
        }

        .setup-submit {
          background: linear-gradient(90deg, #0e7490, #2dd4bf);
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .setup-submit:hover:not(:disabled) { transform: scale(1.03); filter: brightness(1.08); }
        .setup-submit:disabled {
          background: rgba(255,255,255,0.06);
          color: rgba(148,163,184,0.6);
          cursor: not-allowed;
        }
      `}</style>

      <div className="setup-backdrop"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-10">

          <p className="uppercase tracking-[0.2em] text-[11px] text-teal-300/70 font-semibold mb-2 setup-font-body">
            New Session
          </p>

          <h1 className="setup-font-display text-4xl font-bold text-white">
            AI Interview Setup
          </h1>

          <p className="text-slate-400 mt-3 setup-font-body">
            Configure your interview before getting started.
          </p>

        </div>

        {/* Tech Stack */}

        <div className="setup-card rounded-2xl p-6 mb-6">

          <h2 className="setup-font-display text-xl font-semibold text-white mb-5">
            Choose Tech Stack
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

            {techStackItems.map((item) => (

              <button
                key={item.value}
                onClick={() => updateSetup("stack", item.value)}
                className={optionClass(setup.stack === item.value)}
              >
                {item.label}
              </button>

            ))}

          </div>

        </div>

        {/* Experience */}

        <div className="setup-card rounded-2xl p-6 mb-6">

          <h2 className="setup-font-display text-xl font-semibold text-white mb-5">
            Experience Level
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

            {experience.map((item) => (

              <button
                key={item.value}
                onClick={() => updateSetup("experience", item.value)}
                className={optionClass(setup.experience === item.value)}
              >
                {item.label}
              </button>

            ))}

          </div>

        </div>

        {/* Difficulty */}

        <div className="setup-card rounded-2xl p-6 mb-6">

          <h2 className="setup-font-display text-xl font-semibold text-white mb-5">
            Difficulty Level
          </h2>

          <div className="grid grid-cols-3 gap-4">

            {difficultyLevel.map((item) => (

              <button
                key={item.value}
                onClick={() => updateSetup("difficulty", item.value)}
                className={optionClass(setup.difficulty === item.value)}
              >
                {item.label}
              </button>

            ))}

          </div>

        </div>

        {/* Duration */}

        <div className="setup-card rounded-2xl p-6 mb-8">

          <h2 className="setup-font-display text-xl font-semibold text-white mb-5">
            Interview Duration
          </h2>

          <div className="grid grid-cols-4 gap-4">

            {duration.map((item) => (

              <button
                key={item.value}
                onClick={() => updateSetup("duration", item.value)}
                className={optionClass(setup.duration === item.value)}
              >
                {item.label}
              </button>

            ))}

          </div>

        </div>

        {/* Summary */}

        <div className="setup-card rounded-2xl p-6 mb-8">

          <h2 className="setup-font-display text-xl font-semibold text-white mb-5">
            Interview Summary
          </h2>

          <div className="grid md:grid-cols-2 gap-5 setup-font-body">

            <div>
              <p className="text-slate-400">Tech Stack</p>
              <p className="font-semibold text-white">
                {setup.stack || "-"}
              </p>
            </div>

            <div>
              <p className="text-slate-400">Experience</p>
              <p className="font-semibold text-white">
                {setup.experience || "-"}
              </p>
            </div>

            <div>
              <p className="text-slate-400">Difficulty</p>
              <p className="font-semibold text-white">
                {setup.difficulty || "-"}
              </p>
            </div>

            <div>
              <p className="text-slate-400">Duration</p>
              <p className="font-semibold text-white">
                {setup.duration
                  ? `${setup.duration} Minutes`
                  : "-"}
              </p>
            </div>

          </div>

        </div>

        {/* Button */}

        <div className="flex justify-center">

          <button
            disabled={
              !setup.stack ||
              !setup.experience ||
              !setup.difficulty ||
              !setup.duration
            }
            onClick={startInterview}
            className="setup-submit px-10 py-4 rounded-xl text-white font-semibold text-lg setup-font-body"
          >
            Start AI Interview
          </button>

        </div>

      </div>

    </div>
  );
}

export default InterviewSetup;