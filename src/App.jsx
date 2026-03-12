import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import {
  QrCode, ScanLine, Layers, Clock, Sparkles, RotateCcw,
  Type, Palette, Download, X, Maximize2, Minimize2, ChevronDown
} from 'lucide-react';
import useQRStore from './store/useQRStore';
import useDarkMode from './hooks/useDarkMode';
import DarkModeToggle from './components/DarkModeToggle';
import InputTypeSelector from './components/InputTypeSelector';
import {
  URLForm, TextForm, EmailForm, PhoneForm, SMSForm,
  WiFiForm, VCardForm, CalendarForm, GeoForm, CryptoForm,
  WhatsAppForm, ZoomForm, AppStoreForm
} from './components/forms';
import Customizer from './components/Customizer';
import QRPreview from './components/QRPreview';
import ExportPanel from './components/ExportPanel';
import Scanner from './components/Scanner';
import BatchGenerator from './components/BatchGenerator';
import HistoryPanel from './components/HistoryPanel';
import TemplateGallery from './components/TemplateGallery';
import Toast from './components/Toast';

const FORMS = {
  url: URLForm, text: TextForm, email: EmailForm, phone: PhoneForm,
  sms: SMSForm, wifi: WiFiForm, vcard: VCardForm, calendar: CalendarForm,
  geo: GeoForm, crypto: CryptoForm, whatsapp: WhatsAppForm,
  zoom: ZoomForm, appstore: AppStoreForm,
};

const MAIN_TABS = [
  { id: 'generator', label: 'Create', icon: QrCode },
  { id: 'scanner', label: 'Scan', icon: ScanLine },
  { id: 'batch', label: 'Batch', icon: Layers },
  { id: 'templates', label: 'Presets', icon: Sparkles },
  { id: 'history', label: 'History', icon: Clock },
];

const SUB_TABS = [
  { id: 'content', label: 'Content', icon: Type },
  { id: 'style', label: 'Style', icon: Palette },
  { id: 'export', label: 'Export', icon: Download },
];

function App() {
  const { dark, toggle } = useDarkMode();
  const { activeTab, setActiveTab, data, resetStyle } = useQRStore();
  const [subTab, setSubTab] = useState('content');
  const [fullscreen, setFullscreen] = useState(false);

  const FormComponent = FORMS[data.type] || URLForm;

  /* Keyboard shortcuts */
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        document.querySelector('.export-btn')?.click();
      }
      if (e.key === 'Escape' && fullscreen) {
        setFullscreen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [fullscreen]);

  return (
    <div className="app">
      {/* ══ Header ══ */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-mark">
              <QrCode size={20} strokeWidth={2.2} />
            </div>
            <h1 className="brand-name">QR Studio <span className="brand-pro">Pro</span></h1>
          </div>

          <LayoutGroup>
            <nav className="main-nav" role="navigation" aria-label="Main">
              {MAIN_TABS.map(({ id, label, icon: Icon }) => (
                <motion.button
                  key={id}
                  className={`nav-tab ${activeTab === id ? 'active' : ''}`}
                  onClick={() => setActiveTab(id)}
                  whileTap={{ scale: 0.95 }}
                  aria-label={label}
                >
                  <Icon size={16} strokeWidth={activeTab === id ? 2.2 : 1.6} />
                  <span className="nav-label">{label}</span>
                  {activeTab === id && (
                    <motion.div className="nav-indicator" layoutId="navIndicator" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                  )}
                </motion.button>
              ))}
            </nav>
          </LayoutGroup>

          <DarkModeToggle dark={dark} toggle={toggle} />
        </div>
      </header>

      {/* ══ Main Content ══ */}
      <main className="app-main">
        <AnimatePresence mode="wait">
          {activeTab === 'generator' ? (
            <motion.div
              key="generator"
              className="gen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {/* ── QR Preview — Always visible at top ── */}
              <section className="qr-section">
                <div className="qr-hero glass-card">
                  <QRPreview />
                  <button
                    className="fullscreen-btn btn-icon"
                    onClick={() => setFullscreen(true)}
                    title="View fullscreen"
                    aria-label="View QR fullscreen"
                  >
                    <Maximize2 size={16} />
                  </button>
                </div>
              </section>

              {/* ── Sub-tab bar: Content / Style / Export ── */}
              <div className="sub-tabs">
                {SUB_TABS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    className={`sub-tab ${subTab === id ? 'active' : ''}`}
                    onClick={() => setSubTab(id)}
                  >
                    <Icon size={15} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* ── Sub-tab Content ── */}
              <AnimatePresence mode="wait">
                {subTab === 'content' && (
                  <motion.div
                    key="content"
                    className="sub-panel glass-card"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.12 }}
                  >
                    <InputTypeSelector />
                    <FormComponent />
                  </motion.div>
                )}
                {subTab === 'style' && (
                  <motion.div
                    key="style"
                    className="sub-panel glass-card"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.12 }}
                  >
                    <div className="style-header">
                      <h3>Customize Style</h3>
                      <button className="btn-ghost reset-btn" onClick={resetStyle}>
                        <RotateCcw size={13} /> Reset
                      </button>
                    </div>
                    <Customizer />
                  </motion.div>
                )}
                {subTab === 'export' && (
                  <motion.div
                    key="export"
                    className="sub-panel glass-card"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.12 }}
                  >
                    <ExportPanel />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : activeTab === 'scanner' ? (
            <motion.div key="scanner" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <Scanner />
            </motion.div>
          ) : activeTab === 'batch' ? (
            <motion.div key="batch" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <BatchGenerator />
            </motion.div>
          ) : activeTab === 'templates' ? (
            <motion.div key="templates" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <TemplateGallery />
            </motion.div>
          ) : (
            <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              <HistoryPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="app-footer">
        <p>QR Studio Pro — Built with precision ✦</p>
      </footer>

      {/* ══ Fullscreen — Projector Mode (QR only) ══ */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            className="projector-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreen(false)}
          >
            <motion.div
              className="projector-qr"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <QRPreview />
            </motion.div>
            <div className="projector-hint">Tap anywhere to close</div>
            <button className="projector-close" onClick={() => setFullscreen(false)} aria-label="Close">
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Toast />

      <style>{`
        .app {
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          flex-direction: column;
        }

        /* ══ Header ══ */
        .app-header {
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(24px) saturate(1.4);
          -webkit-backdrop-filter: blur(24px) saturate(1.4);
          background: var(--bg-glass);
          border-bottom: 1px solid var(--border);
        }
        .header-inner {
          max-width: 900px;
          margin: 0 auto;
          padding: 0 16px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
        .brand-mark {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, var(--primary), var(--accent-vivid));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .brand-name {
          font-size: 16px;
          font-weight: 700;
          letter-spacing: -0.03em;
        }
        .brand-pro {
          background: linear-gradient(135deg, var(--primary), var(--accent-vivid));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ══ Main Nav ══ */
        .main-nav {
          display: flex;
          gap: 2px;
          background: var(--bg-glass);
          padding: 3px;
          border-radius: var(--radius-pill);
          border: 1px solid var(--border);
        }
        .nav-tab {
          position: relative;
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 6px 12px;
          border-radius: var(--radius-pill);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          background: none;
          border: none;
          z-index: 1;
          transition: color 0.15s;
          white-space: nowrap;
        }
        .nav-tab:hover { color: var(--text); }
        .nav-tab:active { transform: none; }
        .nav-tab.active { color: var(--text); font-weight: 600; }
        .nav-indicator {
          position: absolute;
          inset: 0;
          background: var(--bg-elevated);
          border-radius: var(--radius-pill);
          box-shadow: var(--shadow-sm);
          z-index: -1;
        }
        .dark .nav-indicator { background: var(--neutral-800); }

        /* ══ Main ══ */
        .app-main {
          flex: 1;
          max-width: 600px;
          width: 100%;
          margin: 0 auto;
          padding: 16px;
        }

        /* ══ Generator ══ */
        .gen { display: flex; flex-direction: column; gap: 16px; }

        .qr-section { display: flex; justify-content: center; }
        .qr-hero {
          position: relative;
          padding: 24px;
          display: flex;
          justify-content: center;
          width: 100%;
          max-width: 380px;
        }
        .fullscreen-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          opacity: 0.5;
          transition: opacity 0.15s;
        }
        .qr-hero:hover .fullscreen-btn { opacity: 1; }

        /* ══ Sub-tabs ══ */
        .sub-tabs {
          display: flex;
          gap: 4px;
          background: var(--bg-elevated);
          padding: 4px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border);
        }
        .sub-tab {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 10px 8px;
          border-radius: var(--radius-md);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          background: none;
          border: none;
          transition: all 0.15s;
        }
        .sub-tab:active { transform: none; }
        .sub-tab:hover { color: var(--text); }
        .sub-tab.active {
          background: var(--primary);
          color: white;
          font-weight: 600;
          box-shadow: var(--shadow-sm);
        }

        /* ══ Sub-panel ══ */
        .sub-panel {
          padding: 20px;
        }
        .style-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }
        .style-header h3 {
          font-size: 15px;
          font-weight: 600;
        }
        .reset-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
        }

        /* ══ Footer ══ */
        .app-footer {
          text-align: center;
          padding: 16px;
          font-size: 12px;
          color: var(--text-muted);
          border-top: 1px solid var(--border);
        }

        /* ══ Projector Mode ══ */
        .projector-overlay {
          position: fixed;
          inset: 0;
          z-index: 999;
          background: #000;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .projector-qr {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .projector-qr .qr-preview { gap: 0; }
        .projector-qr .qr-canvas canvas,
        .projector-qr .qr-canvas svg {
          max-width: 70vmin !important;
          max-height: 70vmin !important;
          width: 70vmin !important;
          height: auto !important;
        }
        .projector-qr .qr-badge { display: none; }
        .projector-hint {
          position: absolute;
          bottom: 24px;
          color: rgba(255,255,255,0.3);
          font-size: 13px;
        }
        .projector-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: rgba(255,255,255,0.1);
          border: none;
          color: rgba(255,255,255,0.5);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .projector-overlay:hover .projector-close { opacity: 1; }

        /* ══ Responsive ══ */
        @media (max-width: 640px) {
          .header-inner { padding: 0 10px; height: 50px; }
          .brand-name { display: none; }
          .nav-label { display: none; }
          .nav-tab { padding: 6px 10px; }
          .main-nav { padding: 2px; }
          .app-main { padding: 10px; }
          .qr-hero { padding: 16px; max-width: 320px; }
          .sub-panel { padding: 14px; }
        }

        @media (max-width: 380px) {
          .brand-mark { display: none; }
          .nav-tab { padding: 5px 8px; gap: 3px; }
        }

        @media (min-width: 768px) {
          .app-main { max-width: 640px; padding: 24px; }
          .qr-hero { max-width: 420px; padding: 32px; }
          .header-inner { max-width: 960px; }
        }
      `}</style>
    </div>
  );
}

export default App;
