import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';
import QRCodeStyling from 'qr-code-styling';
import useQRStore from '../store/useQRStore';

const TEMPLATES = [
  {
    id: 'default',
    name: 'Default',
    desc: 'Clean black & white',
    style: {},
    data: {},
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    desc: 'Deep sea gradient',
    style: {
      gradientEnabled: true,
      gradientColor1: '#0D47A1',
      gradientColor2: '#00BCD4',
      gradientType: 'linear',
      gradientAngle: 135,
      dotStyle: 'rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      bgColor: '#FFFFFF',
    },
    data: {},
  },
  {
    id: 'sunset',
    name: 'Sunset Fire',
    desc: 'Warm orange to pink',
    style: {
      gradientEnabled: true,
      gradientColor1: '#FF6B35',
      gradientColor2: '#D63384',
      gradientType: 'linear',
      gradientAngle: 45,
      dotStyle: 'dots',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      bgColor: '#FFF8F0',
    },
    data: {},
  },
  {
    id: 'forest',
    name: 'Forest Green',
    desc: 'Nature-inspired',
    style: {
      gradientEnabled: true,
      gradientColor1: '#1B5E20',
      gradientColor2: '#4CAF50',
      gradientType: 'linear',
      gradientAngle: 180,
      dotStyle: 'classy-rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'square',
      bgColor: '#F1F8E9',
    },
    data: {},
  },
  {
    id: 'midnight',
    name: 'Midnight',
    desc: 'Dark mode elegant',
    style: {
      fgColor: '#E0E0E0',
      bgColor: '#1A1A2E',
      dotStyle: 'square',
      cornerSquareStyle: 'square',
      cornerDotStyle: 'square',
      gradientEnabled: false,
    },
    data: {},
  },
  {
    id: 'neon',
    name: 'Neon Glow',
    desc: 'Vibrant cyber look',
    style: {
      gradientEnabled: true,
      gradientColor1: '#7C3AED',
      gradientColor2: '#06B6D4',
      gradientType: 'linear',
      gradientAngle: 90,
      dotStyle: 'dots',
      cornerSquareStyle: 'dot',
      cornerDotStyle: 'dot',
      bgColor: '#0F0F23',
    },
    data: {},
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    desc: 'Soft & elegant pink',
    style: {
      gradientEnabled: true,
      gradientColor1: '#BE185D',
      gradientColor2: '#EC4899',
      gradientType: 'linear',
      gradientAngle: 135,
      dotStyle: 'rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      bgColor: '#FFF1F2',
    },
    data: {},
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    desc: 'Sleek rounded style',
    style: {
      fgColor: '#1E1E1E',
      bgColor: '#FAFAFA',
      dotStyle: 'rounded',
      cornerSquareStyle: 'extra-rounded',
      cornerDotStyle: 'dot',
      gradientEnabled: false,
    },
    data: {},
  },
  {
    id: 'gold',
    name: 'Royal Gold',
    desc: 'Premium golden look',
    style: {
      gradientEnabled: true,
      gradientColor1: '#B8860B',
      gradientColor2: '#DAA520',
      gradientType: 'linear',
      gradientAngle: 135,
      dotStyle: 'classy',
      cornerSquareStyle: 'square',
      cornerDotStyle: 'square',
      bgColor: '#FFFDF0',
    },
    data: {},
  },
  {
    id: 'electric',
    name: 'Electric Blue',
    desc: 'Bold tech vibe',
    style: {
      gradientEnabled: true,
      gradientColor1: '#1565C0',
      gradientColor2: '#42A5F5',
      gradientType: 'linear',
      gradientAngle: 45,
      dotStyle: 'square',
      cornerSquareStyle: 'square',
      cornerDotStyle: 'dot',
      bgColor: '#E3F2FD',
    },
    data: {},
  },
];

// Mini QR preview component for each template card
function MiniQR({ template }) {
  const containerRef = useRef(null);
  const qrRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const s = template.style;
    const opts = {
      width: 100,
      height: 100,
      data: 'https://qrstudio.pro',
      margin: 6,
      qrOptions: { errorCorrectionLevel: 'L' },
      dotsOptions: { type: s.dotStyle || 'square' },
      cornersSquareOptions: { type: s.cornerSquareStyle || 'square' },
      cornersDotOptions: { type: s.cornerDotStyle || 'square' },
      backgroundOptions: { color: s.bgColor || '#FFFFFF' },
    };

    if (s.gradientEnabled) {
      opts.dotsOptions.gradient = {
        type: s.gradientType || 'linear',
        rotation: ((s.gradientAngle || 135) * Math.PI) / 180,
        colorStops: [
          { offset: 0, color: s.gradientColor1 || '#0D47A1' },
          { offset: 1, color: s.gradientColor2 || '#1565C0' },
        ],
      };
    } else {
      opts.dotsOptions.color = s.fgColor || '#0A0A0A';
    }

    try {
      if (!qrRef.current) {
        qrRef.current = new QRCodeStyling(opts);
        containerRef.current.innerHTML = '';
        qrRef.current.append(containerRef.current);
      } else {
        qrRef.current.update(opts);
      }
    } catch (e) {
      console.warn('Mini QR error:', e);
    }
  }, [template]);

  return <div ref={containerRef} className="mini-qr" />;
}

export default function TemplateGallery() {
  const { applyTemplate, addToast, setActiveTab, style: currentStyle } = useQRStore();
  const [applied, setApplied] = useState(null);

  const handleApply = (template) => {
    applyTemplate(template);
    setApplied(template.id);
    addToast({ type: 'success', message: `"${template.name}" applied!` });
    setTimeout(() => setActiveTab('generator'), 600);
    setTimeout(() => setApplied(null), 1200);
  };

  return (
    <div className="templates-page">
      <div className="templates-hero">
        <Sparkles size={28} strokeWidth={1.5} />
        <h2>Presets</h2>
        <p>One-click styles for your QR code</p>
      </div>

      <div className="templates-grid">
        {TEMPLATES.map((t, i) => (
          <motion.button
            key={t.id}
            className={`template-card glass-card ${applied === t.id ? 'applied' : ''}`}
            onClick={() => handleApply(t)}
            whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}
          >
            <MiniQR template={t} />
            <div className="template-info">
              <span className="template-name">{t.name}</span>
              <span className="template-desc">{t.desc}</span>
            </div>
            {applied === t.id && (
              <motion.div
                className="template-check"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <Check size={16} />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      <style>{`
        .templates-page {
          max-width: 640px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .templates-hero {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary);
        }
        .templates-hero h2 { font-size: 22px; color: var(--text); font-weight: 700; }
        .templates-hero p { font-size: 13px; }
        .templates-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }
        .template-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          padding: 16px 12px;
          border: 2px solid transparent;
          cursor: pointer;
          text-align: center;
          transition: all 0.2s;
        }
        .template-card:hover {
          border-color: var(--primary);
          box-shadow: var(--shadow-md);
          transform: translateY(-1px);
        }
        .template-card:active { transform: none; }
        .template-card.applied {
          border-color: var(--success, #10B981);
        }
        .mini-qr {
          width: 100px;
          height: 100px;
          border-radius: 8px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .mini-qr canvas, .mini-qr svg {
          width: 100px !important;
          height: 100px !important;
        }
        .template-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .template-name {
          font-size: 13px;
          font-weight: 600;
          color: var(--text);
        }
        .template-desc {
          font-size: 11px;
          color: var(--text-muted);
        }
        .template-check {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--success, #10B981);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        @media (min-width: 480px) {
          .templates-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 360px) {
          .templates-grid { grid-template-columns: 1fr; }
          .template-card { flex-direction: row; text-align: left; }
        }
      `}</style>
    </div>
  );
}
