import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Download, Table, Loader, CheckCircle, AlertCircle } from 'lucide-react';
import Papa from 'papaparse';
import QRCodeStyling from 'qr-code-styling';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import useQRStore from '../store/useQRStore';

export default function BatchGenerator() {
    const [rows, setRows] = useState([]);
    const [processing, setProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [summary, setSummary] = useState(null);
    const fileRef = useRef(null);
    const style = useQRStore(s => s.style);
    const addToast = useQRStore(s => s.addToast);

    const handleCSV = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (result) => {
                setRows(result.data);
                setSummary(null);
                setProgress(0);
            },
            error: () => addToast({ type: 'error', message: 'Failed to parse CSV file.' }),
        });
    };

    const generate = async () => {
        if (rows.length === 0) return;
        setProcessing(true);
        setProgress(0);
        setSummary(null);

        const zip = new JSZip();
        let success = 0;
        let failed = 0;

        for (let i = 0; i < rows.length; i++) {
            const row = rows[i];
            const content = row.content || row.url || row.text || '';
            const label = row.label || row.name || `qr_${i + 1}`;

            if (!content) { failed++; continue; }

            try {
                const qr = new QRCodeStyling({
                    width: style.size || 800,
                    height: style.size || 800,
                    data: content,
                    margin: (style.quietZone || 2) * 8,
                    dotsOptions: {
                        type: style.dotStyle || 'square',
                        color: style.fgColor || '#000000',
                    },
                    cornersSquareOptions: { type: style.cornerSquareStyle || 'square' },
                    cornersDotOptions: { type: style.cornerDotStyle || 'square' },
                    backgroundOptions: { color: style.bgColor || '#FFFFFF' },
                    qrOptions: { errorCorrectionLevel: style.errorCorrection || 'M' },
                });

                const blob = await qr.getRawData('png');
                if (blob) {
                    zip.file(`${label.replace(/[^a-zA-Z0-9_-]/g, '_')}.png`, blob);
                    success++;
                } else { failed++; }
            } catch { failed++; }

            setProgress(Math.round(((i + 1) / rows.length) * 100));
        }

        const zipBlob = await zip.generateAsync({ type: 'blob' });
        saveAs(zipBlob, 'qr-batch.zip');
        setSummary({ success, failed });
        setProcessing(false);
        addToast({ type: 'success', message: `Batch complete! ${success} QR codes generated.` });
    };

    return (
        <div className="batch-page">
            <div className="batch-hero">
                <Table size={28} strokeWidth={1.5} />
                <h2>Batch Generator</h2>
                <p>Upload a CSV to generate hundreds of QR codes at once</p>
            </div>

            <div className="batch-info glass-card" style={{ padding: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong>CSV Format:</strong> Include a <code>content</code> column (required) and an optional <code>label</code> column for filenames.
            </div>

            <input ref={fileRef} type="file" accept=".csv" onChange={handleCSV} style={{ display: 'none' }} />
            <motion.button className="btn-primary" onClick={() => fileRef.current?.click()} whileTap={{ scale: 0.95 }} style={{ alignSelf: 'center', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Upload size={16} /> Upload CSV
            </motion.button>

            {rows.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="batch-preview glass-card">
                        <h3 style={{ fontSize: '14px', marginBottom: '12px' }}>Preview ({rows.length} rows)</h3>
                        <div className="batch-table-wrap">
                            <table className="batch-table">
                                <thead>
                                    <tr>
                                        {Object.keys(rows[0]).map(k => <th key={k}>{k}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {rows.slice(0, 5).map((row, i) => (
                                        <tr key={i}>
                                            {Object.values(row).map((v, j) => <td key={j}>{String(v).slice(0, 60)}</td>)}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {rows.length > 5 && (
                            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px' }}>
                                ...and {rows.length - 5} more rows
                            </p>
                        )}
                    </div>

                    <motion.button
                        className="btn-primary"
                        onClick={generate}
                        disabled={processing}
                        whileTap={{ scale: 0.95 }}
                        style={{ marginTop: '16px', display: 'flex', gap: '8px', alignItems: 'center', alignSelf: 'center', width: '100%', justifyContent: 'center' }}
                    >
                        {processing ? <Loader size={16} className="spin" /> : <Download size={16} />}
                        {processing ? `Generating... ${progress}%` : `Generate ${rows.length} QR Codes`}
                    </motion.button>

                    {processing && (
                        <div className="progress-bar-wrap">
                            <motion.div className="progress-bar-fill" animate={{ width: `${progress}%` }} transition={{ duration: 0.2 }} />
                        </div>
                    )}

                    {summary && (
                        <motion.div className="batch-summary glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="summary-item success">
                                <CheckCircle size={18} /> {summary.success} generated
                            </div>
                            {summary.failed > 0 && (
                                <div className="summary-item error">
                                    <AlertCircle size={18} /> {summary.failed} failed
                                </div>
                            )}
                        </motion.div>
                    )}
                </motion.div>
            )}

            <style>{`
        .batch-page {
          max-width: 640px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 24px;
        }
        .batch-hero {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
        }
        .batch-hero h2 { font-size: 24px; color: var(--text); }
        .batch-hero p { font-size: 14px; }
        .batch-preview { padding: 20px; }
        .batch-table-wrap { overflow-x: auto; }
        .batch-table {
          width: 100%;
          font-size: 13px;
          border-collapse: collapse;
        }
        .batch-table th, .batch-table td {
          padding: 8px 12px;
          text-align: left;
          border-bottom: 1px solid var(--border);
        }
        .batch-table th {
          font-weight: 600;
          color: var(--text-secondary);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .batch-table td { color: var(--text); }
        .progress-bar-wrap {
          height: 4px;
          background: var(--neutral-200);
          border-radius: 2px;
          margin-top: 12px;
          overflow: hidden;
        }
        .dark .progress-bar-wrap { background: var(--neutral-700); }
        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--accent-vivid));
          border-radius: 2px;
        }
        .batch-summary {
          padding: 16px;
          display: flex;
          gap: 16px;
          margin-top: 12px;
        }
        .summary-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 500;
        }
        .summary-item.success { color: var(--success); }
        .summary-item.error { color: var(--error); }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
}
