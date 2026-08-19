import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate()
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  return (
   <div className="min-h-screen relative bg-[#0F1417] text-white">

  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
    .home-font-display { font-family: 'Space Grotesk', sans-serif; }
    .home-font-body { font-family: 'Inter', sans-serif; }

    .home-backdrop {
      position: fixed;
      inset: 0;
      background:
        radial-gradient(55% 45% at 20% 0%, rgba(45,212,191,0.14), transparent 60%),
        radial-gradient(45% 40% at 85% 15%, rgba(56,189,248,0.09), transparent 60%),
        #0F1417;
      z-index: 0;
    }

    .home-card {
      background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
      border: 1px solid rgba(255,255,255,0.08);
      backdrop-filter: blur(10px);
    }

    .home-cta {
      background: linear-gradient(90deg, #0e7490, #2dd4bf);
      transition: transform 0.2s ease, filter 0.2s ease;
    }
    .home-cta:hover { transform: scale(1.05); filter: brightness(1.08); }

    .home-feature-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    }
    .home-feature-card:hover {
      transform: translateY(-8px);
      border-color: rgba(45,212,191,0.35);
      box-shadow: 0 25px 45px -20px rgba(45,212,191,0.25);
    }

    .home-tips-panel {
      background:
        radial-gradient(60% 100% at 10% 0%, rgba(153,246,228,0.18), transparent 60%),
        linear-gradient(90deg, #0e7490, #0f766e);
    }
  `}</style>

  <div className="home-backdrop"></div>

  <div className="relative z-10">

  {/* ===================== Navbar ===================== */}

  <nav className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">

    <div>
      <h1 className="home-font-display text-4xl font-extrabold bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
        AI InterviewIQ
      </h1>
    </div>

    <div className="flex items-center gap-4 home-font-body">

      {!isLoggedIn ? (
        <>
          <button
            className="px-6 py-3 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 cursor-pointer"
            onClick={() => navigate("login")}
          >
            Login
          </button>

          <button
            className="home-cta px-6 py-3 rounded-2xl font-semibold shadow-xl cursor-pointer text-white"
            onClick={() => navigate("signup")}
          >
            Sign Up
          </button>
        </>
      ) : (
        <>
          <button
            className="px-6 py-3 rounded-2xl border border-teal-400/40 text-teal-300 hover:bg-teal-500/10 transition-all duration-300 cursor-pointer"
            onClick={() => navigate("dashboard")}
          >
            Go to Dashboard
          </button>

          <button
            className="home-cta px-6 py-3 rounded-2xl font-semibold shadow-xl cursor-pointer text-white"
            onClick={() => navigate("interview/setup")}
          >
            New Interview
          </button>
        </>
      )}

    </div>

  </nav>

  {/* ===================== Hero ===================== */}

  <section className="max-w-7xl mx-auto px-8 py-12 home-font-body">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* Left */}

      <div>

        <span className="inline-block px-5 py-2 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-sm font-semibold mb-6">
          🚀 AI Powered Interview Preparation
        </span>

        <h1 className="home-font-display text-6xl font-extrabold leading-tight">
  Master Every
  <span className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
    {" "}Technical Interview
  </span>
  <br />
  Before the Real One.
</h1>

<p className="text-slate-300 text-xl mt-8 leading-9">
  Practice live AI interviews, answer real-world technical questions,
  receive instant feedback, and track your progress—all in one platform.
</p>

        <div className="mt-10 flex flex-wrap gap-4">

          <span className="bg-white/5 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full text-slate-200">
            🎤 Voice Interview
          </span>

          <span className="bg-white/5 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full text-slate-200">
            🤖 AI Feedback
          </span>

          <span className="bg-white/5 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full text-slate-200">
            📊 Analytics
          </span>

          <span className="bg-white/5 border border-white/10 backdrop-blur-xl px-5 py-3 rounded-full text-slate-200">
            📚 Interview History
          </span>

        </div>

      </div>

      {/* Right */}

      <div className="flex justify-center">

        <div className="home-card rounded-3xl p-8 w-full max-w-md shadow-2xl hover:scale-105 transition-all duration-300">

          <div className="flex justify-center mb-6">

            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 flex items-center justify-center text-7xl shadow-2xl">
              🤖
            </div>

          </div>

          <h2 className="home-font-display text-3xl font-bold text-center">
            AI InterviewIQ
          </h2>

          <p className="text-center text-slate-400 mt-3">
            Your Personal AI Interview Coach
          </p>

          <div className="mt-10 space-y-5">

            {[
              "AI Powered Technical Interviews",
              "Speech Recognition",
              "Personalized AI Feedback",
              "Performance Analytics",
              "Interview History",
              "Roadmap Generation",
            ].map((item, index) => (

              <div key={index} className="flex items-center gap-4">

                <div className="w-3 h-3 rounded-full bg-teal-400"></div>

                <span className="text-slate-200">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  </section>

  {/* ===================== Statistics ===================== */}

  <section className="max-w-7xl mx-auto px-8 py-10 home-font-body">

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

      <div className="home-card rounded-3xl p-8 text-center">
        <h2 className="home-font-display text-4xl font-bold text-teal-300">10K+</h2>
        <p className="text-slate-400 mt-3">
          Interviews Conducted
        </p>
      </div>

      <div className="home-card rounded-3xl p-8 text-center">
        <h2 className="home-font-display text-4xl font-bold text-teal-300">95%</h2>
        <p className="text-slate-400 mt-3">
          Success Rate
        </p>
      </div>

      <div className="home-card rounded-3xl p-8 text-center">
        <h2 className="home-font-display text-4xl font-bold text-teal-300">24/7</h2>
        <p className="text-slate-400 mt-3">
          AI Availability
        </p>
      </div>

      <div className="home-card rounded-3xl p-8 text-center">
        <h2 className="home-font-display text-4xl font-bold text-teal-300">50+</h2>
        <p className="text-slate-400 mt-3">
          Technology Stacks
        </p>
      </div>

    </div>

  </section>

       {/* ===================== Why Choose Us ===================== */}

  <section className="max-w-7xl mx-auto px-8 py-24 home-font-body">

    <h2 className="home-font-display text-5xl font-extrabold text-center mb-4">
      Why Choose
      <span className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
        {" "}AI InterviewIQ?
      </span>
    </h2>

    <p className="text-center text-slate-400 max-w-2xl mx-auto mt-5 mb-16">
      Everything you need to prepare for technical interviews,
      improve your communication, and land your dream job.
    </p>

    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

      <div className="home-card home-feature-card rounded-3xl p-8">

        <div className="text-6xl mb-6">🎤</div>

        <h3 className="home-font-display text-2xl font-bold mb-4">
          Live AI Interview
        </h3>

        <p className="text-slate-300 leading-8">
          Experience realistic interview sessions with an AI interviewer that adapts questions based on your answers.
        </p>

      </div>

      <div className="home-card home-feature-card rounded-3xl p-8">

        <div className="text-6xl mb-6">🧠</div>

        <h3 className="home-font-display text-2xl font-bold mb-4">
          Instant AI Feedback
        </h3>

        <p className="text-slate-300 leading-8">
          Receive strengths, weaknesses, technical scores, communication analysis and personalized improvement suggestions.
        </p>

      </div>

      <div className="home-card home-feature-card rounded-3xl p-8">

        <div className="text-6xl mb-6">📊</div>

        <h3 className="home-font-display text-2xl font-bold mb-4">
          Analytics Dashboard
        </h3>

        <p className="text-slate-300 leading-8">
          Track interview history, compare scores, visualize your growth and identify areas that need improvement.
        </p>

      </div>

      <div className="home-card home-feature-card rounded-3xl p-8">

        <div className="text-6xl mb-6">📚</div>

        <h3 className="home-font-display text-2xl font-bold mb-4">
          Smart Roadmaps
        </h3>

        <p className="text-slate-300 leading-8">
          Generate AI-powered learning roadmaps based on your interview performance and weak areas.
        </p>

      </div>

    </div>

  </section>

  {/* ===================== AI Tips ===================== */}

  <section className="max-w-7xl mx-auto px-8 pb-24 home-font-body">

    <div className="home-tips-panel rounded-3xl p-10 shadow-2xl">

      <h2 className="home-font-display text-4xl font-bold mb-10">
        💡 AI Interview Tips
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-lg">
          ✅ Think before answering and structure your response.
        </div>

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-lg">
          ✅ Explain your approach instead of giving only the final answer.
        </div>

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-lg">
          ✅ Maintain confidence and speak clearly.
        </div>

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-lg">
          ✅ Practice consistently to improve your communication.
        </div>

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-lg">
          ✅ Learn from AI feedback after every interview.
        </div>

        <div className="bg-white/10 rounded-2xl p-5 backdrop-blur-lg">
          ✅ Review previous interview history before your next session.
        </div>

      </div>

    </div>

  </section>

  {/* ===================== CTA ===================== */}

  <section className="max-w-6xl mx-auto px-8 pb-24 home-font-body">

    <div className="home-card rounded-3xl p-12 text-center">

      <h2 className="home-font-display text-5xl font-bold mb-6">
        Ready to Crack Your Next Interview?
      </h2>

      <p className="text-slate-300 text-xl max-w-3xl mx-auto leading-9">

        Start practicing with AI today, receive detailed feedback,
        improve your technical knowledge, and build confidence before
        facing real interviews.

      </p>

      <div className="flex justify-center gap-6 mt-10 flex-wrap">

        {!isLoggedIn ? (

          <>
            <button
              onClick={() => navigate("signup")}
              className="home-cta px-8 py-4 rounded-2xl font-semibold text-lg shadow-xl cursor-pointer text-white"
            >
              Get Started Free
            </button>

            <button
              onClick={() => navigate("login")}
              className="px-8 py-4 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 transition duration-300 cursor-pointer"
            >
              Login
            </button>
          </>

        ) : (

          <button
            onClick={() => navigate("interview/setup")}
            className="home-cta px-8 py-4 rounded-2xl font-semibold text-lg shadow-xl cursor-pointer text-white"
          >
            Start New Interview
          </button>

        )}

      </div>

    </div>

  </section>

  {/* ===================== Footer ===================== */}

  <footer className="border-t border-white/10 py-10 home-font-body">

    <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-5">

      <div>

        <h2 className="home-font-display text-3xl font-bold bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
          AI InterviewIQ
        </h2>

        <p className="text-slate-400 mt-2">
          Practice • Improve • Succeed
        </p>

      </div>

      <div className="flex gap-6 text-slate-400 text-sm">

        <span>AI Interviews</span>

        <span>Analytics</span>

        <span>Feedback</span>

        <span>Roadmaps</span>

        <span>History</span>

      </div>

    </div>

  </footer>

  </div>

</div>
  );
}

export default Home;