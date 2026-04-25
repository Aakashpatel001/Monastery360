import React from 'react';

export default function Footer() {
    return (
        <footer id="contact" className="bg-[var(--dark)] text-[var(--light)] py-16">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* About Column */}
                    <div>
                        <h3 className="text-[var(--secondary)] text-2xl mb-5">Monastery360</h3>
                        <p className="opacity-80 mb-5">
                            Preserving and sharing Sikkim's spiritual heritage through digital innovation
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-[var(--secondary)] hover:text-[var(--dark)] transition-all duration-300">
                                <i className="fab fa-facebook-f"></i>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-[var(--secondary)] hover:text-[var(--dark)] transition-all duration-300">
                                <i className="fab fa-twitter"></i>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-[var(--secondary)] hover:text-[var(--dark)] transition-all duration-300">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white bg-opacity-10 flex items-center justify-center hover:bg-[var(--secondary)] hover:text-[var(--dark)] transition-all duration-300">
                                <i className="fab fa-youtube"></i>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div>
                        <h3 className="text-[var(--secondary)] text-xl mb-5">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><a href="#features" className="opacity-80 hover:opacity-100 hover:text-[var(--secondary)] transition-all duration-300">Features</a></li>
                            <li><a href="#monasteries" className="opacity-80 hover:opacity-100 hover:text-[var(--secondary)] transition-all duration-300">Monasteries</a></li>
                            <li><a href="#calendar" className="opacity-80 hover:opacity-100 hover:text-[var(--secondary)] transition-all duration-300">Events</a></li>
                            <li><a href="#" className="opacity-80 hover:opacity-100 hover:text-[var(--secondary)] transition-all duration-300">Virtual Tours</a></li>
                            <li><a href="#" className="opacity-80 hover:opacity-100 hover:text-[var(--secondary)] transition-all duration-300">Digital Archives</a></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="text-[var(--secondary)] text-xl mb-5">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="opacity-80">
                                <i className="fas fa-map-marker-alt mr-2"></i>
                                Gangtok, Sikkim 737101
                            </li>
                            <li className="opacity-80">
                                <i className="fas fa-phone mr-2"></i>
                                +91 9876543210
                            </li>
                            <li className="opacity-80">
                                <i className="fas fa-envelope mr-2"></i>
                                info@monastery360.com
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div>
                        <h3 className="text-[var(--secondary)] text-xl mb-5">Newsletter</h3>
                        <p className="opacity-80 mb-4">Subscribe to receive updates on new features and events</p>
                        <form className="space-y-3">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full px-4 py-3 rounded-lg bg-white bg-opacity-10 border border-white border-opacity-20 text-white placeholder-white placeholder-opacity-50 focus:outline-none focus:border-[var(--secondary)]"
                            />
                            <button type="submit" className="btn w-full">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Copyright */}
                <div className="pt-8 border-t border-white border-opacity-10 text-center opacity-70">
                    <p>© 2024 Monastery360. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
