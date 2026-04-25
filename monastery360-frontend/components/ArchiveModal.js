import React from 'react';

export default function ArchiveModal({ isOpen, onClose, item }) {
    if (!isOpen || !item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <div className="relative bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 bg-red-600 hover:bg-red-700 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                >
                    <i className="fas fa-times"></i>
                </button>

                {/* Image Section */}
                <div className="relative bg-gray-900">
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-96 object-contain"
                    />
                    <div className="absolute bottom-4 right-4 flex gap-2">
                        <button className="bg-white/90 hover:bg-white text-gray-800 px-4 py-2 rounded-lg transition-colors">
                            <i className="fas fa-search-plus mr-2"></i>
                            Zoom
                        </button>
                        <button className="bg-white/90 hover:bg-white text-gray-800 px-4 py-2 rounded-lg transition-colors">
                            <i className="fas fa-download mr-2"></i>
                            Download
                        </button>
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-8">
                    <h2 className="text-3xl font-bold text-[var(--primary)] mb-2">{item.title}</h2>
                    <p className="text-gray-600 mb-6">{item.description}</p>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-[var(--light)] rounded-lg">
                        <div>
                            <p className="text-sm text-gray-600">Period</p>
                            <p className="font-semibold text-[var(--primary)]">{item.period || '15th Century'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Origin</p>
                            <p className="font-semibold text-[var(--primary)]">{item.origin || 'Tibet'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Material</p>
                            <p className="font-semibold text-[var(--primary)]">{item.material || 'Paper, Ink'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Condition</p>
                            <p className="font-semibold text-[var(--primary)]">{item.condition || 'Good'}</p>
                        </div>
                    </div>

                    {/* Detailed Description */}
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-[var(--primary)] mb-3">About This Artifact</h3>
                        <p className="text-gray-700 leading-relaxed">
                            {item.detailedDescription || `This ${item.title.toLowerCase()} is a remarkable example of ${item.period || '15th century'} Buddhist art from ${item.origin || 'Tibet'}. The intricate details and preservation quality make it an invaluable piece of cultural heritage. It features traditional Buddhist iconography and text written in classical Tibetan script.`}
                        </p>
                    </div>

                    {/* Historical Significance */}
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-[var(--primary)] mb-3">Historical Significance</h3>
                        <p className="text-gray-700 leading-relaxed">
                            {item.significance || 'This artifact represents an important period in Buddhist history and provides valuable insights into the religious and cultural practices of the time. It has been carefully preserved and digitized to ensure its accessibility for future generations.'}
                        </p>
                    </div>

                    {/* AI Analysis */}
                    <div className="mb-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                        <h3 className="text-lg font-bold text-blue-900 mb-2">
                            <i className="fas fa-robot mr-2"></i>
                            AI Analysis
                        </h3>
                        <p className="text-blue-800 text-sm">
                            {item.aiAnalysis || 'Our AI has identified this as a Buddhist religious text with traditional Tibetan calligraphy. The document appears to contain prayers and mantras commonly used in meditation practices.'}
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="mb-6">
                        <h3 className="text-lg font-bold text-[var(--primary)] mb-3">Tags</h3>
                        <div className="flex flex-wrap gap-2">
                            {(item.tags || ['Buddhist', 'Manuscript', 'Tibetan', 'Religious', 'Historical']).map((tag, index) => (
                                <span
                                    key={index}
                                    className="bg-[var(--secondary)] text-[var(--dark)] px-3 py-1 rounded-full text-sm font-semibold"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t">
                        <button className="btn flex-1">
                            <i className="fas fa-share-alt mr-2"></i>
                            Share
                        </button>
                        <button className="btn flex-1 bg-green-600 hover:bg-green-700">
                            <i className="fas fa-bookmark mr-2"></i>
                            Save to Collection
                        </button>
                        <button className="btn flex-1 bg-purple-600 hover:bg-purple-700">
                            <i className="fas fa-language mr-2"></i>
                            Translate
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
