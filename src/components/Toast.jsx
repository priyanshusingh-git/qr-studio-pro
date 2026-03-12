import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import useQRStore from '../store/useQRStore';

const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info,
};

export default function Toast() {
    const toasts = useQRStore(s => s.toasts);

    return (
        <div className="toast-container">
            <AnimatePresence>
                {toasts.map((t) => {
                    const Icon = icons[t.type] || Info;
                    return (
                        <motion.div
                            key={t.id}
                            className={`toast ${t.type}`}
                            initial={{ opacity: 0, y: 16, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.95 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                        >
                            <Icon size={16} />
                            <span>{t.message}</span>
                        </motion.div>
                    );
                })}
            </AnimatePresence>
        </div>
    );
}
