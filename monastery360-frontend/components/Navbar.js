import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import dynamic from 'next/dynamic';

const LanguageSwitcher = dynamic(() => import('./LanguageSwitcher'), { ssr: false });

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { t } = useTranslation('common');

    return (
        <nav className="fixed w-full z-50 transition-all duration-300 py-4" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)' }}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold text-[#d4af37] flex items-center gap-2 font-serif">
                    <div className="w-8 h-8 bg-[#d4af37] rounded-full flex items-center justify-center text-black text-xs">
                        <i className="fas fa-dharmachakra"></i>
                    </div>
                    <span className="text-white">Monastery360</span>
                </Link>

                <div className="hidden md:flex items-center gap-6 text-white font-medium">
                    <Link href="#features" className="hover:text-[#d4af37] transition-colors">{t('nav.features')}</Link>
                    <Link href="#monasteries" className="hover:text-[#d4af37] transition-colors">{t('nav.monasteries')}</Link>
                    <Link href="#archives" className="hover:text-[#d4af37] transition-colors">{t('nav.archives')}</Link>
                    <Link href="#travel-section" className="hover:text-[#d4af37] transition-colors">{t('nav.booking')}</Link>
                    <Link href="#contact" className="hover:text-[#d4af37] transition-colors">{t('nav.contact')}</Link>
                    <LanguageSwitcher />
                </div>

                <div className="flex md:hidden items-center gap-3">
                    <LanguageSwitcher />
                    <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-white">
                        <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-black/95 absolute w-full top-full left-0 border-b border-white/10 animate-fade-in-down">
                    <div className="flex flex-col p-6 gap-4 text-white">
                        <Link href="#features" onClick={() => setIsOpen(false)} className="hover:text-[#d4af37]">{t('nav.features')}</Link>
                        <Link href="#monasteries" onClick={() => setIsOpen(false)} className="hover:text-[#d4af37]">{t('nav.monasteries')}</Link>
                        <Link href="#archives" onClick={() => setIsOpen(false)} className="hover:text-[#d4af37]">{t('nav.archives')}</Link>
                        <Link href="#travel-section" onClick={() => setIsOpen(false)} className="hover:text-[#d4af37]">{t('nav.booking')}</Link>
                        <Link href="#contact" onClick={() => setIsOpen(false)} className="hover:text-[#d4af37]">{t('nav.contact')}</Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
