import { create } from 'zustand';

const DEFAULT_STYLE = {
    fgColor: '#0A0A0A',
    bgColor: '#FFFFFF',
    gradientEnabled: false,
    gradientColor1: '#0D47A1',
    gradientColor2: '#1565C0',
    gradientType: 'linear',
    gradientAngle: 135,
    dotStyle: 'square',
    cornerSquareStyle: 'square',
    cornerDotStyle: 'square',
    logo: null,
    logoSize: 0.25,
    logoBg: 'none',
    logoMargin: 4,
    size: 800,
    errorCorrection: 'M',
    quietZone: 2,
    frameEnabled: false,
    frameColor: '#0D47A1',
    labelText: '',
    labelFont: 'DM Sans',
    labelColor: '#0A0A0A',
    labelBgColor: 'transparent',
    bgTransparent: false,
};

const DEFAULT_DATA = {
    type: 'url',
    content: '',
    fields: {},
};

const loadHistory = () => {
    try {
        const saved = localStorage.getItem('qr-studio-history');
        return saved ? JSON.parse(saved) : [];
    } catch { return []; }
};

const saveHistory = (history) => {
    try {
        localStorage.setItem('qr-studio-history', JSON.stringify(history.slice(0, 100)));
    } catch { /* quota exceeded */ }
};

const useQRStore = create((set, get) => ({
    /* ── QR Data ── */
    data: { ...DEFAULT_DATA },
    setData: (data) => set({ data: { ...get().data, ...data } }),
    setDataType: (type) => set({ data: { type, content: '', fields: {} } }),

    /* ── QR Style ── */
    style: { ...DEFAULT_STYLE },
    setStyle: (style) => set({ style: { ...get().style, ...style } }),
    resetStyle: () => set({ style: { ...DEFAULT_STYLE } }),

    /* ── Active Tab ── */
    activeTab: 'generator',
    setActiveTab: (tab) => set({ activeTab: tab }),

    /* ── History ── */
    history: loadHistory(),
    addToHistory: (entry) => {
        const newEntry = {
            id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
            timestamp: Date.now(),
            favourite: false,
            ...entry,
        };
        const updated = [newEntry, ...get().history].slice(0, 100);
        saveHistory(updated);
        set({ history: updated });
    },
    deleteHistory: (id) => {
        const updated = get().history.filter(h => h.id !== id);
        saveHistory(updated);
        set({ history: updated });
    },
    clearHistory: () => {
        localStorage.removeItem('qr-studio-history');
        set({ history: [] });
    },
    toggleFavourite: (id) => {
        const updated = get().history.map(h =>
            h.id === id ? { ...h, favourite: !h.favourite } : h
        );
        saveHistory(updated);
        set({ history: updated });
    },
    restoreFromHistory: (entry) => {
        set({
            data: { ...entry.data },
            style: { ...DEFAULT_STYLE, ...entry.style },
        });
    },

    /* ── Templates ── */
    applyTemplate: (template) => {
        set({
            data: { ...get().data, ...template.data },
            style: { ...DEFAULT_STYLE, ...template.style },
        });
    },

    /* ── Toasts ── */
    toasts: [],
    addToast: (toast) => {
        const id = Date.now();
        set({ toasts: [...get().toasts, { id, ...toast }] });
        setTimeout(() => {
            set({ toasts: get().toasts.filter(t => t.id !== id) });
        }, 3500);
    },
}));

export default useQRStore;
export { DEFAULT_STYLE, DEFAULT_DATA };
