import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
// import Illustration from "../assets/Illustration.png";

function SignUp() {
    const [formValues, setFromValues] = useState({
        name: "",
        email: "",
        dob: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const navigate = useNavigate();

    function updateFormData(e) {
        const { name, value } = e.target;

        const updatedFormValues = { ...formValues };

        updatedFormValues[name] = value;

        if (name == "phone" && value.length > 10) {
            console.log("wrong format");
            return;
        }

        setFromValues(updatedFormValues);
    }

    async function signUp(e) {
        e.preventDefault();

        if (formValues.password !== formValues.confirmPassword) {
            toast("Password does not match", {
                position: "top-right",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
            return;
        }

        const body = {
            name: formValues.name,
            dob: formValues.dob,
            email: formValues.email,
            phone: formValues.phone,
            password: formValues.password,
        };

        try {
            const data = await axios.post(
                "http://localhost:4000/auth/signup",
                body
            );

            console.log(data, "data from signup");

            navigate("/login");
        } catch (err) {
            console.log(err.message);
            toast.error(err.message);
        }
    }

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-[#0F1417] overflow-hidden">

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap');
                .su-font-display { font-family: 'Space Grotesk', sans-serif; }
                .su-font-body { font-family: 'Inter', sans-serif; }

                .su-hero-bg {
                    background:
                        radial-gradient(60% 60% at 80% 10%, rgba(153,246,228,0.35), transparent 55%),
                        linear-gradient(135deg, #0e7490, #0f766e 55%, #134e4a);
                }

                .su-feature-icon {
                    background: rgba(255,255,255,0.08);
                    border: 1px solid rgba(255,255,255,0.18);
                    transition: transform 0.3s ease;
                }

                .su-panel {
                    background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02));
                    border: 1px solid rgba(255,255,255,0.1);
                    backdrop-filter: blur(24px);
                }

                .su-input {
                    background: rgba(255,255,255,0.04);
                    border: 1px solid rgba(255,255,255,0.12);
                    color: #f1f5f9;
                    transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
                }
                .su-input::placeholder { color: rgba(148,163,184,0.5); }
                .su-input:hover { border-color: rgba(45,212,191,0.4); }
                .su-input:focus {
                    background: rgba(255,255,255,0.06);
                    border-color: #2dd4bf;
                    box-shadow: 0 0 0 4px rgba(45,212,191,0.2);
                }

                .su-submit {
                    background: linear-gradient(90deg, #0e7490, #2dd4bf);
                    transition: transform 0.3s ease, filter 0.3s ease, box-shadow 0.3s ease;
                }
                .su-submit:hover {
                    transform: scale(1.03);
                    filter: brightness(1.08);
                    box-shadow: 0 15px 35px -12px rgba(45,212,191,0.5);
                }
                .su-submit:active { transform: scale(0.98); }
            `}</style>

            {/* LEFT SIDE */}

            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden su-hero-bg">

                <div className="relative z-10 flex flex-col justify-center items-center w-full px-16 py-20 text-center su-font-body">

                    {/* Logo */}

                    <div className="flex items-center gap-5 mb-12">

                        <div className="w-16 h-16 rounded-3xl bg-white/15 backdrop-blur-xl border border-white/20 shadow-2xl flex justify-center items-center text-3xl">

                            🤖

                        </div>

                        <div>

                            <h1 className="su-font-display text-5xl font-extrabold tracking-tight text-white">

                                AI InterviewIQ

                            </h1>

                            <p className="text-teal-50/80 text-lg mt-2">

                                AI Powered Interview Platform

                            </p>

                        </div>

                    </div>

                    {/* Illustration */}

                    <img
                        // src={Illustration}
                        alt="AI InterviewIQ"
                        className="w-[340px] object-contain mb-12 drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)] hover:scale-105 transition-all duration-500"
                    />

                    {/* Heading */}

                    <div className="text-center">

                        <h2 className="su-font-display text-5xl font-bold text-white leading-tight">

                            Start Your Journey

                        </h2>

                        <p className="mt-6 text-teal-50/80 text-lg leading-8 max-w-lg">

                            Create your AI InterviewIQ account and start practicing
                            technical interviews with personalized AI feedback,
                            performance tracking and career-focused guidance.

                        </p>

                    </div>

                    {/* Features */}

                    <div className="mt-12 w-full max-w-md space-y-6">

                        <div className="flex items-center gap-4 transition-all duration-300 hover:translate-x-2">

                            <div className="su-feature-icon w-12 h-12 rounded-2xl flex justify-center items-center shadow-lg">

                                🚀

                            </div>

                            <span className="text-white text-lg font-medium">

                                Unlimited AI Interview Practice

                            </span>

                        </div>

                        <div className="flex items-center gap-4 transition-all duration-300 hover:translate-x-2">

                            <div className="su-feature-icon w-12 h-12 rounded-2xl flex justify-center items-center shadow-lg">

                                💡

                            </div>

                            <span className="text-white text-lg font-medium">

                                Personalized AI Feedback

                            </span>

                        </div>

                        <div className="flex items-center gap-4 transition-all duration-300 hover:translate-x-2">

                            <div className="su-feature-icon w-12 h-12 rounded-2xl flex justify-center items-center shadow-lg">

                                💼

                            </div>

                            <span className="text-white text-lg font-medium">

                                Build Interview Confidence

                            </span>

                        </div>

                    </div>

                    <p className="mt-12 text-teal-200 text-xl italic font-light tracking-wide">

                        "Every great software engineer starts with one interview."

                    </p>

                </div>

            </div>

            {/* RIGHT SIDE */}

            <div className="w-full lg:w-1/2 flex justify-center items-center px-6 py-10">

                <div className="w-full max-w-xl su-panel rounded-[32px] shadow-2xl p-8 sm:p-10">

                    <div className="text-center mb-8 su-font-body">

                        <h1 className="su-font-display text-3xl sm:text-4xl font-bold text-white">

                            Create Account

                        </h1>

                        <p className="mt-3 text-slate-400">

                            Join AI InterviewIQ and begin your interview preparation journey.

                        </p>

                    </div>

                    <form
                        onSubmit={signUp}
                        className="space-y-6 su-font-body"
                    >

                        {/* Name */}

                        <div>

                            <label
                                htmlFor="name"
                                className="block mb-2 text-sm font-semibold text-slate-300"
                            >

                                Full Name

                            </label>

                            <input
                                className="su-input w-full rounded-2xl px-5 py-3 outline-none"
                                type="text"
                                required
                                value={formValues.name}
                                name="name"
                                id="name"
                                placeholder="Enter your full name"
                                onChange={updateFormData}
                            />

                        </div>

                        {/* Email */}

                        <div>

                            <label
                                htmlFor="email"
                                className="block mb-2 text-sm font-semibold text-slate-300"
                            >

                                Email Address

                            </label>

                            <input
                                className="su-input w-full rounded-2xl px-5 py-3 outline-none"
                                type="email"
                                required
                                value={formValues.email}
                                name="email"
                                id="email"
                                placeholder="Enter your email"
                                onChange={updateFormData}
                            />

                        </div>

                        {/* Date of Birth */}

                        <div>

                            <label
                                htmlFor="dob"
                                className="block mb-2 text-sm font-semibold text-slate-300"
                            >

                                Date of Birth

                            </label>

                            <input
                                className="su-input w-full rounded-2xl px-5 py-3 outline-none"
                                type="date"
                                value={formValues.dob}
                                name="dob"
                                id="dob"
                                onChange={updateFormData}
                            />

                        </div>

                        {/* Phone Number */}

                        <div>

                            <label
                                htmlFor="phone"
                                className="block mb-2 text-sm font-semibold text-slate-300"
                            >

                                Phone Number

                            </label>

                            <input
                                className="su-input w-full rounded-2xl px-5 py-3 outline-none"
                                type="text"
                                required
                                name="phone"
                                id="phone"
                                value={formValues.phone}
                                placeholder="Enter your phone number"
                                onChange={updateFormData}
                            />

                        </div>

                        {/* Password */}

                        <div>

                            <label
                                htmlFor="password"
                                className="block mb-2 text-sm font-semibold text-slate-300"
                            >

                                Password

                            </label>

                            <input
                                className="su-input w-full rounded-2xl px-5 py-3 outline-none"
                                type="password"
                                required
                                value={formValues.password}
                                name="password"
                                id="password"
                                placeholder="Create a strong password"
                                onChange={updateFormData}
                            />

                        </div>

                        {/* Confirm Password */}

                        <div>

                            <label
                                htmlFor="confirmPassword"
                                className="block mb-2 text-sm font-semibold text-slate-300"
                            >

                                Confirm Password

                            </label>

                            <input
                                className="su-input w-full rounded-2xl px-5 py-3 outline-none"
                                type="password"
                                required
                                value={formValues.confirmPassword}
                                name="confirmPassword"
                                id="confirmPassword"
                                placeholder="Confirm your password"
                                onChange={updateFormData}
                            />

                        </div>

                        {/* Submit Button */}

                        <input
                            type="submit"
                            value="Create Account"
                            className="su-submit w-full cursor-pointer rounded-2xl py-4 font-semibold text-white"
                        />

                    </form>

                    {/* Divider */}

                    <div className="my-8 flex items-center su-font-body">

                        <div className="flex-1 h-px bg-white/10"></div>

                        <span className="px-4 text-sm text-slate-500">

                            OR

                        </span>

                        <div className="flex-1 h-px bg-white/10"></div>

                    </div>

                    {/* Login Link */}

                    <div className="text-center su-font-body">

                        <p className="text-slate-400">

                            Already have an account?{" "}

                            <Link
                                to="/login"
                                className="font-semibold text-teal-300 hover:text-teal-200 transition-all duration-300"
                            >

                                Sign In

                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default SignUp;