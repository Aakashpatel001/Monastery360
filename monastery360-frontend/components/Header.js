import React, { useState, useEffect } from 'react';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80;
            const elementPosition = element.offsetTop - offset;
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
            setMenuOpen(false);
        }
    };

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[var(--dark)] py-2' : 'bg-[var(--overlay)] py-4'}`}>
            <div className="container mx-auto px-5">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
                        <svg className="h-10 w-10 mr-3" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="256" cy="256" r="248" fill="var(--secondary)" opacity="0.2" />
                            <path fill="var(--secondary)" d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200z" />
                            <circle cx="256" cy="256" r="80" fill="var(--secondary)" />
                        </svg>
                        <h1 className="text-2xl md:text-3xl font-bold text-[var(--light)] m-0">Monastery360</h1>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex">
                        <ul className="flex space-x-8">
                            <li>
                                <button onClick={() => scrollToSection('features')} className="text-[var(--light)] font-semibold hover:text-[var(--secondary)] transition-colors duration-300">
                                    Features
                                </button>
                            </li>
                            <li>
                                <button onClick={() => scrollToSection('monasteries')} className="text-[var(--light)] font-semibold hover:text-[var(--secondary)] transition-colors duration-300">
                                    Monasteries
                                </button>
                            </li>
                            <li>
                                <button onClick={() => scrollToSection('calendar')} className="text-[var(--light)] font-semibold hover:text-[var(--secondary)] transition-colors duration-300">
                                    Events
                                </button>
                            </li>
                            <li>
                                <button onClick={() => scrollToSection('contact')} className="text-[var(--light)] font-semibold hover:text-[var(--secondary)] transition-colors duration-300">
                                    Contact
                                </button>
                            </li>
                        </ul>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-[var(--light)] text-2xl"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                    </button>
                </div>

                {/* Mobile Navigation */}
                <nav className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}>
                    <ul className="flex flex-col space-y-4 pb-4">
                        <li>
                            <button onClick={() => scrollToSection('features')} className="text-[var(--light)] font-semibold hover:text-[var(--secondary)] transition-colors duration-300 w-full text-left">
                                Features
                            </button>
                        </li>
                        <li>
                            <button onClick={() => scrollToSection('monasteries')} className="text-[var(--light)] font-semibold hover:text-[var(--secondary)] transition-colors duration-300 w-full text-left">
                                Monasteries
                            </button>
                        </li>
                        <li>
                            <button onClick={() => scrollToSection('calendar')} className="text-[var(--light)] font-semibold hover:text-[var(--secondary)] transition-colors duration-300 w-full text-left">
                                Events
                            </button>
                        </li>
                        <li>
                            <button onClick={() => scrollToSection('contact')} className="text-[var(--light)] font-semibold hover:text-[var(--secondary)] transition-colors duration-300 w-full text-left">
                                Contact
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
