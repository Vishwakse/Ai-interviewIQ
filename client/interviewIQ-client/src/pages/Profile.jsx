import axios from 'axios'
import React, { useContext, useState } from 'react'
import { UserProvider } from '../components/ContextProvider'
import moment from 'moment'
import PopUp from '../components/PopUp'
import UpdateProfileForm from '../components/UpdateProfileForm'

function Profile() {
  const {userDetails} = useContext(UserProvider)
  const [isChangeDetailsForm,setIsChangeDetailsForm] = useState(false)

  function getAge(dob){

    if(!dob) return null
    const age = moment().diff(dob,'years')

    return age
  }

  return (
    <div className="relative min-h-screen bg-[#0F1417] p-6 text-slate-100">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');
        .profile-font-display { font-family: 'Space Grotesk', sans-serif; }
        .profile-font-body { font-family: 'Inter', sans-serif; }
        .profile-font-mono { font-family: 'JetBrains Mono', monospace; }

        .profile-backdrop {
          position: fixed;
          inset: 0;
          background:
            radial-gradient(55% 40% at 15% 0%, rgba(45,212,191,0.10), transparent 60%),
            radial-gradient(40% 35% at 90% 10%, rgba(56,189,248,0.07), transparent 60%),
            #0F1417;
          z-index: 0;
        }

        .profile-card {
          background: linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(10px);
        }

        .profile-header {
          background:
            radial-gradient(60% 100% at 15% 0%, rgba(153,246,228,0.25), transparent 60%),
            linear-gradient(90deg, #0e7490, #0f766e);
        }

        .profile-field {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          transition: border-color 0.2s ease, background-color 0.2s ease;
        }
        .profile-field:hover {
          border-color: rgba(45,212,191,0.3);
          background: rgba(255,255,255,0.05);
        }

        .edit-btn {
          transition: transform 0.15s ease, filter 0.15s ease;
        }
        .edit-btn:hover { transform: translateY(-1px); filter: brightness(1.05); }
        .edit-btn:active { transform: translateY(0); }
      `}</style>

      <div className="profile-backdrop"></div>

      {isChangeDetailsForm
        ? <PopUp
            setIsChangeDetailsForm={setIsChangeDetailsForm}
            RenderComponent={UpdateProfileForm}
          />
        : null
      }

      <div className="relative z-10 max-w-4xl mx-auto">

        <div className="profile-card rounded-2xl shadow-2xl overflow-hidden">

          {/* Header */}
          <div className="profile-header px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">

              <div>
                <p className="uppercase tracking-[0.2em] text-[11px] text-teal-50/70 font-semibold mb-1 profile-font-body">
                  Account
                </p>
                <h1 className="profile-font-display text-3xl font-bold text-white tracking-tight">
                  Profile
                </h1>
                <p className="text-teal-50/80 mt-1 profile-font-body">
                  Manage your personal information
                </p>
              </div>

              <button
                onClick={() => setIsChangeDetailsForm(true)}
                className="edit-btn mt-4 md:mt-0 bg-white text-teal-700 px-5 py-2.5 rounded-xl font-semibold cursor-pointer profile-font-body shadow-lg"
              >
                Edit Profile
              </button>

            </div>
          </div>

          {/* Profile Content */}
          <div className="p-8">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="profile-field rounded-xl p-5">
                <p className="text-sm text-slate-400 mb-1 profile-font-body">
                  Full Name
                </p>
                <p className="text-lg font-semibold text-white profile-font-body">
                  {userDetails.name || "N/A"}
                </p>
              </div>

              <div className="profile-field rounded-xl p-5">
                <p className="text-sm text-slate-400 mb-1 profile-font-body">
                  Email Address
                </p>
                <p className="text-lg font-semibold text-white break-all profile-font-mono">
                  {userDetails.email || "N/A"}
                </p>
              </div>

              <div className="profile-field rounded-xl p-5">
                <p className="text-sm text-slate-400 mb-1 profile-font-body">
                  Age
                </p>
                <p className="text-lg font-semibold text-white profile-font-mono">
                  {userDetails.dob ? getAge(userDetails.dob) : "N/A"}
                </p>
              </div>

              <div className="profile-field rounded-xl p-5">
                <p className="text-sm text-slate-400 mb-1 profile-font-body">
                  Phone Number
                </p>
                <p className="text-lg font-semibold text-white profile-font-mono">
                  {userDetails.phone || "N/A"}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
    
  )
}

export default Profile