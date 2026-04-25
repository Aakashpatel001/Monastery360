import React from 'react';

export default function Features({ monasteries, selected, onSelectMonastery }) {
    const features = [
        {
            icon: "fa-vr-cardboard",
            title: "360° Virtual Tours",
            description: "Immerse yourself in high-resolution panoramic views of prayer halls and monastery grounds."
        },
        {
            icon: "fa-mobile-alt",
            title: "AR Heritage Lens",
            description: "Scan ancient artifacts and murals to reveal their hidden history and spiritual significance."
        },
        {
            icon: "fa-om",
            title: "Digital Archives",
            description: "Access rare manuscripts and digitized thangkas preserved for future generations."
        },
        {
            icon: "fa-calendar-alt",
            title: "Cultural Calendar",
            description: "Stay updated with festival dates like Pang Lhabsol and Losar celebrations."
        }
    ];

    return (
        <section id="features" className="py-20 bg-white relative">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[var(--primary)] font-bold tracking-wider text-sm uppercase">Why Choose Monastery360?</span>
                    <h2 className="section-title mt-2">Experience Sikkim Like Never Before</h2>
                    <div className="w-24 h-1 bg-[var(--secondary)] mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => {
                        const scrollToSection = () => {
                            let sectionId = '';
                            if (feature.title.includes('360')) sectionId = 'monasteries';
                            else if (feature.title.includes('Heritage')) sectionId = 'heritage-lens';
                            else if (feature.title.includes('Archives')) sectionId = 'archives';
                            else if (feature.title.includes('Calendar')) sectionId = 'calendar';

                            if (sectionId) {
                                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                            }
                        };

                        return (
                            <div
                                key={index}
                                onClick={scrollToSection}
                                className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-2 group cursor-pointer"
                            >
                                <div className="w-16 h-16 bg-[var(--light)] rounded-xl flex items-center justify-center mb-6 text-[var(--primary)] text-3xl group-hover:bg-[var(--primary)] group-hover:text-white transition-colors duration-300">
                                    <i className={`fas ${feature.icon}`}></i>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
