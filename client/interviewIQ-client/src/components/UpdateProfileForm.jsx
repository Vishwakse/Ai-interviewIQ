import React, { useContext, useState } from 'react'
import { UserProvider } from './ContextProvider'
import { api } from '../api-s/interceptors'
import { toast } from 'react-toastify'
import moment from 'moment'

function UpdateProfileForm({setIsChangeDetailsForm}) {
    const {userDetails} = useContext(UserProvider)
    const [updatedDetails,setUpdatedDetails]=useState({
        ...userDetails,
        dob: userDetails.dob ? moment(userDetails.dob).format("YYYY-MM-DD") : ""
    })

    function updateValues(value,keyName){
        const newData={...updatedDetails}

        newData[keyName]=value

        setUpdatedDetails(newData)
    }


    async function updateUser(e){
        e.preventDefault()

        const updatedRecords={}

        for(let key in userDetails){
            if(userDetails[key] !== updatedDetails[key]){
                updatedRecords[key] = updatedDetails[key]
            } 
                
        }

        console.log(updatedRecords)

        try{
            const data = await api.patch(`/user/updateUser`,updatedRecords)
            localStorage.setItem("user",JSON.stringify(data.updatedUser))
        }catch(err){
            toast.error(err.message)
        }
        setIsChangeDetailsForm(false)
    }

    return (
        <div className="w-full max-w-lg bg-transparent">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
                .upf-font-display { font-family: 'Space Grotesk', sans-serif; }
                .upf-font-body { font-family: 'Inter', sans-serif; }

                .upf-input {
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.1);
                    color: #f1f5f9;
                    transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
                }
                .upf-input::placeholder { color: rgba(148,163,184,0.5); }
                .upf-input:focus {
                    border-color: #2dd4bf;
                    background: rgba(255,255,255,0.05);
                    box-shadow: 0 0 0 3px rgba(45,212,191,0.25);
                }
                .upf-input[type="date"]::-webkit-calendar-picker-indicator {
                    filter: invert(0.8);
                    cursor: pointer;
                }

                .upf-submit {
                    background: linear-gradient(90deg, #0e7490, #2dd4bf);
                    transition: transform 0.15s ease, filter 0.15s ease, box-shadow 0.15s ease;
                }
                .upf-submit:hover {
                    transform: translateY(-1px);
                    filter: brightness(1.08);
                    box-shadow: 0 12px 28px -10px rgba(45,212,191,0.5);
                }
                .upf-submit:active { transform: translateY(0); }
            `}</style>

            <div className="border-b border-white/10 px-6 py-5">
                <h2 className="upf-font-display text-2xl font-bold text-white">
                    Update Profile
                </h2>
                <p className="text-sm text-slate-400 mt-1 upf-font-body">
                    Modify your personal information
                </p>
            </div>

            <form
                onSubmit={updateUser}
                className="p-6 space-y-5 upf-font-body"
            >

                <div>
                    <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-300 mb-2"
                    >
                        Full Name
                    </label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={updatedDetails.name}
                        onChange={(e)=>updateValues(e.target.value,'name')}
                        className="upf-input w-full px-4 py-3 rounded-xl outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="dob"
                        className="block text-sm font-medium text-slate-300 mb-2"
                    >
                        Date of Birth
                    </label>

                    <input
                        type="date"
                        id="dob"
                        name="dob"
                        value={updatedDetails.dob}
                        onChange={(e)=>updateValues(e.target.value,'dob')}
                        className="upf-input w-full px-4 py-3 rounded-xl outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-slate-300 mb-2"
                    >
                        Phone Number
                    </label>

                    <input
                        type="text"
                        id="phone"
                        name="phone"
                        value={updatedDetails.phone}
                        onChange={(e)=>updateValues(e.target.value,'phone')}
                        className="upf-input w-full px-4 py-3 rounded-xl outline-none"
                    />
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        className="upf-submit w-full text-white py-3 rounded-xl font-semibold cursor-pointer"
                    >
                        Update Profile
                    </button>
                </div>

            </form>

        </div>
    )
}

export default UpdateProfileForm