import React, { useState, useMemo } from 'react';
import ArchiveModal from './ArchiveModal';
import { ALL_ARCHIVE_ITEMS, ARCHIVE_CATEGORIES } from '../lib/archiveData';

export default function ArchiveBrowser({ isOpen, onClose }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedPeriod, setSelectedPeriod] = useState('all');
    const [selectedOrigin, setSelectedOrigin] = useState('all');
    const [selectedMaterial, setSelectedMaterial] = useState('all');
    const [selectedCondition, setSelectedCondition] = useState('all');
    const [selectedTags, setSelectedTags] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Extract unique filter options
    const periods = ['all', ...new Set(ALL_ARCHIVE_ITEMS.map(item => item.period))];
    const origins = ['all', ...new Set(ALL_ARCHIVE_ITEMS.map(item => item.origin))];
    const materials = ['all', ...new Set(ALL_ARCHIVE_ITEMS.flatMap(item => item.material.split(', ')))];
    const conditions = ['all', ...new Set(ALL_ARCHIVE_ITEMS.map(item => item.condition))];
    const allTags = [...new Set(ALL_ARCHIVE_ITEMS.flatMap(item => item.tags))];

    // Filter and search logic
    const filteredItems = useMemo(() => {
        return ALL_ARCHIVE_ITEMS.filter(item => {
            const searchLower = searchQuery.toLowerCase();
            const matchesSearch = !searchQuery ||
                item.title.toLowerCase().includes(searchLower) ||
                item.description.toLowerCase().includes(searchLower) ||
                (item.detailedDescription || '').toLowerCase().includes(searchLower) ||
                item.tags.some(tag => tag.toLowerCase().includes(searchLower));

            const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
            const matchesPeriod = selectedPeriod === 'all' || item.period === selectedPeriod;
            const matchesOrigin = selectedOrigin === 'all' || item.origin === selectedOrigin;
            const matchesMaterial = selectedMaterial === 'all' || item.material.includes(selectedMaterial);
            const matchesCondition = selectedCondition === 'all' || item.condition === selectedCondition;
            const matchesTags = selectedTags.length === 0 || selectedTags.every(tag => item.tags.includes(tag));

            return matchesSearch && matchesCategory && matchesPeriod && matchesOrigin && matchesMaterial && matchesCondition && matchesTags;
        });
    }, [searchQuery, selectedCategory, selectedPeriod, selectedOrigin, selectedMaterial, selectedCondition, selectedTags]);

    // Pagination
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const paginatedItems = filteredItems.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handleItemClick = (item) => {
        setSelectedItem(item);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setSelectedItem(null);
    };

    const toggleTag = (tag) => {
        setSelectedTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
        setCurrentPage(1);
    };

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedCategory('all');
        setSelectedPeriod('all');
        setSelectedOrigin('all');
        setSelectedMaterial('all');
        setSelectedCondition('all');
        setSelectedTags([]);
        setCurrentPage(1);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 z-10 shadow-sm">
                <div className="container py-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={onClose}
                                className="flex items-center gap-2 text-gray-600 hover:text-[var(--primary)] transition-colors font-medium"
                            >
                                <i className="fas fa-arrow-left"></i>
                                Back to Home
                            </button>
                            <h1 className="text-3xl font-bold text-[var(--primary)] pl-4 border-l border-gray-300">
                                <i className="fas fa-archive mr-3"></i>
                                Digital Archives Browser
                            </h1>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            <i className="fas fa-times text-2xl"></i>
                        </button>
                    </div>
                </div>
            </div>

            <div className="container py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Filters Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24 bg-[var(--light)] rounded-xl p-6 shadow-lg">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-xl font-bold text-[var(--primary)]">Filters</h3>
                                <button
                                    onClick={clearFilters}
                                    className="text-sm text-[var(--secondary)] hover:underline"
                                >
                                    Clear All
                                </button>
                            </div>

                            {/* Search */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    <i className="fas fa-search mr-2"></i>
                                    Search
                                </label>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                                    placeholder="Search artifacts..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
                                />
                            </div>

                            {/* Category Filter — Table 5.3 */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    <i className="fas fa-layer-group mr-2"></i>
                                    Category
                                </label>
                                <div className="space-y-1">
                                    <button
                                        onClick={() => { setSelectedCategory('all'); setCurrentPage(1); }}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                            selectedCategory === 'all'
                                            ? 'bg-[var(--primary)] text-white'
                                            : 'hover:bg-gray-100 text-gray-700'
                                        }`}
                                    >
                                        All Categories ({ALL_ARCHIVE_ITEMS.length})
                                    </button>
                                    {ARCHIVE_CATEGORIES.map(cat => (
                                        <button
                                            key={cat.id}
                                            onClick={() => { setSelectedCategory(cat.id); setCurrentPage(1); }}
                                            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex justify-between items-center ${
                                                selectedCategory === cat.id
                                                ? 'text-white'
                                                : 'hover:bg-gray-100 text-gray-700'
                                            }`}
                                            style={selectedCategory === cat.id ? { backgroundColor: cat.color } : {}}
                                        >
                                            <span><i className={`fas ${cat.icon} mr-2`}></i>{cat.label}</span>
                                            <span className="text-xs opacity-70">{cat.count}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Period Filter */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    <i className="fas fa-calendar mr-2"></i>
                                    Period
                                </label>
                                <select
                                    value={selectedPeriod}
                                    onChange={(e) => { setSelectedPeriod(e.target.value); setCurrentPage(1); }}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
                                >
                                    {periods.map(period => (
                                        <option key={period} value={period}>
                                            {period === 'all' ? 'All Periods' : period}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Origin Filter */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    <i className="fas fa-map-marker-alt mr-2"></i>
                                    Origin
                                </label>
                                <select
                                    value={selectedOrigin}
                                    onChange={(e) => { setSelectedOrigin(e.target.value); setCurrentPage(1); }}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
                                >
                                    {origins.map(origin => (
                                        <option key={origin} value={origin}>
                                            {origin === 'all' ? 'All Origins' : origin}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Material Filter */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    <i className="fas fa-layer-group mr-2"></i>
                                    Material
                                </label>
                                <select
                                    value={selectedMaterial}
                                    onChange={(e) => { setSelectedMaterial(e.target.value); setCurrentPage(1); }}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
                                >
                                    {materials.map(material => (
                                        <option key={material} value={material}>
                                            {material === 'all' ? 'All Materials' : material}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Condition Filter */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    <i className="fas fa-check-circle mr-2"></i>
                                    Condition
                                </label>
                                <select
                                    value={selectedCondition}
                                    onChange={(e) => { setSelectedCondition(e.target.value); setCurrentPage(1); }}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--secondary)]"
                                >
                                    {conditions.map(condition => (
                                        <option key={condition} value={condition}>
                                            {condition === 'all' ? 'All Conditions' : condition}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Tags */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    <i className="fas fa-tags mr-2"></i>
                                    Tags
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {allTags.map(tag => (
                                        <button
                                            key={tag}
                                            onClick={() => toggleTag(tag)}
                                            className={`px-2 py-1 rounded-full text-xs font-semibold transition-colors ${selectedTags.includes(tag)
                                                ? 'bg-[var(--secondary)] text-[var(--dark)]'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                                }`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    <div className="lg:col-span-3">
                        {/* Results Header */}
                        <div className="mb-6 flex justify-between items-center">
                            <p className="text-gray-600">
                                Found <span className="font-bold text-[var(--primary)]">{filteredItems.length}</span> artifacts
                            </p>
                            <p className="text-sm text-gray-500">
                                Page {currentPage} of {totalPages || 1}
                            </p>
                        </div>

                        {/* Results Grid */}
                        {paginatedItems.length > 0 ? (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                                    {paginatedItems.map(item => (
                                        <div
                                            key={item.id}
                                            onClick={() => handleItemClick(item)}
                                            className="group cursor-pointer bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                                        >
                                            <div className="relative h-48 overflow-hidden">
                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute top-2 right-2 bg-[var(--secondary)] text-[var(--dark)] px-2 py-1 rounded-full text-xs font-semibold">
                                                    {item.period}
                                                </div>
                                            </div>
                                            <div className="p-4">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-bold text-lg text-[var(--primary)] leading-tight flex-1">{item.title}</h3>
                                                </div>
                                                <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                                                <div className="flex items-center justify-between text-xs text-gray-500">
                                                    <span><i className="fas fa-map-marker-alt mr-1"></i>{item.origin}</span>
                                                    {item.category && (
                                                        <span
                                                            className="px-2 py-0.5 rounded-full text-white text-xs font-semibold"
                                                            style={{ backgroundColor: ARCHIVE_CATEGORIES.find(c => c.id === item.category)?.color || '#8b0000' }}
                                                        >
                                                            {ARCHIVE_CATEGORIES.find(c => c.id === item.category)?.label?.split(' ')[0]}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="flex justify-center gap-2">
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                            disabled={currentPage === 1}
                                            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                        >
                                            <i className="fas fa-chevron-left"></i>
                                        </button>
                                        {[...Array(totalPages)].map((_, i) => (
                                            <button
                                                key={i + 1}
                                                onClick={() => setCurrentPage(i + 1)}
                                                className={`px-4 py-2 rounded-lg ${currentPage === i + 1
                                                    ? 'bg-[var(--secondary)] text-[var(--dark)] font-bold'
                                                    : 'border border-gray-300 hover:bg-gray-50'
                                                    }`}
                                            >
                                                {i + 1}
                                            </button>
                                        ))}
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                            disabled={currentPage === totalPages}
                                            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                        >
                                            <i className="fas fa-chevron-right"></i>
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-16">
                                <i className="fas fa-search text-6xl text-gray-300 mb-4"></i>
                                <p className="text-xl text-gray-500">No artifacts found</p>
                                <p className="text-sm text-gray-400 mt-2">Try adjusting your filters</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Archive Modal */}
            <ArchiveModal
                isOpen={modalOpen}
                onClose={handleCloseModal}
                item={selectedItem}
            />
        </div>
    );
}
