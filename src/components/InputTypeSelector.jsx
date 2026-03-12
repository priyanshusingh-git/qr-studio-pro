import React from 'react';
import { motion } from 'framer-motion';
import {
    Link, Type, Mail, Phone, MessageSquare, Wifi, User,
    Calendar, MapPin, Bitcoin, MessageCircle, Video, Smartphone
} from 'lucide-react';
import useQRStore from '../store/useQRStore';

const INPUT_TYPES = [
    { id: 'url', label: 'URL', icon: Link },
    { id: 'text', label: 'Text', icon: Type },
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'phone', label: 'Phone', icon: Phone },
    { id: 'sms', label: 'SMS', icon: MessageSquare },
    { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
    { id: 'vcard', label: 'vCard', icon: User },
    { id: 'calendar', label: 'Event', icon: Calendar },
    { id: 'geo', label: 'Location', icon: MapPin },
    { id: 'crypto', label: 'Crypto', icon: Bitcoin },
    { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
    { id: 'zoom', label: 'Zoom', icon: Video },
    { id: 'appstore', label: 'App Store', icon: Smartphone },
];

export default function InputTypeSelector() {
    const { data, setDataType } = useQRStore();

    return (
        <div className="input-type-selector">
            <div className="selector-scroll">
                {INPUT_TYPES.map(({ id, label, icon: Icon }) => (
                    <motion.button
                        key={id}
                        className={`type-tab ${data.type === id ? 'active' : ''}`}
                        onClick={() => setDataType(id)}
                        whileTap={{ scale: 0.95 }}
                        aria-label={`Select ${label} QR type`}
                    >
                        <Icon size={18} strokeWidth={data.type === id ? 2.2 : 1.6} />
                        <span>{label}</span>
                        {data.type === id && (
                            <motion.div
                                className="tab-indicator"
                                layoutId="activeTab"
                                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                            />
                        )}
                    </motion.button>
                ))}
            </div>

            <style>{`
        .input-type-selector {
          position: relative;
          margin-bottom: 20px;
        }
        .selector-scroll {
          display: flex;
          gap: 4px;
          overflow-x: auto;
          padding: 4px;
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-mask-image: linear-gradient(90deg, transparent 0, black 16px, black calc(100% - 16px), transparent 100%);
        }
        .selector-scroll::-webkit-scrollbar { display: none; }
        .type-tab {
          position: relative;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--radius-pill);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          background: transparent;
          white-space: nowrap;
          flex-shrink: 0;
          border: none;
          z-index: 1;
          transition: color 0.15s;
        }
        .type-tab:hover { color: var(--text); }
        .type-tab.active {
          color: var(--primary);
          font-weight: 600;
        }
        .tab-indicator {
          position: absolute;
          inset: 0;
          background: var(--primary-light);
          border-radius: var(--radius-pill);
          z-index: -1;
        }
        .dark .tab-indicator {
          background: rgba(41, 121, 255, 0.12);
        }
      `}</style>
        </div>
    );
}
