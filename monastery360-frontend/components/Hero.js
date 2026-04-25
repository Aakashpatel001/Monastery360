import React from 'react';

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center text-center text-white">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
                style={{
                    backgroundImage: "url('https://www.esikkimtourism.in/wp-content/uploads/2018/10/climate-bnnr.jpg')",
                    backgroundSize: 'cover'
                }}
            >
                <div className="absolute inset-0 bg-black/40"></div>
            </div>

            <div className="relative z-10 container px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif tracking-wide drop-shadow-lg text-yellow-200">
                    Discover Sikkim's Spiritual <br /> Heritage
                </h1>
                <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto font-light drop-shadow-md">
                    Explore over 200 ancient monasteries through immersive 360° experiences, digital archives, and cultural insights
                </p>
                <button
                    onClick={() => document.getElementById('monasteries')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-[var(--secondary)] text-[var(--dark)] px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-xl border-2 border-transparent hover:border-white/20"
                >
                    Begin Your Journey
                </button>
            </div>
        </section>
    );
}
