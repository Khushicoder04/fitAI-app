import React from 'react';

const BMIGauge = ({ bmi, category }) => {
  const segments = [
    { label: 'Underweight', range: [0, 18.5], color: '#3b82f6' },
    { label: 'Normal', range: [18.5, 25], color: '#22c55e' },
    { label: 'Overweight', range: [25, 30], color: '#f59e0b' },
    { label: 'Obese', range: [30, 45], color: '#ef4444' },
  ];

  const clampedBmi = Math.min(Math.max(bmi || 0, 10), 45);
  const pct = ((clampedBmi - 10) / 35) * 100;

  const categoryColor = {
    Underweight: '#3b82f6', Normal: '#22c55e', Overweight: '#f59e0b', Obese: '#ef4444'
  }[category] || '#7c6af7';

  return (
    <div style={{ padding: '1.5rem', textAlign: 'center' }}>
      <div style={{ position: 'relative', height: 12, background: 'var(--surface2)', borderRadius: 99, overflow: 'hidden', marginBottom: '0.5rem' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #3b82f6 0%, #22c55e 37%, #f59e0b 63%, #ef4444 100%)' }} />
        <div style={{ position: 'absolute', left: `${pct}%`, top: '50%', transform: 'translate(-50%, -50%)', width: 20, height: 20, borderRadius: '50%', background: categoryColor, border: '3px solid white', boxShadow: `0 0 12px ${categoryColor}`, transition: 'left 0.8s cubic-bezier(.34,1.56,.64,1)', zIndex: 2 }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text2)', marginBottom: '1rem' }}>
        <span>10</span><span>18.5</span><span>25</span><span>30</span><span>45</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
        <span style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.5rem', fontWeight: 800, color: categoryColor }}>{bmi}</span>
        <span className="badge" style={{ background: `${categoryColor}22`, color: categoryColor }}>{category}</span>
      </div>
    </div>
  );
};

export default BMIGauge;
