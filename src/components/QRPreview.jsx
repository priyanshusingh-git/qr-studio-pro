import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertCircle } from 'lucide-react';
import QRCodeStyling from 'qr-code-styling';
import useQRStore from '../store/useQRStore';
import { formatQRData } from '../utils/qrDataFormatters';

export default function QRPreview() {
  const containerRef = useRef(null);
  const qrInstanceRef = useRef(null);
  const data = useQRStore(s => s.data);
  const style = useQRStore(s => s.style);
  const [error, setError] = useState(false);

  const qrData = formatQRData(data.type, data.fields) || 'https://qrstudio.pro';

  useEffect(() => {
    try {
      setError(false);

      const opts = {
        width: 280,
        height: 280,
        data: qrData,
        margin: (style.quietZone || 2) * 6,
        qrOptions: { errorCorrectionLevel: style.errorCorrection || 'M' },
        dotsOptions: { type: style.dotStyle || 'square' },
        cornersSquareOptions: { type: style.cornerSquareStyle || 'square' },
        cornersDotOptions: { type: style.cornerDotStyle || 'square' },
        backgroundOptions: { color: style.bgTransparent ? 'transparent' : (style.bgColor || '#FFFFFF') },
      };

      if (style.gradientEnabled) {
        opts.dotsOptions.gradient = {
          type: style.gradientType || 'linear',
          rotation: ((style.gradientAngle || 135) * Math.PI) / 180,
          colorStops: [
            { offset: 0, color: style.gradientColor1 || '#0D47A1' },
            { offset: 1, color: style.gradientColor2 || '#1565C0' },
          ],
        };
      } else {
        opts.dotsOptions.color = style.fgColor || '#000000';
      }

      if (style.logo) {
        opts.image = style.logo;
        opts.imageOptions = {
          crossOrigin: 'anonymous',
          margin: style.logoMargin || 4,
          imageSize: style.logoSize || 0.25,
          hideBackgroundDots: true,
        };
      }

      if (!qrInstanceRef.current) {
        qrInstanceRef.current = new QRCodeStyling(opts);
      } else {
        qrInstanceRef.current.update(opts);
      }

      if (containerRef.current) {
        containerRef.current.innerHTML = '';
        qrInstanceRef.current.append(containerRef.current);
      }
    } catch (e) {
      console.error('QR generation error:', e);
      setError(true);
    }
  }, [qrData, style]);

  // Expose the instance globally so ExportPanel can use it
  useEffect(() => {
    window.__qrInstance = qrInstanceRef.current;
  });

  return (
    <div className="qr-preview">
      {error ? (
        <div className="qr-error">
          <AlertCircle size={24} />
          <p>Could not generate QR code. Check your data.</p>
        </div>
      ) : (
        <motion.div
          className="qr-canvas"
          key={qrData.slice(0, 20)}
          ref={containerRef}
          initial={{ opacity: 0.6, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: [0, 0, 0.2, 1] }}
        />
      )}



      {style.labelText && (
        <div className="qr-text-label" style={{ fontFamily: style.labelFont, color: style.labelColor }}>
          {style.labelText}
        </div>
      )}

      <style>{`
        .qr-preview {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          position: relative;
        }
        .qr-canvas {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .qr-canvas canvas, .qr-canvas svg {
          max-width: 260px !important;
          max-height: 260px !important;
          width: 100% !important;
          height: auto !important;
          border-radius: 8px;
        }
        .qr-badge {
          position: absolute;
          top: 4px;
          right: 4px;
          display: flex;
          align-items: center;
          gap: 3px;
          padding: 2px 8px;
          border-radius: var(--radius-pill);
          background: var(--bg-glass);
          border: 1px solid var(--border);
          font-size: 10px;
          font-weight: 600;
          color: var(--text-muted);
          backdrop-filter: blur(6px);
        }
        .qr-error {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 40px 20px;
          color: var(--error);
          text-align: center;
          font-size: 13px;
        }
        .qr-text-label {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.01em;
        }
      `}</style>
    </div>
  );
}
