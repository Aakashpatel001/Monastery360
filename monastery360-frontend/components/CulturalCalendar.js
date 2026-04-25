import React from 'react';

const EVENTS = [
    {
        id: 'pang-lhabsol',
        name: 'Pang Lhabsol',
        date: 'October',
        description: 'Celebration of Mount Khangchendzonga as the guardian deity of Sikkim'
    },
    {
        id: 'losar',
        name: 'Losar',
        date: 'December',
        description: 'Tibetan New Year celebrations with masked dances and rituals'
    },
    {
        id: 'saga-dawa',
        name: 'Saga Dawa',
        date: 'February',
        description: 'Commemoration of Buddha\'s enlightenment with prayer flags and processions'
    }
];

export default function CulturalCalendar() {
    return (
        <section
            id="calendar"
            className="py-20 text-white"
            style={{
                background: 'linear-gradient(to bottom, var(--primary), var(--accent))'
            }}
        >
            <div className="container">
                <h2 className="section-title text-[var(--light)]">Cultural Calendar</h2>
                <p className="section-subtitle text-[var(--light)] opacity-90">
                    Participate in festivals and rituals that bring Sikkim's spiritual heritage to life
                </p>

                <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-8 mt-12">
                    <h3 className="text-3xl font-bold mb-8 text-[var(--light)]">Upcoming Events</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {EVENTS.map((event) => (
                            <div
                                key={event.id}
                                className="bg-white bg-opacity-15 rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-opacity-20"
                            >
                                <div className="text-[var(--secondary)] font-semibold text-lg mb-3">
                                    {event.date}
                                </div>
                                <h4 className="text-2xl font-bold mb-3 text-[var(--light)]">{event.name}</h4>
                                <p className="text-[var(--light)] opacity-90 mb-4">{event.description}</p>
                                <button className="btn">
                                    Learn More
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
