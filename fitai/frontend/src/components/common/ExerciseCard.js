import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ExerciseCard({ exercise, isPro = false }) {
  const [showGif, setShowGif] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);

  const { name, sets, reps, duration, type, images = [], gif, youtubeLink, youtubeTitle, musclesWorked = [], difficulty, caloriesPerMin } = exercise;

  const diffColor = { Easy: 'var(--green)', Medium: 'var(--yellow)', Hard: 'var(--red)' }[difficulty] || 'var(--accent)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16,
        overflow: 'hidden',
        transition: 'box-shadow 0.2s',
      }}
    >
      {/* Image / GIF area */}
      <div style={{ position: 'relative', height: 180, overflow: 'hidden', background: 'var(--surface2)', cursor: 'pointer' }}
        onClick={() => setShowGif(g => !g)}>
        {showGif && gif ? (
          <img src={gif} alt={`${name} animation`} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.style.display='none'; setShowGif(false); }} />
        ) : images[imgIdx] ? (
          <img src={images[imgIdx]} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s' }}
            onError={e => { e.target.src = images[0] || ''; }} />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>💪</div>
        )}

        {/* GIF toggle hint */}
        <div style={{
          position: 'absolute', bottom: 8, right: 8,
          background: 'rgba(0,0,0,0.6)', color: 'white',
          padding: '0.2rem 0.5rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 600
        }}>
          {showGif ? '📷 Photo' : '▶ GIF'}
        </div>

        {/* Image navigation dots */}
        {images.length > 1 && !showGif && (
          <div style={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '4px' }}>
            {images.map((_, i) => (
              <button key={i} onClick={e => { e.stopPropagation(); setImgIdx(i); }}
                style={{ width: 6, height: 6, borderRadius: '50%', background: i === imgIdx ? 'white' : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', padding: 0 }} />
            ))}
          </div>
        )}

        {/* Difficulty badge */}
        <div style={{ position: 'absolute', top: 8, left: 8, background: `${diffColor}22`, color: diffColor, padding: '0.2rem 0.6rem', borderRadius: 6, fontSize: '0.72rem', fontWeight: 700, border: `1px solid ${diffColor}44` }}>
          {difficulty}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '1rem' }}>
        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '0.4rem' }}>{name}</div>

        {/* Sets/reps/duration */}
        <div style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600, marginBottom: '0.5rem' }}>
          {sets && `${sets} sets`}{reps && ` × ${reps}`}{duration && ` · ${duration}`}
          {caloriesPerMin && <span style={{ color: 'var(--yellow)', marginLeft: '0.5rem' }}>🔥 ~{caloriesPerMin} cal/min</span>}
        </div>

        {/* Type + muscles */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
          <span className="badge badge-purple" style={{ fontSize: '0.7rem' }}>{type}</span>
          {musclesWorked.slice(0, 2).map(m => (
            <span key={m} className="badge badge-blue" style={{ fontSize: '0.7rem' }}>{m}</span>
          ))}
        </div>

        {/* YouTube link — Pro only */}
        {isPro && youtubeLink ? (
          <a href={youtubeLink} target="_blank" rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.45rem 0.75rem', borderRadius: 8,
              background: 'rgba(255,0,0,0.1)', border: '1px solid rgba(255,0,0,0.25)',
              color: '#ff4444', fontSize: '0.78rem', fontWeight: 600,
              textDecoration: 'none', transition: 'all 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,0,0,0.18)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,0,0,0.1)'}
          >
            ▶ {youtubeTitle || 'Watch Tutorial on YouTube'}
          </a>
        ) : !isPro && (
          <div style={{ fontSize: '0.75rem', color: 'var(--text2)', padding: '0.4rem 0', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            ⚡ <span style={{ color: 'var(--accent)' }}>Pro</span> — unlocks YouTube tutorials
          </div>
        )}
      </div>
    </motion.div>
  );
}
