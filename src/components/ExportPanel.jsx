import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Image, FileCode, FileText, Copy, Share2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import useQRStore from '../store/useQRStore';

export default function ExportPanel() {
    const addToast = useQRStore(s => s.addToast);
    const addToHistory = useQRStore(s => s.addToHistory);
    const data = useQRStore(s => s.data);
    const style = useQRStore(s => s.style);
    const [activeBtn, setActiveBtn] = useState(null);

    const getQR = () => window.__qrInstance;

    const saveToHistory = () => {
        addToHistory({
            data: { ...data },
            style: { ...style, logo: null },
            label: data.fields?.url || data.fields?.text || data.fields?.ssid || data.fields?.firstName || data.type,
        });
    };

    const handleDownload = async (format) => {
        setActiveBtn(format);
        const qr = getQR();
        if (!qr) {
            addToast({ type: 'error', message: 'QR not ready. Try again.' });
            setActiveBtn(null);
            return;
        }
        try {
            if (format === 'pdf') {
                const blob = await qr.getRawData('png');
                if (!blob) throw new Error('No data');
                const url = URL.createObjectURL(blob);
                const img = new window.Image();
                img.onload = () => {
                    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
                    const pageW = pdf.internal.pageSize.getWidth();
                    const qrSize = 80;
                    pdf.addImage(url, 'PNG', (pageW - qrSize) / 2, 40, qrSize, qrSize);
                    if (style.labelText) {
                        pdf.setFontSize(16);
                        pdf.text(style.labelText, pageW / 2, 40 + qrSize + 12, { align: 'center' });
                    }
                    pdf.save('qr-studio-pro.pdf');
                    URL.revokeObjectURL(url);
                    addToast({ type: 'success', message: 'PDF saved!' });
                    saveToHistory();
                };
                img.src = url;
            } else {
                const ext = format === 'webp' ? 'png' : format;
                await qr.download({ name: 'qr-studio-pro', extension: ext });
                addToast({ type: 'success', message: `${format.toUpperCase()} saved!` });
                saveToHistory();
            }
        } catch (err) {
            addToast({ type: 'error', message: 'Download failed. Try again.' });
        }
        setTimeout(() => setActiveBtn(null), 500);
    };

    const handleCopy = async () => {
        setActiveBtn('copy');
        try {
            const qr = getQR();
            if (!qr) throw new Error('No QR');
            const blob = await qr.getRawData('png');
            if (!blob) throw new Error('No data');
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
            addToast({ type: 'success', message: 'Copied!' });
        } catch {
            addToast({ type: 'error', message: 'Copy failed — try downloading.' });
        }
        setTimeout(() => setActiveBtn(null), 500);
    };

    const handleShare = async () => {
        if (!navigator.share) {
            addToast({ type: 'info', message: 'Share not supported in this browser.' });
            return;
        }
        try {
            const qr = getQR();
            if (!qr) throw new Error('No QR');
            const blob = await qr.getRawData('png');
            if (!blob) throw new Error('No data');
            const file = new File([blob], 'qr-code.png', { type: 'image/png' });
            await navigator.share({ files: [file], title: 'QR Code' });
        } catch { /* user cancelled */ }
    };

    return (
        <div className="export">
            <h3 className="export-title">Download & Share</h3>

            <div className="export-formats">
                {[
                    { key: 'png', label: 'PNG', icon: Image, desc: 'Best for web' },
                    { key: 'svg', label: 'SVG', icon: FileCode, desc: 'Scalable vector' },
                    { key: 'pdf', label: 'PDF', icon: FileText, desc: 'Print-ready' },
                ].map(({ key, label, icon: Icon, desc }) => (
                    <motion.button
                        key={key}
                        className={`format-btn ${activeBtn === key ? 'pulse' : ''}`}
                        onClick={() => handleDownload(key)}
                        whileTap={{ scale: 0.96 }}
                    >
                        <Icon size={18} />
                        <span className="format-label">{label}</span>
                        <span className="format-desc">{desc}</span>
                    </motion.button>
                ))}
            </div>

            <div className="export-row">
                <motion.button className="action-btn" onClick={handleCopy} whileTap={{ scale: 0.96 }}>
                    <Copy size={15} /> Copy
                </motion.button>
                <motion.button className="action-btn" onClick={handleShare} whileTap={{ scale: 0.96 }}>
                    <Share2 size={15} /> Share
                </motion.button>
                <motion.button className="action-btn" onClick={() => handleDownload('webp')} whileTap={{ scale: 0.96 }}>
                    <Download size={15} /> WebP
                </motion.button>
            </div>

            <style>{`
        .export { display: flex; flex-direction: column; gap: 14px; }
        .export-title {
          font-size: 15px;
          font-weight: 600;
          font-family: var(--font-display);
        }
        .export-formats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .format-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 16px 8px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--primary), var(--accent));
          color: white;
          border: none;
          transition: all 0.15s;
        }
        .format-btn:hover {
          filter: brightness(1.1);
          box-shadow: var(--shadow-glow);
        }
        .format-btn.pulse {
          animation: dl-pulse 0.5s ease;
        }
        @keyframes dl-pulse {
          0% { box-shadow: 0 0 0 0 rgba(13,71,161,0.4); }
          70% { box-shadow: 0 0 0 10px rgba(13,71,161,0); }
          100% { box-shadow: none; }
        }
        .format-label { font-size: 14px; font-weight: 700; letter-spacing: 0.02em; }
        .format-desc { font-size: 10px; opacity: 0.8; }
        .export-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          padding: 10px 8px;
          border-radius: var(--radius-md);
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          color: var(--text);
          font-size: 13px;
          font-weight: 500;
          transition: all 0.15s;
        }
        .action-btn:hover {
          border-color: var(--border-active);
          background: var(--primary-light);
        }
        .dark .action-btn:hover { background: var(--neutral-800); }
      `}</style>
        </div>
    );
}
