import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const LANGUAGES = [
    { code: 'en', label: 'EN', name: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हि', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'ne', label: 'ने', name: 'नेपाली', flag: '🇳🇵' },
    { code: 'bo', label: 'བོ', name: 'བོད་སྐད།', flag: '🏔️' },
];

export default function LanguageSwitcher() {
    const { i18n } = useTranslation('common');
    const [open, setOpen] = useState(false);

    const current = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0];

    const handleSelect = (code) => {
        i18n.changeLanguage(code);
        setOpen(false);
    };

    return (
        <div className="relative" id="language-switcher">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition-all border border-white/20"
                aria-label="Select language"
                title="Change language"
            >
                <span>{current.flag}</span>
                <span>{current.label}</span>
                <i className={`fas fa-chevron-${open ? 'up' : 'down'} text-xs opacity-70`}></i>
            </button>

            {open && (
                <>
                    {/* Backdrop */}
                    <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                    {/* Dropdown */}
                    <div className="absolute right-0 top-full mt-2 w-44 bg-gray-900 border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden animate-fade-in-down">
                        {LANGUAGES.map(lang => (
                            <button
                                key={lang.code}
                                onClick={() => handleSelect(lang.code)}
                                className={`w-full flex items-center gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-white/10 ${i18n.language === lang.code ? 'text-[#d4af37] bg-white/5 font-semibold' : 'text-white'}`}
                            >
                                <span className="text-lg">{lang.flag}</span>
                                <span>{lang.name}</span>
                                {i18n.language === lang.code && (
                                    <i className="fas fa-check ml-auto text-[#d4af37]"></i>
                                )}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
