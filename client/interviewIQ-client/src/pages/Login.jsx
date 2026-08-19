import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function Login() {
  const [userCredentials, setUserCredentials] = useState({ email: "", password: "" })
  const navigate = useNavigate()

  function updateLoginFormData(e) {
    const { name, value } = e.target
    setUserCredentials({ ...userCredentials, [name]: value })
  }

  async function login(e) {
    e.preventDefault()
    try {
      const data = await axios.post("http://localhost:4000/auth/login", userCredentials)
      localStorage.setItem("token", data.data.token)
      localStorage.setItem("user", JSON.stringify(data.data.userDetails))
      navigate("/")
    } catch (err) {
      toast.error(err.response?.data?.message || err.message)
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#0F1417] overflow-hidden">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        .login-font-display { font-family: 'Space Grotesk', sans-serif; }
        .login-font-body { font-family: 'Inter', sans-serif; }

        .login-hero-bg {
          background:
            radial-gradient(60% 60% at 80% 10%, rgba(153,246,228,0.35), transparent 55%),
            linear-gradient(135deg, #0e7490, #0f766e 55%, #134e4a);
        }

        .login-panel {
          background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(24px);
        }

        .login-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.12);
          color: #f1f5f9;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .login-input::placeholder { color: rgba(148,163,184,0.55); }
        .login-input:focus {
          border-color: #2dd4bf;
          background: rgba(255,255,255,0.06);
          box-shadow: 0 0 0 4px rgba(45,212,191,0.2);
        }

        .login-submit {
          background: linear-gradient(90deg, #0e7490, #2dd4bf);
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .login-submit:hover { transform: scale(1.02); filter: brightness(1.08); }
      `}</style>

      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden login-hero-bg">
        <div className="relative z-10 flex flex-col justify-center items-center w-full px-16 py-20 text-center login-font-body">
          <div className="flex items-center gap-5 mb-10">
            <div className="w-16 h-16 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/20 flex items-center justify-center text-3xl">🤖</div>
            <div><h1 className="login-font-display text-5xl font-extrabold text-white">AI InterviewIQ</h1><p className="text-teal-50/80 mt-2">AI Powered Interview Platform</p></div>
          </div>
          <h2 className="login-font-display text-5xl font-bold text-white">Welcome Back</h2>
          <p className="mt-6 text-teal-50/80 max-w-lg">Continue practicing technical interviews with your AI interviewer.</p>
        </div></div>
      <div className="w-full lg:w-1/2 flex justify-center items-center px-6 py-10">
        <div className="w-full max-w-md login-panel rounded-[32px] shadow-2xl p-8">
          <h1 className="login-font-display text-4xl font-bold text-white text-center">Sign In</h1>
          <p className="text-center text-slate-400 mt-2 mb-8 login-font-body">Welcome back to AI InterviewIQ</p>
          <form onSubmit={login} className="space-y-6 login-font-body">
            <label className="block text-slate-300">Email</label>
            <input type="email" name="email" value={userCredentials.email} onChange={updateLoginFormData} required placeholder="Enter your email" className="login-input w-full rounded-2xl px-5 py-3 outline-none" />
            <label className="block text-slate-300">Password</label>
            <input type="password" name="password" value={userCredentials.password} onChange={updateLoginFormData} required placeholder="Enter your password" className="login-input w-full rounded-2xl px-5 py-3 outline-none" />
            <div className="flex justify-end"><button type="button" className="text-teal-300 hover:text-teal-200">Forgot Password?</button></div>
            <input type="submit" value="Sign In" className="login-submit w-full rounded-2xl py-4 text-white font-semibold cursor-pointer" />
          </form>
          <div className="my-7 flex items-center"><div className="flex-1 h-px bg-white/10"></div><span className="px-4 text-slate-500 login-font-body">OR</span><div className="flex-1 h-px bg-white/10"></div></div>
          <p className="text-center text-slate-400 login-font-body">Don't have an account? <Link to="/signup" className="text-teal-300 font-semibold hover:text-teal-200">Create Account</Link></p>
        </div>
        </div>
        </div>);
}
export default Login;