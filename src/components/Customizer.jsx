import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Palette, Circle, Square, Image, Frame, Maximize, Check } from 'lucide-react';
import useQRStore from '../store/useQRStore';

const DOT_STYLES = ['square', 'rounded', 'dots', 'classy', 'classy-rounded', 'extra-rounded'];
const CORNER_SQ_STYLES = ['square', 'extra-rounded', 'dot'];
const CORNER_DOT_STYLES = ['square', 'dot'];
const LABEL_FONTS = ['DM Sans', 'Syne', 'Georgia', 'Courier New', 'Arial', 'JetBrains Mono'];
const EC_LEVELS = [
    { value: 'L', label: 'L — 7% recovery', desc: 'Best for clean scans' },
    { value: 'M', label: 'M — 15% recovery', desc: 'Recommended default' },
    { value: 'Q', label: 'Q — 25% recovery', desc: 'Good with logos' },
    { value: 'H', label: 'H — 30% recovery', desc: 'Best for logos/damage' },
];

function Section({ title, icon: Icon, children, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div className="customizer-section">
            <button className="section-header" onClick={() => setOpen(!open)} aria-expanded={open}>
                <div className="section-title">
                    <Icon size={16} strokeWidth={1.8} />
                    <span>{title}</span>
                </div>
                <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={16} />
                </motion.div>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        className="section-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div className="section-inner">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ColorInput({ label, value, onChange, id }) {
    return (
        <div className="color-input-group">
            <label htmlFor={id}>{label}</label>
            <div className="color-row">
                <div className="color-swatch-wrap">
                    <input type="color" id={id} value={value} onChange={(e) => onChange(e.target.value)} className="color-input" aria-label={label} />
                    <div className="color-swatch" style={{ background: value }} />
                </div>
                <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="hex-input" maxLength={7} />
            </div>
        </div>
    );
}

function StyleGrid({ options, value, onChange, label }) {
    return (
        <div>
            <label>{label}</label>
            <div className="style-grid">
                {options.map(opt => (
                    <button
                        key={opt}
                        className={`style-option ${value === opt ? 'selected' : ''}`}
                        onClick={() => onChange(opt)}
                        title={opt}
                    >
                        <span className="style-label">{opt.replace('-', ' ')}</span>
                        {value === opt && <Check size={14} className="check-icon" />}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default function Customizer() {
    const { style, setStyle } = useQRStore();
    const fileRef = useRef(null);

    const handleLogo = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setStyle({ logo: reader.result });
        reader.readAsDataURL(file);
    };

    return (
        <div className="customizer">
            {/* Colors */}
            <Section title="Colors" icon={Palette} defaultOpen={true}>
                <ColorInput label="Foreground" value={style.fgColor} onChange={(v) => setStyle({ fgColor: v })} id="fg-color" />
                <ColorInput label="Background" value={style.bgColor} onChange={(v) => setStyle({ bgColor: v })} id="bg-color" />
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                    <input type="checkbox" id="bg-transparent" checked={style.bgTransparent} onChange={(e) => setStyle({ bgTransparent: e.target.checked })} style={{ width: 'auto' }} />
                    <label htmlFor="bg-transparent" style={{ margin: 0 }}>Transparent background</label>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
                    <input type="checkbox" id="gradient-toggle" checked={style.gradientEnabled} onChange={(e) => setStyle({ gradientEnabled: e.target.checked })} style={{ width: 'auto' }} />
                    <label htmlFor="gradient-toggle" style={{ margin: 0 }}>Use gradient</label>
                </div>
                {style.gradientEnabled && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <ColorInput label="Gradient Start" value={style.gradientColor1} onChange={(v) => setStyle({ gradientColor1: v })} id="grad-1" />
                        <ColorInput label="Gradient End" value={style.gradientColor2} onChange={(v) => setStyle({ gradientColor2: v })} id="grad-2" />
                        <div>
                            <label htmlFor="grad-type">Gradient Type</label>
                            <select id="grad-type" value={style.gradientType} onChange={(e) => setStyle({ gradientType: e.target.value })}>
                                <option value="linear">Linear</option>
                                <option value="radial">Radial</option>
                            </select>
                        </div>
                        {style.gradientType === 'linear' && (
                            <div>
                                <label htmlFor="grad-angle">Angle: {style.gradientAngle}°</label>
                                <input id="grad-angle" type="range" min={0} max={360} value={style.gradientAngle} onChange={(e) => setStyle({ gradientAngle: parseInt(e.target.value) })} />
                            </div>
                        )}
                    </motion.div>
                )}
            </Section>

            {/* Dot Style */}
            <Section title="Dot Style" icon={Circle}>
                <StyleGrid options={DOT_STYLES} value={style.dotStyle} onChange={(v) => setStyle({ dotStyle: v })} label="Pattern" />
            </Section>

            {/* Corners */}
            <Section title="Corners" icon={Square}>
                <StyleGrid options={CORNER_SQ_STYLES} value={style.cornerSquareStyle} onChange={(v) => setStyle({ cornerSquareStyle: v })} label="Corner Squares" />
                <div style={{ marginTop: '12px' }}>
                    <StyleGrid options={CORNER_DOT_STYLES} value={style.cornerDotStyle} onChange={(v) => setStyle({ cornerDotStyle: v })} label="Corner Dots" />
                </div>
            </Section>

            {/* Logo */}
            <Section title="Logo" icon={Image}>
                <input ref={fileRef} type="file" accept="image/png,image/svg+xml,image/jpeg" onChange={handleLogo} style={{ display: 'none' }} />
                <button className="btn-secondary" onClick={() => fileRef.current?.click()} style={{ width: '100%' }}>
                    {style.logo ? '✓ Logo Uploaded — Change' : 'Upload Logo Image'}
                </button>
                {style.logo && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img src={style.logo} alt="Logo preview" style={{ width: '48px', height: '48px', objectFit: 'contain', borderRadius: '8px', border: '1px solid var(--border)' }} />
                            <button className="btn-ghost" onClick={() => setStyle({ logo: null })} style={{ color: 'var(--error)' }}>Remove</button>
                        </div>
                        <div>
                            <label htmlFor="logo-size">Logo Size: {Math.round(style.logoSize * 100)}%</label>
                            <input id="logo-size" type="range" min={0.1} max={0.4} step={0.01} value={style.logoSize} onChange={(e) => setStyle({ logoSize: parseFloat(e.target.value) })} />
                        </div>
                        <div>
                            <label htmlFor="logo-margin">Logo Margin: {style.logoMargin}px</label>
                            <input id="logo-margin" type="range" min={0} max={20} value={style.logoMargin} onChange={(e) => setStyle({ logoMargin: parseInt(e.target.value) })} />
                        </div>
                    </motion.div>
                )}
            </Section>

            {/* Frame & Label */}
            <Section title="Frame & Label" icon={Frame}>
                <div>
                    <label htmlFor="label-text">Label Text</label>
                    <input id="label-text" placeholder="Scan Me" value={style.labelText} onChange={(e) => setStyle({ labelText: e.target.value })} />
                </div>
                {style.labelText && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                            <label htmlFor="label-font">Font</label>
                            <select id="label-font" value={style.labelFont} onChange={(e) => setStyle({ labelFont: e.target.value })}>
                                {LABEL_FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                            </select>
                        </div>
                        <ColorInput label="Label Color" value={style.labelColor} onChange={(v) => setStyle({ labelColor: v })} id="label-color" />
                    </motion.div>
                )}
            </Section>

            {/* Size & Quality */}
            <Section title="Size & Quality" icon={Maximize}>
                <div>
                    <label htmlFor="qr-size">Size: {style.size}px</label>
                    <input id="qr-size" type="range" min={128} max={4096} step={64} value={style.size} onChange={(e) => setStyle({ size: parseInt(e.target.value) })} />
                </div>
                <div style={{ marginTop: '12px' }}>
                    <label>Error Correction</label>
                    <div className="ec-grid">
                        {EC_LEVELS.map(ec => (
                            <button
                                key={ec.value}
                                className={`ec-option ${style.errorCorrection === ec.value ? 'selected' : ''}`}
                                onClick={() => setStyle({ errorCorrection: ec.value })}
                                title={ec.desc}
                            >
                                <strong>{ec.value}</strong>
                                <span>{ec.desc}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div style={{ marginTop: '12px' }}>
                    <label htmlFor="quiet-zone">Quiet Zone: {style.quietZone} modules</label>
                    <input id="quiet-zone" type="range" min={0} max={8} value={style.quietZone} onChange={(e) => setStyle({ quietZone: parseInt(e.target.value) })} />
                </div>
            </Section>

            <style>{`
        .customizer {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .customizer-section {
          border-bottom: 1px solid var(--border);
        }
        .customizer-section:last-child { border-bottom: none; }
        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 14px 0;
          background: none;
          color: var(--text);
          font-size: 14px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }
        .section-header:active { transform: none; }
        .section-title {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .section-body { overflow: hidden; }
        .section-inner { padding: 0 0 16px; }
        .color-input-group { margin-bottom: 8px; }
        .color-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .color-swatch-wrap {
          position: relative;
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          overflow: hidden;
          border: 1px solid var(--border);
          flex-shrink: 0;
        }
        .color-input {
          position: absolute;
          inset: -4px;
          width: 48px;
          height: 48px;
          cursor: pointer;
          opacity: 0;
          padding: 0;
          border: none;
        }
        .color-swatch {
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .hex-input {
          font-family: var(--font-mono) !important;
          font-size: 13px !important;
          width: 90px !important;
          text-transform: uppercase;
        }
        .style-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 6px;
          margin-top: 6px;
        }
        .style-option {
          position: relative;
          padding: 10px 8px;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          background: var(--bg-elevated);
          font-size: 11px;
          color: var(--text-secondary);
          text-transform: capitalize;
          text-align: center;
          transition: all 0.15s;
        }
        .style-option:hover { border-color: var(--border-active); }
        .style-option.selected {
          border-color: var(--primary);
          background: var(--primary-light);
          color: var(--primary);
          font-weight: 600;
        }
        .dark .style-option.selected {
          background: rgba(41,121,255,0.12);
          border-color: var(--accent-vivid);
          color: var(--accent-vivid);
        }
        .style-option:active { transform: none; }
        .check-icon {
          position: absolute;
          top: 4px;
          right: 4px;
        }
        .style-label { display: block; }
        .ec-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 6px;
          margin-top: 6px;
        }
        .ec-option {
          padding: 10px;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          background: var(--bg-elevated);
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 2px;
          font-size: 12px;
          color: var(--text-secondary);
          transition: all 0.15s;
        }
        .ec-option:active { transform: none; }
        .ec-option strong { font-size: 16px; color: var(--text); }
        .ec-option:hover { border-color: var(--border-active); }
        .ec-option.selected {
          border-color: var(--primary);
          background: var(--primary-light);
        }
        .dark .ec-option.selected {
          background: rgba(41,121,255,0.12);
          border-color: var(--accent-vivid);
        }
        input[type="range"] {
          width: 100%;
          height: 4px;
          border: none;
          border-radius: 2px;
          background: var(--neutral-200);
          outline: none;
          -webkit-appearance: none;
          padding: 0;
        }
        .dark input[type="range"] { background: var(--neutral-700); }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--primary);
          cursor: grab;
          box-shadow: 0 1px 4px rgba(0,0,0,0.2);
        }
      `}</style>
        </div>
    );
}
