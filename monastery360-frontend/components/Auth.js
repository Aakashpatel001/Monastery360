import { useRouter } from 'next/router';
import React, { useState } from 'react';

const Auth = () => {
    const [activeTab, setActiveTab] = useState('login');
    const router = useRouter();

    const handleAuth = (e) => {
        e.preventDefault();
        // Simulate auth success
        router.push('/home');
    };

    return (
        <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1579608492216-caf2dbd0d1f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600')] bg-no-repeat bg-center bg-cover flex justify-center items-center font-sans">
            <div className="bg-white/95 w-[380px] px-10 py-8 rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.3)]">
                {/* Tabs */}
                <div className="flex justify-around mb-5">
                    <button
                        onClick={() => setActiveTab('login')}
                        className={`flex-1 py-2.5 cursor-pointer border-none font-bold transition-all duration-300 rounded-t-lg ${activeTab === 'login'
                            ? 'bg-[#3b5998] text-white'
                            : 'bg-[#f1f1f1] text-[#333]'
                            }`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setActiveTab('signup')}
                        className={`flex-1 py-2.5 cursor-pointer border-none font-bold transition-all duration-300 rounded-t-lg ${activeTab === 'signup'
                            ? 'bg-[#3b5998] text-white'
                            : 'bg-[#f1f1f1] text-[#333]'
                            }`}
                    >
                        Signup
                    </button>
                </div>

                {/* Login Form */}
                {activeTab === 'login' && (
                    <div className="animate-fade-in">
                        <h2 className="text-center text-[#3b5998] mb-5 text-2xl font-bold">Login</h2>
                        <form onSubmit={handleAuth}>
                            <div className="mb-4">
                                <label className="block mb-1 text-[#333]">Email</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full p-2.5 border border-[#ccc] rounded-lg text-base outline-none focus:border-[#3b5998]"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-1 text-[#333]">Password</label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    className="w-full p-2.5 border border-[#ccc] rounded-lg text-base outline-none focus:border-[#3b5998]"
                                    required
                                />
                            </div>
                            <button type="submit" className="w-full p-3 border-none rounded-lg bg-[#ff5a5f] text-white text-base cursor-pointer mt-2.5 transition-colors hover:bg-[#e04848] font-bold">
                                Login
                            </button>
                        </form>
                        <div className="text-center mt-4 text-sm">
                            Don't have an account?{' '}
                            <button
                                onClick={() => setActiveTab('signup')}
                                className="text-[#3b5998] no-underline font-bold hover:underline bg-transparent border-none cursor-pointer p-0"
                            >
                                Sign up
                            </button>
                        </div>
                    </div>
                )}

                {/* Signup Form */}
                {activeTab === 'signup' && (
                    <div className="animate-fade-in">
                        <h2 className="text-center text-[#3b5998] mb-5 text-2xl font-bold">Signup</h2>
                        <form onSubmit={handleAuth}>
                            <div className="mb-4">
                                <label className="block mb-1 text-[#333]">Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    className="w-full p-2.5 border border-[#ccc] rounded-lg text-base outline-none focus:border-[#3b5998]"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-1 text-[#333]">Email</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full p-2.5 border border-[#ccc] rounded-lg text-base outline-none focus:border-[#3b5998]"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-1 text-[#333]">Password</label>
                                <input
                                    type="password"
                                    placeholder="Create a password"
                                    className="w-full p-2.5 border border-[#ccc] rounded-lg text-base outline-none focus:border-[#3b5998]"
                                    required
                                />
                            </div>
                            <button type="submit" className="w-full p-3 border-none rounded-lg bg-[#ff5a5f] text-white text-base cursor-pointer mt-2.5 transition-colors hover:bg-[#e04848] font-bold">
                                Signup
                            </button>
                        </form>
                        <div className="text-center mt-4 text-sm">
                            Already have an account?{' '}
                            <button
                                onClick={() => setActiveTab('login')}
                                className="text-[#3b5998] no-underline font-bold hover:underline bg-transparent border-none cursor-pointer p-0"
                            >
                                Login
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Auth;
