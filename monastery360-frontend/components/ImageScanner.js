import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const DEMO_RESULTS = [
    {
        artifact: 'Buddhist Thangka Painting',
        description: 'A traditional Tibetan Buddhist thangka depicting Avalokiteshvara (Chenrezig), the Bodhisattva of Compassion. Intricate details with vibrant colors and gold leaf accents, typical of 17th–18th century Sikkim monastery art.',
        confidence: 0.87,
        period: '17th–18th Century',
        location: 'Rumtek Monastery Collection',
        significance: 'Sacred religious artwork used in meditation and teaching',
        translations: { en: 'Avalokiteshvara Thangka', hi: 'अवलोकितेश्वर थांगका', ne: 'अवलोकितेश्वर थाङ्का', bo: 'སྤྱན་རས་གཟིགས་ཐང་ཀ།' },
    },
    {
        artifact: 'Buddhist Manuscript',
        description: 'Ancient Tibetan manuscript from the Prajnaparamita (Perfection of Wisdom) sutras, commonly found in Sikkim monasteries. Shows signs of age with natural wear.',
        confidence: 0.82,
        period: '15th–16th Century',
        location: 'Pemayangtse Monastery Archives',
        significance: 'Important religious text for Buddhist teachings',
        translations: { en: 'Prajnaparamita Sutra', hi: 'प्रज्ञापारमिता सूत्र', ne: 'प्रज्ञापारमिता सूत्र', bo: 'ཤེས་རབ་ཀྱི་ཕ་རོལ་ཏུ་ཕྱིན་པ།' },
    },
];

export default function ImageScanner({ onScanResult }) {
    const { t } = useTranslation('common');
    const [scanning, setScanning] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [result, setResult] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setResult(null);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleScan = async () => {
        if (!selectedFile) return;
        setScanning(true);
        setResult(null);

        const formData = new FormData();
        formData.append('image', selectedFile);

        try {
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || 'http://localhost:4000'}/recognize`,
                { method: 'POST', body: formData }
            );

            if (response.ok) {
                const data = await response.json();
                setResult(data);
                if (onScanResult) onScanResult(data);
            } else {
                throw new Error('Backend offline');
            }
        } catch {
            const demo = DEMO_RESULTS[Math.floor(Math.random() * DEMO_RESULTS.length)];
            const demoResult = { ...demo, isDemo: true };
            setResult(demoResult);
            if (onScanResult) onScanResult(demoResult);
        } finally {
            setScanning(false);
        }
    };

    const handleClear = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setResult(null);
    };

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#8b0000] to-[#c0392b] text-white p-6">
                <h3 className="text-2xl font-bold mb-1">
                    <i className="fas fa-camera-retro mr-2"></i>
                    {t('scanner.title')}
                </h3>
                <p className="text-sm opacity-85 leading-relaxed">{t('scanner.desc')}</p>
            </div>

            <div className="p-6 space-y-5">
                {/* Upload Area */}
                {!previewUrl ? (
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#8b0000] transition-colors duration-300 cursor-pointer group">
                        <input
                            type="file"
                            accept="image/*"
                            capture="environment"
                            onChange={handleFileChange}
                            className="hidden"
                            id="artifact-upload"
                        />
                        <label htmlFor="artifact-upload" className="cursor-pointer block">
                            <div className="text-5xl text-gray-300 group-hover:text-[#8b0000] mb-3 transition-colors">
                                <i className="fas fa-camera"></i>
                            </div>
                            <p className="font-semibold text-gray-600 group-hover:text-gray-800">{t('scanner.upload')}</p>
                            <p className="text-sm text-gray-400 mt-1">{t('scanner.clickUpload')}</p>
                        </label>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {/* Preview */}
                        <div className="relative rounded-xl overflow-hidden h-52">
                            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                            {scanning && (
                                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center">
                                    <div className="w-full h-1 bg-[#d4af37] absolute top-0 animate-scan-line opacity-80"></div>
                                    <div className="absolute inset-4 border-2 border-[#d4af37] rounded-lg opacity-60"></div>
                                    <div className="text-[#d4af37] font-mono text-sm font-bold tracking-widest animate-pulse">
                                        ANALYZING...
                                    </div>
                                </div>
                            )}
                            <button
                                onClick={handleClear}
                                className="absolute top-2 right-2 w-7 h-7 bg-black/60 rounded-full text-white hover:bg-red-600 transition-colors text-xs flex items-center justify-center"
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>

                        {/* Scan Button */}
                        {!result && (
                            <button
                                onClick={handleScan}
                                disabled={scanning}
                                className="w-full bg-[#8b0000] hover:bg-[#a00000] text-white py-3 rounded-xl font-bold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {scanning ? (
                                    <><i className="fas fa-spinner fa-spin"></i> {t('scanner.scanning')}</>
                                ) : (
                                    <><i className="fas fa-search"></i> {t('scanner.scanBtn')}</>
                                )}
                            </button>
                        )}
                    </div>
                )}

                {/* Result Card */}
                {result && (
                    <div className="border border-green-200 bg-green-50 rounded-xl p-5 space-y-4 animate-fade-in-up">
                        <div className="flex items-start justify-between">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <i className="fas fa-check-circle text-green-600"></i>
                                    <p className="text-xs font-bold uppercase tracking-widest text-green-600">{t('scanner.resultTitle')}</p>
                                    {result.isDemo && (
                                        <span className="text-xs text-gray-400 italic">{t('scanner.demo')}</span>
                                    )}
                                </div>
                                <h4 className="text-xl font-bold text-gray-900">{result.artifact}</h4>
                            </div>
                            <button onClick={handleClear} className="text-gray-400 hover:text-gray-600 text-sm">
                                <i className="fas fa-redo"></i>
                            </button>
                        </div>

                        {/* Confidence Bar */}
                        <div>
                            <div className="flex justify-between text-xs text-gray-500 mb-1">
                                <span>{t('scanner.confidence')}</span>
                                <span className="font-bold text-green-700">{Math.round(result.confidence * 100)}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-1000"
                                    style={{ width: `${result.confidence * 100}%` }}
                                ></div>
                            </div>
                        </div>

                        <p className="text-sm text-gray-700 leading-relaxed">{result.description}</p>

                        {/* Metadata Grid */}
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            {result.period && (
                                <div className="bg-white rounded-lg p-3 border border-gray-100">
                                    <p className="text-xs text-gray-400 font-semibold uppercase">{t('scanner.period')}</p>
                                    <p className="font-semibold text-gray-800 mt-0.5">{result.period}</p>
                                </div>
                            )}
                            {result.location && (
                                <div className="bg-white rounded-lg p-3 border border-gray-100">
                                    <p className="text-xs text-gray-400 font-semibold uppercase">{t('scanner.location')}</p>
                                    <p className="font-semibold text-gray-800 mt-0.5 text-xs">{result.location}</p>
                                </div>
                            )}
                        </div>

                        {result.significance && (
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm">
                                <p className="text-xs font-bold uppercase text-amber-600 mb-1">{t('scanner.significance')}</p>
                                <p className="text-gray-700">{result.significance}</p>
                            </div>
                        )}

                        {/* Translations */}
                        {result.translations && (
                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{t('scanner.translations')}</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {Object.entries(result.translations).map(([lang, text]) => (
                                        <div key={lang} className="bg-white border rounded-lg px-3 py-2">
                                            <p className="text-xs text-gray-400 uppercase font-bold">{lang}</p>
                                            <p className="text-sm font-semibold text-gray-800">{text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <style jsx>{`
                @keyframes scan-line {
                    0% { top: 0; }
                    100% { top: 100%; }
                }
                .animate-scan-line {
                    position: absolute;
                    width: 100%;
                    animation: scan-line 1.5s linear infinite;
                }
            `}</style>
        </div>
    );
}
