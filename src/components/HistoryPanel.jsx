import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Star, Search, Trash2, RotateCcw, Download, StarOff, Trash } from 'lucide-react';
import useQRStore from '../store/useQRStore';

export default function HistoryPanel() {
    const { history, deleteHistory, clearHistory, toggleFavourite, restoreFromHistory, addToast, setActiveTab } = useQRStore();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    const filtered = history.filter(h => {
        if (filter === 'favourites' && !h.favourite) return false;
        if (search) {
            const q = search.toLowerCase();
            return (h.label || '').toLowerCase().includes(q) ||
                (h.data?.type || '').toLowerCase().includes(q);
        }
        return true;
    });

    const exportHistory = () => {
        const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'qr-history.json';
        a.click();
        URL.revokeObjectURL(url);
        addToast({ type: 'success', message: 'History exported!' });
    };

    const handleRestore = (entry) => {
        restoreFromHistory(entry);
        setActiveTab('generator');
        addToast({ type: 'info', message: 'QR settings restored!' });
    };

    return (
        <div className="history-page">
            <div className="history-hero">
                <Clock size={28} strokeWidth={1.5} />
                <h2>History</h2>
                <p>Your previously generated QR codes</p>
            </div>

            {history.length > 0 && (
                <>
                    <div className="history-toolbar">
                        <div className="search-wrap">
                            <Search size={16} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search history..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="search-input"
                            />
                        </div>
                        <div className="filter-tabs">
                            <button className={`filter-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>All</button>
                            <button className={`filter-btn ${filter === 'favourites' ? 'active' : ''}`} onClick={() => setFilter('favourites')}>
                                <Star size={13} /> Starred
                            </button>
                        </div>
                    </div>

                    <div className="history-actions-bar">
                        <button className="btn-ghost" onClick={exportHistory}><Download size={14} /> Export JSON</button>
                        <button className="btn-ghost" onClick={clearHistory} style={{ color: 'var(--error)' }}><Trash size={14} /> Clear All</button>
                    </div>
                </>
            )}

            {filtered.length === 0 ? (
                <div className="history-empty">
                    <div className="empty-icon">📭</div>
                    <p>{history.length === 0 ? 'No QR codes generated yet' : 'No matching results'}</p>
                </div>
            ) : (
                <div className="history-list">
                    <AnimatePresence>
                        {filtered.map((entry) => (
                            <motion.div
                                key={entry.id}
                                className="history-item glass-card"
                                layout
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                whileHover={{ y: -2, boxShadow: 'var(--shadow-lg)' }}
                            >
                                <div className="history-info">
                                    <span className="history-type-badge">{entry.data?.type || 'url'}</span>
                                    <span className="history-label">{entry.label || 'Untitled'}</span>
                                    <span className="history-date">{new Date(entry.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className="history-item-actions">
                                    <button className="btn-icon" onClick={() => handleRestore(entry)} title="Restore"><RotateCcw size={14} /></button>
                                    <button className="btn-icon" onClick={() => toggleFavourite(entry.id)} title="Star">
                                        {entry.favourite ? <Star size={14} fill="var(--warning)" color="var(--warning)" /> : <StarOff size={14} />}
                                    </button>
                                    <button className="btn-icon" onClick={() => deleteHistory(entry.id)} title="Delete" style={{ color: 'var(--error)' }}><Trash2 size={14} /></button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            <style>{`
        .history-page {
          max-width: 640px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 24px;
        }
        .history-hero {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
        }
        .history-hero h2 { font-size: 24px; color: var(--text); }
        .history-hero p { font-size: 14px; }
        .history-toolbar {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .search-wrap {
          position: relative;
          flex: 1;
          min-width: 180px;
        }
        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .search-input {
          padding-left: 36px !important;
        }
        .filter-tabs {
          display: flex;
          gap: 4px;
        }
        .filter-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 8px 14px;
          border-radius: var(--radius-pill);
          font-size: 13px;
          color: var(--text-secondary);
          background: var(--bg-glass);
          border: 1px solid var(--border);
        }
        .filter-btn.active {
          background: var(--primary-light);
          color: var(--primary);
          border-color: transparent;
          font-weight: 600;
        }
        .dark .filter-btn.active {
          background: rgba(41,121,255,0.12);
          color: var(--accent-vivid);
        }
        .history-actions-bar {
          display: flex;
          justify-content: space-between;
        }
        .history-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .history-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          cursor: default;
          transition: transform 0.15s;
        }
        .history-info {
          display: flex;
          align-items: center;
          gap: 10px;
          overflow: hidden;
          min-width: 0;
        }
        .history-type-badge {
          padding: 2px 8px;
          border-radius: var(--radius-pill);
          background: var(--primary-light);
          color: var(--primary);
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          flex-shrink: 0;
        }
        .dark .history-type-badge {
          background: rgba(41,121,255,0.12);
          color: var(--accent-vivid);
        }
        .history-label {
          font-size: 14px;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .history-date {
          font-size: 12px;
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .history-item-actions {
          display: flex;
          gap: 4px;
          flex-shrink: 0;
          margin-left: 8px;
        }
        .history-empty {
          text-align: center;
          padding: 60px 20px;
          color: var(--text-muted);
        }
        .empty-icon { font-size: 40px; margin-bottom: 12px; }
      `}</style>
        </div>
    );
}
