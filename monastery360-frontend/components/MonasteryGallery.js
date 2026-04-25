import React, { useState, useMemo, useEffect } from 'react';
import DirectionsModal from './DirectionsModal';
import { addFavourite, removeFavourite, isFavourite } from '../lib/OfflineManager';
import { shareMonastery } from '../lib/shareUtils';
import { useTranslation } from 'react-i18next';

const ITEMS_PER_PAGE = 12;

function HeartButton({ monastery }) {
    const [fav, setFav] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        isFavourite(monastery.id).then(setFav).catch(() => {});
    }, [monastery.id]);

    const toggle = async (e) => {
        e.stopPropagation();
        setLoading(true);
        try {
            if (fav) {
                await removeFavourite(monastery.id);
                setFav(false);
            } else {
                await addFavourite(monastery, 'monastery');
                setFav(true);
            }
        } catch (err) {
            console.error('Favourite error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={toggle}
            disabled={loading}
            title={fav ? 'Remove from favourites' : 'Save to favourites'}
            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 ${fav ? 'bg-pink-500 text-white scale-110' : 'bg-black/50 text-white/80 hover:bg-pink-500 hover:text-white'}`}
        >
            <i className={`fas fa-heart text-sm ${loading ? 'opacity-50' : ''}`}></i>
        </button>
    );
}

export default function MonasteryGallery({ monasteries, onOpen360, onOpenHeritageLens, onPlanVisit }) {
    const { t } = useTranslation('common');
    const [directionsOpen, setDirectionsOpen] = useState(false);
    const [selectedForDirections, setSelectedForDirections] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [districtFilter, setDistrictFilter] = useState('All');
    const [lineageFilter, setLineageFilter] = useState('All');
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

    const districts = useMemo(() => {
        const d = new Set(monasteries.map(m => m.district).filter(Boolean));
        return ['All', ...Array.from(d)];
    }, [monasteries]);

    const lineages = useMemo(() => {
        const l = new Set(monasteries.map(m => m.lineage).filter(Boolean));
        return ['All', ...Array.from(l)];
    }, [monasteries]);

    const filteredMonasteries = useMemo(() => {
        return monasteries.filter(monastery => {
            const matchesSearch = monastery.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                monastery.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesDistrict = districtFilter === 'All' || monastery.district === districtFilter;
            const matchesLineage = lineageFilter === 'All' || monastery.lineage === lineageFilter;
            return matchesSearch && matchesDistrict && matchesLineage;
        });
    }, [monasteries, searchTerm, districtFilter, lineageFilter]);

    const visibleMonasteries = filteredMonasteries.slice(0, visibleCount);
    const hasMore = visibleCount < filteredMonasteries.length;

    const handleLoadMore = () => setVisibleCount(prev => prev + ITEMS_PER_PAGE);

    const handleGetDirections = (monastery) => {
        setSelectedForDirections(monastery);
        setDirectionsOpen(true);
    };

    return (
        <section id="monasteries" className="py-20 bg-[var(--light)]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="section-title">{t('gallery.title')}</h2>
                    <p className="section-subtitle max-w-2xl mx-auto">{t('gallery.subtitle')}</p>
                </div>

                {/* Search & Filters */}
                <div className="bg-white p-6 rounded-xl shadow-md mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="relative">
                            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                            <input
                                type="text"
                                placeholder={t('gallery.search')}
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="relative">
                            <i className="fas fa-map-marker-alt absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                            <select
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent appearance-none bg-white"
                                value={districtFilter}
                                onChange={(e) => setDistrictFilter(e.target.value)}
                            >
                                <option value="All">{t('gallery.allDistricts')}</option>
                                {districts.filter(d => d !== 'All').map(d => (
                                    <option key={d} value={d}>{d}</option>
                                ))}
                            </select>
                            <i className="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                        </div>
                        <div className="relative">
                            <i className="fas fa-dharmachakra absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                            <select
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent appearance-none bg-white"
                                value={lineageFilter}
                                onChange={(e) => setLineageFilter(e.target.value)}
                            >
                                <option value="All">{t('gallery.allLineages')}</option>
                                {lineages.filter(l => l !== 'All').map(l => (
                                    <option key={l} value={l}>{l}</option>
                                ))}
                            </select>
                            <i className="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                        </div>
                    </div>
                </div>

                {filteredMonasteries.length === 0 ? (
                    <div className="text-center py-12">
                        <i className="fas fa-torii-gate text-6xl text-gray-300 mb-4"></i>
                        <p className="text-gray-500 text-lg">{t('gallery.noResults')}</p>
                        <button
                            onClick={() => { setSearchTerm(''); setDistrictFilter('All'); setLineageFilter('All'); }}
                            className="mt-4 text-[var(--primary)] hover:underline"
                        >
                            {t('gallery.clearFilters')}
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {visibleMonasteries.map((monastery) => (
                                <div
                                    key={monastery.id}
                                    className="relative h-80 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer bg-gray-100"
                                >
                                    <img
                                        src={monastery.thumbnail}
                                        alt={monastery.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />

                                    {/* Heart (Favourite) Button */}
                                    <HeartButton monastery={monastery} />

                                    {/* Badges */}
                                    <div className="absolute top-3 left-3 flex gap-2">
                                        {monastery.district && (
                                            <span className="bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                                                {monastery.district}
                                            </span>
                                        )}
                                    </div>

                                    {/* Overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 text-white transform translate-y-24 group-hover:translate-y-0 transition-transform duration-300">
                                        <h3 className="text-xl font-bold mb-1 text-white">{monastery.name}</h3>
                                        <p className="text-xs mb-4 text-gray-300 line-clamp-2">{monastery.description}</p>

                                        <div className="grid grid-cols-2 gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); onOpen360(monastery); }}
                                                className="btn text-xs py-2 bg-[var(--secondary)] text-[var(--dark)] hover:bg-yellow-400 border-none rounded shadow-sm font-medium"
                                            >
                                                <i className="fas fa-street-view mr-1"></i>
                                                {t('gallery.btn360')}
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); onOpenHeritageLens(monastery); }}
                                                className="btn text-xs py-2 bg-indigo-600 hover:bg-indigo-700 text-white border-none rounded shadow-sm font-medium"
                                            >
                                                <i className="fas fa-cube mr-1"></i>
                                                {t('gallery.btnVR')}
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleGetDirections(monastery); }}
                                                className="btn text-xs py-2 bg-green-600 hover:bg-green-700 text-white border-none rounded shadow-sm font-medium"
                                            >
                                                <i className="fas fa-directions mr-1"></i>
                                                {t('gallery.btnDirections')}
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); shareMonastery(monastery); }}
                                                className="btn text-xs py-2 bg-blue-600 hover:bg-blue-700 text-white border-none rounded shadow-sm font-medium"
                                            >
                                                <i className="fas fa-share-alt mr-1"></i>
                                                {t('gallery.btnShare')}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {hasMore && (
                            <div className="mt-12 text-center">
                                <button
                                    onClick={handleLoadMore}
                                    className="px-8 py-3 bg-white border border-gray-300 text-gray-700 rounded-full font-medium hover:bg-gray-50 hover:border-gray-400 transition-colors shadow-sm"
                                >
                                    {t('gallery.loadMore')} ({filteredMonasteries.length - visibleCount} remaining)
                                </button>
                            </div>
                        )}

                        <div className="mt-4 text-center text-sm text-gray-500">
                            Showing {Math.min(visibleCount, filteredMonasteries.length)} of {filteredMonasteries.length} monasteries
                        </div>
                    </>
                )}
            </div>

            <DirectionsModal
                isOpen={directionsOpen}
                onClose={() => { setDirectionsOpen(false); setSelectedForDirections(null); }}
                monastery={selectedForDirections}
            />
        </section>
    );
}
