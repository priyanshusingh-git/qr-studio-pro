import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function DarkModeToggle({ dark, toggle }) {
    return (
        <motion.button
            className="btn-icon dark-toggle"
            onClick={toggle}
            whileTap={{ scale: 0.9 }}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Light mode' : 'Dark mode'}
        >
            <motion.div
                key={dark ? 'moon' : 'sun'}
                initial={{ rotate: -30, opacity: 0, scale: 0.8 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 30, opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            >
                {dark ? <Moon size={17} /> : <Sun size={17} />}
            </motion.div>

            <style>{`
        .dark-toggle {
          position: relative;
          overflow: hidden;
        }
      `}</style>
        </motion.button>
    );
}
