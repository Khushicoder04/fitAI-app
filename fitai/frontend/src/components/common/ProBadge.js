import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ProBadge({ message = 'This feature requires Pro' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{
        background: 'linear-gradient(135deg, rgba(124,106,247,0.15), rgba(236,72,153,0.1))',
        border: '1px solid rgba(124,106,247,0.3)',
        borderRadius: 'var(--radius)',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>⚡</div>
      <h3 style={{ marginBottom: '0.5rem', fontFamily: 'Syne, sans-serif' }}>Pro Feature</h3>
      <p style={{ color: 'var(--text2)', marginBottom: '1.25rem', fontSize: '0.95rem' }}>{message}</p>
      <Link to="/pricing" className="btn btn-primary">Upgrade to Pro →</Link>
    </motion.div>
  );
}
