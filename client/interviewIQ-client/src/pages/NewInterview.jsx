import React, { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { api } from '../api-s/interceptors'
import socket from '../interviewSocket'
import { startListening, stopListening, textToSpeech } from '../utils/speech'
import { INTERVIEW_STAGES } from '../constants'
import { useLocation, useNavigate } from 'react-router-dom'

function NewInterview() {
  const aiContentContainer = useRef()
  const navigate = useNavigate()
  const [userText,setUserText] = useState("")
  const [spokenText,setSpokenText] = useState("")
  const [question,setQuestion] = useState("")
  const [buttonText,setButtonText] = useState("Start Speaking")
  const [currentStage,setCurrentStage] = useState(INTERVIEW_STAGES.DID_NOT_ANSWER_YET)
  const [buttonStyle,setButtonStyle] = useState("bg-blue-400")
  const [isAiSpeaking,setIsAiSpeaking] = useState(false)
  const [timer,setTimer] = useState(5*60)
  const [isLastMinute,setIsLastMinute] = useState(false)
  const [isInterviewStarted,setIsInterviewStarted] = useState(false)
  const location = useLocation()
  const setup = location.state

  

  async function callingAi(e){
    e.preventDefault()

    if(!userText){
      toast.error("Enter prompt to ai")
      return 
    }

    try{
      const aiResponse = await api.post('/interview/liveInterview',{prompt:userText})
      console.log(aiResponse)
      aiContentContainer.current.innerText = aiResponse.data
    }catch(err){
      toast.error(err.message)
    }
  }

  function startInterview(){
    setIsInterviewStarted(true)
    socket.emit("start-interview",setup)
    socket.on("ai-question",(data)=>{
      console.log(data.question)
      setQuestion(data.question)
      if(data.question){
        textToSpeech(data.question,setIsAiSpeaking)
      }
    })
  }


  function handleStartButton(){

    if(currentStage == INTERVIEW_STAGES.DID_NOT_ANSWER_YET){
      startListening(setSpokenText)
      setButtonText("Stop")
      setCurrentStage(INTERVIEW_STAGES.ANSWERING)
      setButtonStyle("bg-amber-500 hover:bg-amber-600")
    }
    else if(currentStage == INTERVIEW_STAGES.ANSWERING){
      stopListening()
      setButtonText("Submit")
      setCurrentStage(INTERVIEW_STAGES.COMPLETED_ANSWERING)
      setButtonStyle("bg-green-600 hover:bg-green-700")
    }
    else if(currentStage == INTERVIEW_STAGES.COMPLETED_ANSWERING){
      socket.emit("submit-answer",{answer : spokenText})
      setSpokenText("")
      setButtonText("Start Speaking")
      setQuestion("")
      setCurrentStage(INTERVIEW_STAGES.DID_NOT_ANSWER_YET)
      setButtonStyle("bg-blue-600 hover:bg-blue-700")
    }
    
  }

  function endInterview(){
    socket.emit("end-conversation")
  }

  useEffect(()=>{
    socket.connect()
    socket.on("speak-feedback",(data)=>{
      if(data.feedback){
        textToSpeech(data.feedback,setIsAiSpeaking)
      }
    })

    return ()=>{
      socket.off("end-interview")
      socket.disconnect()
    }
  },[])

  useEffect(()=>{
    if (!setup) {
      navigate("/interview/setup");
    }
    if(setup){
      setTimer(setup.duration * 60)
      startInterview()
    }
    const interval = setInterval(()=>{
      setTimer((prev)=>{
        if(prev == 60){
          socket.emit("end-conversation")
          setIsLastMinute(true)
        }
        if(prev<=0){
          return 0
        }
        else{
          return prev-1
        }
      })
    },1000)



    return ()=>{
      clearInterval(interval)
    }
  },[])

  // Derived, display-only values — do not affect app behavior/state
  const totalSeconds = setup ? setup.duration * 60 : 5 * 60
  const timerPct = Math.max(0, Math.min(100, (timer / totalSeconds) * 100))
  const ringColor = isLastMinute ? "#ef4444" : "#2dd4bf"
  const ringCircumference = 2 * Math.PI * 26
  const ringOffset = ringCircumference - (timerPct / 100) * ringCircumference

  return (
  <div className="min-h-screen h-screen overflow-hidden relative bg-[#0F1417] text-slate-100 p-4 sm:p-6 font-[Inter,sans-serif]">

    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');

      .stage-font { font-family: 'Space Grotesk', sans-serif; }
      .mono-font { font-family: 'JetBrains Mono', monospace; }

      .stage-backdrop {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(60% 50% at 50% 8%, rgba(45,212,191,0.14), transparent 60%),
          radial-gradient(40% 35% at 85% 85%, rgba(56,189,248,0.09), transparent 60%),
          #0F1417;
        z-index: 0;
      }

      .grain-line {
        background-image: linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px);
        background-size: 100% 3px;
      }

      @keyframes ring-spin {
        from { transform: rotate(-90deg); }
        to { transform: rotate(-90deg); }
      }

      @keyframes speak-bar {
        0%, 100% { transform: scaleY(0.3); }
        50% { transform: scaleY(1); }
      }

      .speak-bars span {
        display: inline-block;
        width: 3px;
        margin: 0 2px;
        height: 18px;
        border-radius: 3px;
        background: #2dd4bf;
        animation: speak-bar 0.9s ease-in-out infinite;
        transform-origin: center;
      }
      .speak-bars span:nth-child(1) { animation-delay: 0s; }
      .speak-bars span:nth-child(2) { animation-delay: 0.15s; }
      .speak-bars span:nth-child(3) { animation-delay: 0.3s; }
      .speak-bars span:nth-child(4) { animation-delay: 0.45s; }
      .speak-bars span:nth-child(5) { animation-delay: 0.2s; }

      @keyframes pulse-ring {
        0% { transform: scale(1); opacity: 0.55; }
        100% { transform: scale(1.45); opacity: 0; }
      }
      .pulse-ring {
        animation: pulse-ring 1.8s cubic-bezier(0.2,0.6,0.4,1) infinite;
      }

      @keyframes orb-rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes orb-drift {
        0%, 100% { transform: translate(0, 0) scale(1); }
        50% { transform: translate(3%, -4%) scale(1.08); }
      }
      @keyframes orb-idle-breathe {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.03); }
      }

      .orb-core {
        background: radial-gradient(circle at 35% 30%, #99f6e4, #2dd4bf 45%, #0e7490 85%);
        animation: orb-idle-breathe 4s ease-in-out infinite;
      }
      .orb-core.speaking {
        animation: orb-idle-breathe 1.1s ease-in-out infinite;
      }
      .orb-swirl {
        position: absolute;
        inset: -6%;
        border-radius: 9999px;
        background: conic-gradient(from 0deg, transparent, rgba(153,246,228,0.5), transparent 35%);
        animation: orb-rotate 6s linear infinite;
        mix-blend-mode: screen;
      }
      .orb-swirl.speaking {
        animation-duration: 2.2s;
      }
      .orb-blob {
        position: absolute;
        inset: 12%;
        border-radius: 9999px;
        background: radial-gradient(circle at 65% 70%, rgba(45,212,191,0.55), transparent 60%);
        filter: blur(6px);
        animation: orb-drift 5s ease-in-out infinite;
      }

      @media (prefers-reduced-motion: reduce) {
        .orb-swirl, .orb-blob, .orb-core { animation: none !important; }
      }

      .stage-card {
        background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
        border: 1px solid rgba(255,255,255,0.08);
        backdrop-filter: blur(6px);
      }

      textarea.answer-field::placeholder {
        color: rgba(148,163,184,0.6);
      }

      textarea.answer-field:focus {
        box-shadow: 0 0 0 3px rgba(45,212,191,0.35);
      }

      .stage-btn {
        transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;
      }
      .stage-btn:hover { transform: translateY(-1px); filter: brightness(1.05); }
      .stage-btn:active { transform: translateY(0); }

      @media (prefers-reduced-motion: reduce) {
        .pulse-ring, .speak-bars span { animation: none !important; }
      }
    `}</style>

    <div className="stage-backdrop"></div>
    <div className="grain-line absolute inset-0 opacity-30 pointer-events-none z-0"></div>

    {/* Header */}
    <div className="relative z-10 max-w-6xl mx-auto flex justify-between items-center mb-6">

      <div>
        <p className="uppercase tracking-[0.2em] text-[11px] text-teal-300/70 font-semibold mb-1">
          Live Session
        </p>
        <h1 className="stage-font text-2xl sm:text-3xl font-bold text-white tracking-tight">
          AI Interview Session
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Practice interviews with AI InterviewIQ
        </p>
      </div>

      <div className="flex items-center gap-3">

        <div className="relative flex items-center gap-2 pl-2 pr-4 py-1.5 rounded-full stage-card">
          <svg width="56" height="56" viewBox="0 0 60 60" className="-my-2">
            <circle cx="30" cy="30" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
            <circle
              cx="30" cy="30" r="26" fill="none"
              stroke={ringColor} strokeWidth="4" strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 30 30)"
              style={{ transition: "stroke-dashoffset 1s linear, stroke 0.4s ease" }}
            />
          </svg>
          <div className="mono-font -ml-1">
            <div className={`text-lg font-semibold leading-none ${isLastMinute ? "text-red-400" : "text-white"}`}>
              {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, "0")}
            </div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400 mt-0.5">
              {isLastMinute ? "Final minute" : "Remaining"}
            </div>
          </div>
        </div>

        <button
          onClick={endInterview}
          className="stage-btn bg-red-500/90 hover:bg-red-500 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-red-500/20 cursor-pointer border border-red-400/30"
        >
          End Interview
        </button>

      </div>

    </div>

    {/* Main Content */}
    <div className="relative z-10 max-w-5xl mx-auto h-[calc(100%-6rem)] overflow-y-auto pr-1">

      {/* AI Section */}
      <div className="flex flex-col items-center pt-2">

        <div className="relative flex items-center justify-center h-44">

          {isAiSpeaking && (
            <>
              <div className="pulse-ring absolute w-40 h-40 rounded-full border-2 border-teal-400/50"></div>
              <div className="pulse-ring absolute w-40 h-40 rounded-full border-2 border-teal-400/30" style={{ animationDelay: "0.4s" }}></div>
            </>
          )}

          <div
            role="img"
            aria-label="AI Interviewer"
            className={`relative z-10 w-36 h-36 rounded-full overflow-hidden transition-all duration-300 ${
              isAiSpeaking
                ? "shadow-2xl shadow-teal-500/40 scale-105"
                : "shadow-xl shadow-black/40"
            }`}
          >
            <div className={`orb-core absolute inset-0 rounded-full ${isAiSpeaking ? "speaking" : ""}`}></div>
            <div className={`orb-swirl ${isAiSpeaking ? "speaking" : ""}`}></div>
            <div className="orb-blob"></div>
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20"></div>
          </div>

          {isAiSpeaking && (
            <div className="absolute -bottom-1 z-20 speak-bars flex items-end bg-[#0F1417]/80 px-2.5 py-1.5 rounded-full border border-teal-400/30">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
          )}

        </div>

        <h2 className="stage-font mt-4 text-xl font-bold text-white">
          AI Interviewer
        </h2>

        <p className="text-slate-400 text-sm mb-1">
          Your personal technical interview coach
        </p>

        {question && (
          <p className="mt-3 max-w-2xl text-center text-slate-200 text-[15px] leading-relaxed stage-card rounded-2xl px-5 py-3">
            {question}
          </p>
        )}

      </div>

      {/* Answer Section */}
      <div className="stage-card rounded-2xl shadow-xl p-5 mt-6 mb-4">

        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="stage-font text-lg font-semibold text-white">
              Your Response
            </h3>
            <p className="text-slate-400 text-sm">
              Speak or type your answer below
            </p>
          </div>

          {currentStage !== INTERVIEW_STAGES.DID_NOT_ANSWER_YET && (
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${
              currentStage === INTERVIEW_STAGES.ANSWERING
                ? "text-amber-300 border-amber-400/40 bg-amber-400/10"
                : "text-emerald-300 border-emerald-400/40 bg-emerald-400/10"
            }`}>
              {currentStage === INTERVIEW_STAGES.ANSWERING ? "● Recording" : "Ready to submit"}
            </span>
          )}
        </div>

        <textarea
          onChange={(e) => setSpokenText(e.target.value)}
          value={spokenText}
          placeholder="Your answer will appear here..."
          className="answer-field w-full h-40 resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-slate-100 outline-none transition-shadow"
        />

        {/* Bottom Buttons */}
        <div className="flex justify-center gap-4 mt-4 flex-wrap">
          {isInterviewStarted ? <button
            className={`stage-btn ${buttonStyle} text-white px-7 py-3 rounded-xl font-semibold shadow-lg cursor-pointer`}
            onClick={handleStartButton}
          >
            {buttonText}
          </button>:null}
          
        </div>

      </div>

    </div>

  </div>
)
}

export default NewInterview