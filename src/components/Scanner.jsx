import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Camera, Upload, Copy, ExternalLink, X, ScanLine, AlertTriangle } from 'lucide-react';
import useQRStore from '../store/useQRStore';

export default function Scanner() {
    const [mode, setMode] = useState('idle'); // idle | scanning | result | error
    const [result, setResult] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');
    const scannerRef = useRef(null);
    const fileRef = useRef(null);
    const addToast = useQRStore(s => s.addToast);

    // Cleanup on unmount
    useEffect(() => {
        return () => { stopScanner(); };
    }, []);

    const stopScanner = useCallback(() => {
        if (scannerRef.current) {
            scannerRef.current.stop().then(() => {
                scannerRef.current.clear();
                scannerRef.current = null;
            }).catch(() => {
                try { scannerRef.current?.clear(); } catch { }
                scannerRef.current = null;
            });
        }
        setMode('idle');
    }, []);

    const startScanner = async () => {
        setErrorMsg('');
        setResult(null);
        setMode('scanning');

        try {
            const { Html5Qrcode } = await import('html5-qrcode');

            // Make sure the container is clean
            const container = document.getElementById('scanner-feed');
            if (container) container.innerHTML = '';

            const scanner = new Html5Qrcode('scanner-feed', /* verbose= */ false);
            scannerRef.current = scanner;

            await scanner.start(
                { facingMode: 'environment' },
                {
                    fps: 15,
                    qrbox: { width: 220, height: 220 },
                    aspectRatio: 1.333,
                    disableFlip: false,
                },
                (decodedText) => {
                    setResult(decodedText);
                    setMode('result');
                    scanner.stop().then(() => scanner.clear()).catch(() => { });
                    scannerRef.current = null;
                    addToast({ type: 'success', message: 'QR code detected!' });
                },
                () => { /* ignore scanning failures — library scans every frame */ }
            );
        } catch (err) {
            console.error('Scanner start error:', err);
            setMode('error');
            if (typeof err === 'string' && err.includes('NotAllowedError')) {
                setErrorMsg('Camera permission denied. Allow camera access in your browser settings and reload.');
            } else if (typeof err === 'string' && err.includes('NotFoundError')) {
                setErrorMsg('No camera found. Try uploading an image instead.');
            } else {
                setErrorMsg('Could not start camera. Make sure no other app is using it, then try again.');
            }
        }
    };

    const handleFile = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setErrorMsg('');
        setResult(null);

        try {
            const { Html5Qrcode } = await import('html5-qrcode');
            const scanner = new Html5Qrcode('scanner-file-helper');
            const decoded = await scanner.scanFile(file, true);
            setResult(decoded);
            setMode('result');
            scanner.clear();
            addToast({ type: 'success', message: 'QR code found in image!' });
        } catch {
            setErrorMsg('No QR code found in this image. Try a clearer photo.');
            setMode('error');
        }
        e.target.value = '';
    };

    const detectType = (text) => {
        if (/^https?:\/\//i.test(text)) return { type: 'URL', action: 'Open Link' };
        if (/^WIFI:/i.test(text)) return { type: 'Wi-Fi' };
        if (/^BEGIN:VCARD/i.test(text)) return { type: 'vCard' };
        if (/^BEGIN:VEVENT/i.test(text)) return { type: 'Calendar' };
        if (/^mailto:/i.test(text)) return { type: 'Email' };
        if (/^tel:/i.test(text)) return { type: 'Phone' };
        if (/^geo:/i.test(text)) return { type: 'Location' };
        return { type: 'Text' };
    };

    const copyResult = () => {
        navigator.clipboard.writeText(result).then(
            () => addToast({ type: 'success', message: 'Copied!' }),
            () => addToast({ type: 'error', message: 'Copy failed.' })
        );
    };

    const scanAgain = () => {
        setResult(null);
        setErrorMsg('');
        setMode('idle');
    };

    const detected = result ? detectType(result) : null;

    return (
        <div className="scanner-page">
            <div className="scanner-hero">
                <ScanLine size={28} strokeWidth={1.5} />
                <h2>QR Scanner</h2>
                <p>Scan with camera or upload an image</p>
            </div>

            {/* ── Buttons ── */}
            <div className="scanner-actions">
                {mode === 'scanning' ? (
                    <motion.button className="btn-danger scanner-btn" onClick={stopScanner} whileTap={{ scale: 0.95 }}>
                        <X size={18} /> Stop Camera
                    </motion.button>
                ) : (
                    <motion.button className="btn-primary scanner-btn" onClick={startScanner} whileTap={{ scale: 0.95 }}>
                        <Camera size={18} /> Open Camera
                    </motion.button>
                )}
                <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} />
                <motion.button className="btn-secondary scanner-btn" onClick={() => fileRef.current?.click()} whileTap={{ scale: 0.95 }}>
                    <Upload size={18} /> Upload Image
                </motion.button>
            </div>

            {/* ── Camera Feed (html5-qrcode renders here) ── */}
            <div
                id="scanner-feed"
                className="scanner-viewfinder"
                style={{ display: mode === 'scanning' ? 'block' : 'none' }}
            />

            {/* ── Hidden helper for file scanning ── */}
            <div id="scanner-file-helper" style={{ display: 'none' }} />

            {/* ── Error ── */}
            {mode === 'error' && errorMsg && (
                <div className="scanner-error">
                    <AlertTriangle size={16} /> {errorMsg}
                    <button className="error-retry" onClick={scanAgain}>Try Again</button>
                </div>
            )}

            {/* ── Result ── */}
            {mode === 'result' && result && (
                <motion.div
                    className="scanner-result glass-card"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="result-badge">{detected?.type}</div>
                    <pre className="result-text">{result}</pre>
                    <div className="result-actions">
                        <button className="btn-secondary" onClick={copyResult}><Copy size={14} /> Copy</button>
                        {detected?.type === 'URL' && (
                            <a href={result} target="_blank" rel="noopener noreferrer" className="btn-primary result-link">
                                <ExternalLink size={14} /> Open Link
                            </a>
                        )}
                        <button className="btn-secondary" onClick={scanAgain}>Scan Again</button>
                    </div>
                </motion.div>
            )}

            <style>{`
        .scanner-page {
          max-width: 560px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .scanner-hero {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary);
        }
        .scanner-hero h2 { font-size: 22px; color: var(--text); font-weight: 700; }
        .scanner-hero p { font-size: 13px; }
        .scanner-actions {
          display: flex;
          gap: 10px;
          justify-content: center;
        }
        .scanner-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          font-size: 14px;
          font-weight: 600;
        }
        .btn-danger {
          background: #ef4444;
          color: white;
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
        }
        .btn-danger:hover { filter: brightness(1.1); }

        /* ── Camera viewfinder ── */
        .scanner-viewfinder {
          border-radius: var(--radius-lg);
          overflow: hidden;
          max-width: 480px;
          width: 100%;
          margin: 0 auto;
          background: #0a0a0a;
          min-height: 300px;
        }
        /* Style the html5-qrcode internal elements */
        .scanner-viewfinder video {
          border-radius: var(--radius-lg);
          width: 100% !important;
          object-fit: cover;
        }
        #scanner-feed img { display: none !important; }
        #qr-shaded-region { border-color: rgba(13,71,161,0.6) !important; }

        .scanner-error {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          justify-content: center;
          color: var(--error, #ef4444);
          font-size: 13px;
          padding: 14px 16px;
          background: rgba(239,68,68,0.06);
          border: 1px solid rgba(239,68,68,0.15);
          border-radius: var(--radius-md);
        }
        .error-retry {
          padding: 4px 12px;
          border-radius: var(--radius-md);
          background: var(--primary);
          color: white;
          border: none;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          margin-left: 4px;
        }
        .scanner-result {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .result-badge {
          display: inline-block;
          padding: 3px 10px;
          border-radius: var(--radius-pill);
          background: var(--primary-light);
          color: var(--primary);
          font-size: 11px;
          font-weight: 600;
          align-self: flex-start;
        }
        .dark .result-badge {
          background: rgba(41,121,255,0.12);
          color: var(--accent-vivid);
        }
        .result-text {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text);
          background: var(--bg);
          padding: 14px;
          border-radius: var(--radius-md);
          overflow-x: auto;
          white-space: pre-wrap;
          word-break: break-all;
        }
        .result-actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .result-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          padding: 8px 16px;
          border-radius: var(--radius-md);
          font-size: 13px;
        }
      `}</style>
        </div>
    );
}
