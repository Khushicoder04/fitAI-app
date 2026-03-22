import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function MealCard({ mealType, meal, isPro = false }) {
  const [imgError, setImgError] = useState(false);
  const icons = { breakfast: '🌅', lunch: '☀️', dinner: '🌙', snack: '🍎' };
  const icon = icons[mealType] || '🍽️';

  const fallbackImages = {
    breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f10a081a?w=400&q=80',
    lunch: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
    dinner: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80',
    snack: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
  };

  const imgSrc = (!imgError && meal?.image) ? meal.image : fallbackImages[mealType];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        overflow: 'hidden',
      }}
    >
      {/* Image */}
      <div style={{ height: 140, overflow: 'hidden', position: 'relative' }}>
        <img
          src={imgSrc}
          alt={meal?.meal || mealType}
          onError={() => setImgError(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        <div style={{
          position: 'absolute', top: 8, left: 8,
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)',
          padding: '0.25rem 0.6rem', borderRadius: 8,
          fontSize: '0.8rem', fontWeight: 700, color: 'white'
        }}>
          {icon} {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '0.9rem' }}>
        <p style={{ fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.5, marginBottom: '0.6rem' }}>
          {meal?.meal || '—'}
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {meal?.calories && <span className="badge badge-yellow">{meal.calories} kcal</span>}
          {meal?.protein && <span className="badge badge-blue">{meal.protein} protein</span>}
        </div>
      </div>
    </motion.div>
  );
}
