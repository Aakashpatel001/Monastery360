import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { getFavourites, removeFavourite } from '../lib/OfflineManager';

export default function FavouritesPanel({ isOpen, onClose }) {
    const { t } = useTranslation('common');
    const [favourites, setFavourites] = useState([]);
    const [loading, setLoading] = useState(false);

    const loadFavourites = useCallback(async () => {
        setLoading(true);
        try {
            const items = await getFavourites();
            setFavourites(items);
        } catch (e) {
            console.error('Failed to load favourites:', e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (isOpen) loadFavourites();
    }, [isOpen, loadFavourites]);

    const handleRemove = async (id) => {
        await removeFavourite(id);
        setFavourites(prev => prev.filter(f => f.id !== id));
    };

    if (!isOpen) return null;

    const monasteries = favourites.filter(f => f.type === 'monastery' || !f.type);
    const artifacts = favourites.filter(f => f.type === 'artifact');

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-[3000] backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Slide-out Panel */}
            <div className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-[3001] shadow-2xl flex flex-col animate-slide-in-right">
                {/* Header */}
                <div className="bg-gradient-to-r from-[#8b0000] to-[#c0392b] text-white px-6 py-5 flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold">
                            <i className="fas fa-heart mr-2 text-pink-300"></i>
                            {t('favourites.title')}
                        </h2>
                        <p className="text-sm opacity-75 mt-0.5">{favourites.length} saved items</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                    >
                        <i className="fas fa-times"></i>
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-4">
                    {loading && (
                        <div className="flex justify-center items-center h-40">
                            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-[#8b0000]"></div>
                        </div>
                    )}

                    {!loading && favourites.length === 0 && (
                        <div className="flex flex-col items-center justify-center h-60 text-center text-gray-400">
                            <i className="fas fa-heart text-5xl mb-4 text-gray-200"></i>
                            <p className="text-sm px-4 leading-relaxed">{t('favourites.empty')}</p>
                        </div>
                    )}

                    {!loading && monasteries.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                                <i className="fas fa-torii-gate mr-1"></i>
                                {t('favourites.monastery')} ({monasteries.length})
                            </h3>
                            <div className="space-y-3">
                                {monasteries.map(item => (
                                    <FavouriteCard
                                        key={item.id}
                                        item={item}
                                        onRemove={handleRemove}
                                        removeLabel={t('favourites.remove')}
                                        viewLabel={t('favourites.view')}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {!loading && artifacts.length > 0 && (
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                                <i className="fas fa-scroll mr-1"></i>
                                {t('favourites.artifact')} ({artifacts.length})
                            </h3>
                            <div className="space-y-3">
                                {artifacts.map(item => (
                                    <FavouriteCard
                                        key={item.id}
                                        item={item}
                                        onRemove={handleRemove}
                                        removeLabel={t('favourites.remove')}
                                        viewLabel={t('favourites.view')}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                {favourites.length > 0 && (
                    <div className="px-4 py-4 border-t border-gray-100 bg-gray-50">
                        <p className="text-xs text-gray-500 text-center">
                            <i className="fas fa-database mr-1"></i>
                            Saved locally · Available offline
                        </p>
                    </div>
                )}
            </div>

            <style jsx global>{`
                @keyframes slide-in-right {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in-right {
                    animation: slide-in-right 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                }
            `}</style>
        </>
    );
}

function FavouriteCard({ item, onRemove, removeLabel, viewLabel }) {
    const thumbnail = item.thumbnail || item.filePath || item.image || null;
    const name = item.name || item.title || 'Unknown';

    return (
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 group hover:bg-gray-100 transition-colors">
            {thumbnail ? (
                <img
                    src={thumbnail}
                    alt={name}
                    className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                    onError={e => { e.target.style.display = 'none'; }}
                />
            ) : (
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#8b0000] to-[#c0392b] flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-torii-gate text-white text-xl"></i>
                </div>
            )}

            <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm truncate">{name}</p>
                {item.district && (
                    <p className="text-xs text-gray-500 mt-0.5">
                        <i className="fas fa-map-marker-alt mr-1 text-[#8b0000]"></i>
                        {item.district} Sikkim
                    </p>
                )}
                {item.savedAt && (
                    <p className="text-xs text-gray-400 mt-0.5">
                        {new Date(item.savedAt).toLocaleDateString()}
                    </p>
                )}
            </div>

            <button
                onClick={() => onRemove(item.id)}
                className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center transition-colors flex-shrink-0"
                title={removeLabel}
            >
                <i className="fas fa-trash text-xs"></i>
            </button>
        </div>
    );
}
