import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Loader from '../components/common/Loader';
import ProBadge from '../components/common/ProBadge';
import ExerciseCard from '../components/common/ExerciseCard';

const DAYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

export default function WorkoutPlan() {
  const { user } = useAuth();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeDay, setActiveDay] = useState(0);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // grid | list

  // Custom workout form
  const [customForm, setCustomForm] = useState({
    bodyType: 'average',
    experienceLevel: 'beginner',
    injuries: '',
  });
  const [showCustom, setShowCustom] = useState(false);

  useEffect(() => {
    if (user?.profile?.weight && user?.profile?.height) fetchPlan();
  }, []);

  const fetchPlan = async () => {
    setLoading(true); setError('');
    try {
      const { data } = await api.post('/recommend', {
        age: user.profile.age || 25,
        weight: user.profile.weight,
        height: user.profile.height,
        activityLevel: user.profile.activityLevel || 'moderate',
        goal: user.fitnessGoal || '',
        gender: user.profile.gender || 'male',
        bodyType: customForm.bodyType,
        experienceLevel: customForm.experienceLevel,
        injuries: customForm.injuries ? customForm.injuries.split(',').map(s => s.trim()) : [],
      });
      setResult(data.data);
    } catch {
      setError('Could not load workout plan. Please complete your profile on the Dashboard first.');
    } finally { setLoading(false); }
  };

  if (loading) return <div style={{ paddingTop: '100px' }}><Loader text="Building your custom workout plan..." /></div>;

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', padding: '6rem 0 4rem' }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
            💪 <span className="gradient-text">Your Workout Plan</span>
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: '1.05rem' }}>
            Science-backed training tailored to your body, goals, and experience level.
          </p>
        </motion.div>

        {/* Custom Workout Options */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
            onClick={() => setShowCustom(s => !s)}>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>🎯 Customize Your Plan</h3>
              <p style={{ color: 'var(--text2)', fontSize: '0.85rem', marginTop: '0.2rem' }}>Body type, experience level, injuries</p>
            </div>
            <span style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>{showCustom ? '▲' : '▼'}</span>
          </div>

          {showCustom && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              style={{ marginTop: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <label>Body Type</label>
                <select value={customForm.bodyType} onChange={e => setCustomForm(f => ({ ...f, bodyType: e.target.value }))}>
                  <option value="ectomorph">Ectomorph (Slim, hard to gain)</option>
                  <option value="mesomorph">Mesomorph (Athletic build)</option>
                  <option value="endomorph">Endomorph (Stocky, easy to gain)</option>
                  <option value="average">Average / Not sure</option>
                </select>
              </div>
              <div>
                <label>Experience Level</label>
                <select value={customForm.experienceLevel} onChange={e => setCustomForm(f => ({ ...f, experienceLevel: e.target.value }))}>
                  <option value="beginner">Beginner (0–6 months)</option>
                  <option value="intermediate">Intermediate (6m–2 years)</option>
                  <option value="advanced">Advanced (2+ years)</option>
                </select>
              </div>
              <div>
                <label>Injuries / Limitations (optional)</label>
                <input placeholder="e.g. knee pain, back injury" value={customForm.injuries}
                  onChange={e => setCustomForm(f => ({ ...f, injuries: e.target.value }))} />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button onClick={fetchPlan} className="btn btn-primary" style={{ width: '100%' }}>
                  🔄 Regenerate Plan
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {error && (
          <div style={{ padding: '1rem', background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 12, marginBottom: '1.5rem', color: 'var(--yellow)' }}>
            {error} <a href="/dashboard" style={{ color: 'var(--accent)', fontWeight: 600 }}>Go to Dashboard →</a>
          </div>
        )}

        {result && (
          <>
            {/* Basic plan header */}
            <div className="card" style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <div>
                  <h2 style={{ fontWeight: 800, marginBottom: '0.3rem' }}>{result.workout.title}</h2>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span className="badge badge-blue">{result.workout.frequency}</span>
                    <span className="badge badge-purple">{result.workout.focus}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => setViewMode('grid')} className={`btn ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}>⊞ Grid</button>
                  <button onClick={() => setViewMode('list')} className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-outline'}`}
                    style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}>☰ List</button>
                </div>
              </div>

              {viewMode === 'grid' ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
                  {result.workout.exercises.map((ex, i) => (
                    <ExerciseCard key={i} exercise={ex} isPro={user?.isPro} />
                  ))}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {result.workout.exercises.map((ex, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', background: 'var(--surface2)', borderRadius: 12, borderLeft: '3px solid var(--accent)' }}>
                      <img src={ex.images?.[0]} alt={ex.name} style={{ width: 56, height: 56, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                        onError={e => e.target.style.display='none'} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700 }}>{ex.name}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}>
                          {ex.sets && `${ex.sets} sets`}{ex.reps && ` × ${ex.reps}`}{ex.duration && ` · ${ex.duration}`}
                        </div>
                        <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
                          {ex.musclesWorked?.slice(0,2).map(m => <span key={m} className="badge badge-blue" style={{ fontSize: '0.68rem' }}>{m}</span>)}
                        </div>
                      </div>
                      {user?.isPro && ex.youtubeLink && (
                        <a href={ex.youtubeLink} target="_blank" rel="noopener noreferrer"
                          style={{ padding: '0.4rem 0.7rem', borderRadius: 8, background: 'rgba(255,0,0,0.1)', color: '#ff4444', border: '1px solid rgba(255,0,0,0.2)', fontSize: '0.78rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          ▶ Watch
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Pro weekly plan */}
            {user?.isPro && result.weeklyWorkoutPlan ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                  <h2 style={{ fontWeight: 800 }}>Weekly Schedule</h2>
                  <span className="badge badge-purple">⚡ Pro</span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                  {result.weeklyWorkoutPlan.map((day, i) => (
                    <button key={day.day} onClick={() => setActiveDay(i)}
                      style={{ padding: '0.5rem 0.9rem', borderRadius: 8, border: '1px solid', flexShrink: 0,
                        borderColor: activeDay === i ? 'var(--accent)' : 'var(--border)',
                        background: activeDay === i ? 'var(--glow)' : 'transparent',
                        color: activeDay === i ? 'var(--accent)' : 'var(--text2)',
                        fontWeight: 600, cursor: 'pointer', fontSize: '0.82rem' }}>
                      {day.day.slice(0,3).toUpperCase()}
                      {day.calories_burned > 0 && <span style={{ display: 'block', fontSize: '0.68rem' }}>🔥{day.calories_burned}</span>}
                    </button>
                  ))}
                </div>

                {result.weeklyWorkoutPlan[activeDay] && (() => {
                  const day = result.weeklyWorkoutPlan[activeDay];
                  const isRest = day.calories_burned === 0;
                  return (
                    <motion.div key={activeDay} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                      <div className="card" style={{ marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                          <h3 style={{ fontWeight: 800 }}>{day.day} — {day.focus}</h3>
                          {!isRest && <span className="badge badge-blue">⏱ {day.duration}</span>}
                          {day.calories_burned > 0 && <span className="badge badge-yellow">🔥 {day.calories_burned} cal</span>}
                        </div>
                        {isRest ? (
                          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text2)' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>😴</div>
                            <p style={{ fontStyle: 'italic' }}>{day.workout[0]?.exercise}</p>
                          </div>
                        ) : (
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' }}>
                            {day.workout.map((ex, i) => (
                              <ExerciseCard key={i} exercise={{ ...ex, name: ex.exercise }} isPro={user?.isPro} />
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })()}
              </motion.div>
            ) : !user?.isPro ? (
              <ProBadge message="Upgrade to Pro for the full 7-day weekly workout schedule with exercise demos, GIFs, and YouTube tutorials." />
            ) : null}
          </>
        )}

        {!result && !loading && !error && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💪</div>
            <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>No plan yet</h3>
            <p style={{ color: 'var(--text2)', marginBottom: '1.5rem' }}>Complete your assessment on the Dashboard first.</p>
            <a href="/dashboard" className="btn btn-primary">Go to Dashboard →</a>
          </div>
        )}
      </div>
    </div>
  );
}
