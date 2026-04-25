import React, { useState } from 'react';
import ArchiveModal from './ArchiveModal';
import ArchiveBrowser from './ArchiveBrowser';
import { FEATURED_ARCHIVE_ITEMS, ARCHIVE_CATEGORIES } from '../lib/archiveData';

export default function DigitalArchives() {
    const [selectedItem, setSelectedItem] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [browserOpen, setBrowserOpen] = useState(false);

    const handleItemClick = (item) => {
        setSelectedItem(item);
        setModalOpen(true);
    };

    return (
        <section id="archives" className="py-20 bg-white">
            <div className="container">
                <h2 className="section-title">Digital Archives</h2>
                <p className="section-subtitle">
                    Scanned manuscripts, high-res photography and metadata — searchable across 212 digitized artifacts in 6 categories.
                </p>

                {/* Table 5.3 — Category Stats */}
                <div className="mt-10 mb-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {ARCHIVE_CATEGORIES.map(cat => (
                        <div
                            key={cat.id}
                            className="bg-white border border-gray-100 rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                            onClick={() => setBrowserOpen(true)}
                        >
                            <div
                                className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-lg group-hover:scale-110 transition-transform"
                                style={{ background: cat.color }}
                            >
                                <i className={`fas ${cat.icon}`}></i>
                            </div>
                            <p className="text-2xl font-bold" style={{ color: cat.color }}>{cat.count}</p>
                            <p className="text-xs text-gray-600 font-medium leading-tight mt-1">{cat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Featured items grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {FEATURED_ARCHIVE_ITEMS.map((item) => (
                        <div
                            key={item.id}
                            className="group cursor-pointer"
                            onClick={() => handleItemClick(item)}
                        >
                            <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=300&h=200&fit=crop'; }}
                                />
                                {/* Category badge */}
                                <div className="absolute top-2 left-2">
                                    <span className="bg-black/60 text-white text-xs px-2 py-0.5 rounded-full capitalize">
                                        {ARCHIVE_CATEGORIES.find(c => c.id === item.category)?.label?.split(' ')[0]}
                                    </span>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                                    <div className="text-white text-sm">
                                        <p className="font-semibold">{item.title}</p>
                                        <p className="text-xs opacity-90">{item.period} · {item.origin}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 text-center">
                    <button onClick={() => setBrowserOpen(true)} className="btn">
                        <i className="fas fa-search mr-2"></i>
                        Browse Full Archive (212 artifacts)
                    </button>
                </div>
            </div>

            <ArchiveModal isOpen={modalOpen} onClose={() => { setModalOpen(false); setSelectedItem(null); }} item={selectedItem} />
            <ArchiveBrowser isOpen={browserOpen} onClose={() => setBrowserOpen(false)} />
        </section>
    );
}
