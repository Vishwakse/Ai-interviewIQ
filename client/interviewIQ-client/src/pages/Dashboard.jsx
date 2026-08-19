import React from "react";
import TechnicalScoreChart from "../components/TechnicalScoreChart";
import SkillsChart from "../components/SkillsChart";
import InterviewHistoryTable from "../components/InterviewHistoryTable";
import { UserProvider } from "../components/ContextProvider";
import { Link } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import { useContext } from "react";

function Dashboard() {

  const { allInterviews } = useContext(UserProvider);

  const totalInterviews = allInterviews?.length || 0;

  const averageTechnicalScore =
    totalInterviews > 0
      ? (
          allInterviews.reduce(
            (sum, interview) => sum + interview.technicalScore,
            0
          ) / totalInterviews
        ).toFixed(1)
      : 0;

  const averageCommunicationScore =
    totalInterviews > 0
      ? (
          allInterviews.reduce(
            (sum, interview) => sum + interview.communicationScore,
            0
          ) / totalInterviews
        ).toFixed(1)
      : 0;

  const excellentInterviews =
    allInterviews?.filter(
      (interview) => interview.technicalScore >= 8
    ).length || 0;

  const successRate =
    totalInterviews > 0
      ? Math.round((excellentInterviews / totalInterviews) * 100)
      : 0;

  return (

<div className="min-h-screen relative bg-gray-100 text-gray-900 dark:bg-[#0F1417] dark:text-white transition-all duration-300 p-8">

<style>{`
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');

.db-font-display{
font-family:'Space Grotesk',sans-serif;
}

.db-font-body{
font-family:'Inter',sans-serif;
}

.db-font-mono{
font-family:'JetBrains Mono',monospace;
}

.db-backdrop{
position:fixed;
inset:0;
background:
radial-gradient(50% 40% at 10% 0%,rgba(45,212,191,.12),transparent 60%),
radial-gradient(40% 35% at 95% 20%,rgba(56,189,248,.08),transparent 60%);
z-index:0;
}

.db-card-hover{
transition:.3s;
}

.db-card-hover:hover{
transform:translateY(-5px);
}

.db-cta{
background:linear-gradient(90deg,#0e7490,#2dd4bf);
}

.db-recommend-panel{
background:linear-gradient(90deg,#0e7490,#0f766e);
}
`}</style>

<div className="db-backdrop"></div>

<div className="relative z-10">

<div className="flex justify-between items-center mb-10">

<div>

<p className="uppercase tracking-[0.25em] text-teal-400">
Dashboard
</p>

<h1 className="text-5xl font-bold db-font-display">
Welcome Back 👋
</h1>

<p className="mt-4 text-gray-600 dark:text-slate-400">
Track your interview performance and improve every day.
</p>

</div>

<div className="flex gap-4">

<ThemeToggle/>

<Link
to="/interview/setup"
className="db-cta px-6 py-3 rounded-xl text-white no-underline"
>

🚀 Start Interview

</Link>

</div>

</div>
{/* ================= Statistics ================= */}

<div className="grid grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

  {/* Total Interviews */}

  <div className="rounded-3xl p-6 shadow-lg transition-all duration-300 bg-white border border-gray-200 hover:shadow-2xl dark:bg-slate-900 dark:border-slate-700 db-card-hover">

    <h2 className="db-font-mono text-4xl font-bold text-teal-500 dark:text-teal-300">
      {totalInterviews}
    </h2>

    <p className="mt-3 text-gray-600 dark:text-slate-400 db-font-body">
      Total Interviews
    </p>

  </div>

  {/* Technical */}

  <div className="rounded-3xl p-6 shadow-lg transition-all duration-300 bg-white border border-gray-200 hover:shadow-2xl dark:bg-slate-900 dark:border-slate-700 db-card-hover">

    <h2 className="db-font-mono text-4xl font-bold text-emerald-500 dark:text-emerald-400">
      {averageTechnicalScore}
    </h2>

    <p className="mt-3 text-gray-600 dark:text-slate-400 db-font-body">
      Avg Technical Score
    </p>

  </div>

  {/* Communication */}

  <div className="rounded-3xl p-6 shadow-lg transition-all duration-300 bg-white border border-gray-200 hover:shadow-2xl dark:bg-slate-900 dark:border-slate-700 db-card-hover">

    <h2 className="db-font-mono text-4xl font-bold text-amber-500 dark:text-amber-400">
      {averageCommunicationScore}
    </h2>

    <p className="mt-3 text-gray-600 dark:text-slate-400 db-font-body">
      Avg Communication
    </p>

  </div>

  {/* Success */}

  <div className="rounded-3xl p-6 shadow-lg transition-all duration-300 bg-white border border-gray-200 hover:shadow-2xl dark:bg-slate-900 dark:border-slate-700 db-card-hover">

    <h2 className="db-font-mono text-4xl font-bold text-violet-500 dark:text-violet-400">
      {successRate}%
    </h2>

    <p className="mt-3 text-gray-600 dark:text-slate-400 db-font-body">
      Success Rate
    </p>

  </div>

</div>
<div className="p-4 bg-white dark:bg-black text-black dark:text-white rounded-xl">
  Theme Test
</div>

{/* ================= Charts ================= */}

<div className="grid lg:grid-cols-2 gap-8 mb-10">

  {/* Technical Chart */}

  <div className="rounded-3xl p-6 shadow-lg bg-white border border-gray-200 dark:bg-slate-900 dark:border-slate-700">

    <h2 className="db-font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">
      📈 Technical Performance
    </h2>

    <p className="text-gray-600 dark:text-slate-400 mb-6 db-font-body">
      Track your technical interview scores over time.
    </p>

    <TechnicalScoreChart />

  </div>

  {/* Skills Chart */}

  <div className="rounded-3xl p-6 shadow-lg bg-white border border-gray-200 dark:bg-slate-900 dark:border-slate-700">

    <h2 className="db-font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">
      🧠 Skills Distribution
    </h2>

    <p className="text-gray-600 dark:text-slate-400 mb-6 db-font-body">
      Analyze your strongest and weakest technical skills.
    </p>

    <SkillsChart />

  </div>

</div>
{/* ================= AI Recommendations ================= */}

<div className="rounded-3xl p-8 mb-10 shadow-xl bg-gradient-to-r from-cyan-600 to-teal-600">

  <h2 className="db-font-display text-3xl font-bold text-white mb-8">
    💡 AI Recommendations
  </h2>

  <div className="grid md:grid-cols-2 gap-6">

    {/* Card 1 */}

    <div className="rounded-2xl p-6 transition-all duration-300 bg-white border border-gray-200 hover:scale-105 hover:shadow-xl dark:bg-white/10 dark:border-white/10">

      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
        🎯 Improve Problem Solving
      </h3>

      <p className="text-gray-700 dark:text-slate-200">
        Explain your thought process before writing code. Recruiters evaluate your reasoning as much as your final solution.
      </p>

    </div>

    {/* Card 2 */}

    <div className="rounded-2xl p-6 transition-all duration-300 bg-white border border-gray-200 hover:scale-105 hover:shadow-xl dark:bg-white/10 dark:border-white/10">

      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
        🗣 Improve Communication
      </h3>

      <p className="text-gray-700 dark:text-slate-200">
        Speak confidently, keep your answers structured, and avoid rushing through explanations.
      </p>

    </div>

    {/* Card 3 */}

    <div className="rounded-2xl p-6 transition-all duration-300 bg-white border border-gray-200 hover:scale-105 hover:shadow-xl dark:bg-white/10 dark:border-white/10">

      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
        📚 Practice Consistently
      </h3>

      <p className="text-gray-700 dark:text-slate-200">
        Complete two or three mock interviews every week to improve confidence and consistency.
      </p>

    </div>

    {/* Card 4 */}

    <div className="rounded-2xl p-6 transition-all duration-300 bg-white border border-gray-200 hover:scale-105 hover:shadow-xl dark:bg-white/10 dark:border-white/10">

      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
        🚀 Career Tip
      </h3>

      <p className="text-gray-700 dark:text-slate-200">
        Review your interview history regularly and focus on the topics where your scores are lowest.
      </p>

    </div>

  </div>

</div>

{/* ================= Quick Actions ================= */}

<div className="grid md:grid-cols-3 gap-6 mb-10">

  {/* Start Interview */}

  <Link
    to="/interview/setup"
    className="rounded-3xl p-6 shadow-lg transition-all duration-300 bg-white border border-gray-200 hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-900 dark:border-slate-700 no-underline"
  >

    <div className="text-5xl mb-4">🎤</div>

    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
      Start Interview
    </h2>

    <p className="mt-2 text-gray-600 dark:text-slate-400">
      Begin a new AI-powered mock interview.
    </p>

  </Link>

  {/* History */}

  <Link
    to="/history"
    className="rounded-3xl p-6 shadow-lg transition-all duration-300 bg-white border border-gray-200 hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-900 dark:border-slate-700 no-underline"
  >

    <div className="text-5xl mb-4">📚</div>

    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
      Interview History
    </h2>

    <p className="mt-2 text-gray-600 dark:text-slate-400">
      Review your previous interview sessions.
    </p>

  </Link>

  {/* Profile */}

  <Link
    to="/profile"
    className="rounded-3xl p-6 shadow-lg transition-all duration-300 bg-white border border-gray-200 hover:-translate-y-2 hover:shadow-2xl dark:bg-slate-900 dark:border-slate-700 no-underline"
  >

    <div className="text-5xl mb-4">👤</div>

    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
      My Profile
    </h2>

    <p className="mt-2 text-gray-600 dark:text-slate-400">
      Update your personal details and preferences.
    </p>

  </Link>

</div>
{/* ================= Interview History ================= */}

<div className="rounded-3xl p-6 shadow-lg bg-white border border-gray-200 dark:bg-slate-900 dark:border-slate-700 mb-10">

  <div className="flex justify-between items-center mb-6">

    <div>

      <h2 className="db-font-display text-2xl font-bold text-gray-900 dark:text-white">
        📚 Recent Interview History
      </h2>

      <p className="mt-2 text-gray-600 dark:text-slate-400 db-font-body">
        View all your previous interview sessions.
      </p>

    </div>

    <Link
      to="/history"
      className="font-semibold text-teal-600 hover:text-teal-700 dark:text-teal-300 dark:hover:text-teal-200 no-underline"
    >
      View All →
    </Link>

  </div>

  <InterviewHistoryTable />

</div>

{/* ================= Footer ================= */}

<footer className="border-t border-gray-300 dark:border-slate-700 pt-8 pb-2">

  <div className="text-center">

    <h2 className="db-font-display text-3xl font-bold bg-gradient-to-r from-cyan-500 to-teal-500 bg-clip-text text-transparent">
      AI InterviewIQ
    </h2>

    <p className="mt-3 text-gray-600 dark:text-slate-400">
      Practice • Learn • Improve • Get Hired 🚀
    </p>

  </div>

</footer>

</div>

</div>

);
}

export default Dashboard;