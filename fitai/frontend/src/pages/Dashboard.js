import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import BMIGauge from '../components/common/BMIGauge';
import Loader from '../components/common/Loader';

const activityOptions = [
  { value: 'sedentary', label: 'Sedentary', desc: 'Little or no exercise' },
  { value: 'light', label: 'Light', desc: '1-3 days/week' },
  { value: 'moderate', label: 'Moderate', desc: '3-5 days/week' },
  { value: 'active', label: 'Active', desc: '6-7 days/week' },
  { value: 'very_active', label: 'Very Active', desc: 'Twice daily' },
];

const goalOptions = [
  { value: '', label: '🤖 Auto-detect from BMI' },
  { value: 'weight_loss', label: '📉 Lose Weight' },
  { value: 'weight_gain', label: '📈 Gain Weight' },
  { value: 'maintain', label: '⚖️ Maintain Weight' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    age: user?.profile?.age || '',
    weight: user?.profile?.weight || '',
    height: user?.profile?.height || '',
    activityLevel: user?.profile?.activityLevel || 'moderate',
    goal: user?.fitnessGoal || '',
    gender: user?.profile?.gender || 'male',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceField, setVoiceField] = useState(null);
  const resultRef = useRef(null);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const { data } = await api.post('/recommend', form);
      setResult(data.data);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to get recommendations. Please try again.');
    } finally { setLoading(false); }
  };

  const startVoice = (fieldName) => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice input not supported in this browser. Try Chrome.');
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SR();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    setVoiceActive(true); setVoiceField(fieldName);
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript.replace(/[^0-9.]/g, '');
      setForm(f => ({ ...f, [fieldName]: transcript }));
      setVoiceActive(false); setVoiceField(null);
    };
    recognition.onerror = () => { setVoiceActive(false); setVoiceField(null); };
    recognition.onend = () => { setVoiceActive(false); setVoiceField(null); };
    recognition.start();
  };

  const speakTip = (text) => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.95; utter.pitch = 1;
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', padding: '6rem 0 4rem' }}>
      <div className="container">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
            {user ? `Hey ${user.name.split(' ')[0]}, ` : ''}<span className="gradient-text">Get Your Plan</span>
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: '1.05rem' }}>
            Fill in your details and get AI-powered fitness + diet recommendations instantly.
          </p>
          {!user && (
            <div style={{ marginTop: '0.75rem', padding: '0.75rem 1rem', background: 'rgba(124,106,247,0.1)', border: '1px solid rgba(124,106,247,0.2)', borderRadius: 10, fontSize: '0.9rem', color: 'var(--accent)' }}>
              💡 <Link to="/signup" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign up</Link> to save your results, track progress, and unlock Pro features.
            </div>
          )}
        </motion.div>

        {/* Form */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
              {/* Age */}
              <div className="card">
                <label>Age (years)</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input type="number" name="age" placeholder="e.g. 28" value={form.age}
                    onChange={handleChange} min="10" max="120" required />
                  <button type="button" onClick={() => startVoice('age')} title="Voice input"
                    style={{ padding: '0.75rem', borderRadius: 8, background: voiceField === 'age' ? 'rgba(239,68,68,0.2)' : 'var(--surface2)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: '1.1rem', flexShrink: 0 }}>
                    {voiceField === 'age' && voiceActive ? '🔴' : '🎙️'}
                  </button>
                </div>
              </div>

              {/* Weight */}
              <div className="card">
                <label>Weight (kg)</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input type="number" name="weight" placeholder="e.g. 70" value={form.weight}
                    onChange={handleChange} min="20" max="500" step="0.1" required />
                  <button type="button" onClick={() => startVoice('weight')} title="Voice input"
                    style={{ padding: '0.75rem', borderRadius: 8, background: voiceField === 'weight' ? 'rgba(239,68,68,0.2)' : 'var(--surface2)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: '1.1rem', flexShrink: 0 }}>
                    {voiceField === 'weight' && voiceActive ? '🔴' : '🎙️'}
                  </button>
                </div>
              </div>

              {/* Height */}
              <div className="card">
                <label>Height (cm)</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input type="number" name="height" placeholder="e.g. 175" value={form.height}
                    onChange={handleChange} min="50" max="280" step="0.1" required />
                  <button type="button" onClick={() => startVoice('height')} title="Voice input"
                    style={{ padding: '0.75rem', borderRadius: 8, background: voiceField === 'height' ? 'rgba(239,68,68,0.2)' : 'var(--surface2)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: '1.1rem', flexShrink: 0 }}>
                    {voiceField === 'height' && voiceActive ? '🔴' : '🎙️'}
                  </button>
                </div>
              </div>

              {/* Gender */}
              <div className="card">
                <label>Gender</label>
                <select name="gender" value={form.gender} onChange={handleChange}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Activity */}
              <div className="card">
                <label>Activity Level</label>
                <select name="activityLevel" value={form.activityLevel} onChange={handleChange} required>
                  {activityOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label} — {o.desc}</option>
                  ))}
                </select>
              </div>

              {/* Goal */}
              <div className="card">
                <label>Fitness Goal</label>
                <select name="goal" value={form.goal} onChange={handleChange}>
                  {goalOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {voiceActive && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, marginBottom: '1rem', color: 'var(--red)', fontSize: '0.9rem' }}>
                <span style={{ animation: 'pulse 1s infinite' }}>🔴</span>
                Listening for {voiceField}... Speak now.
              </motion.div>
            )}

            {error && (
              <div style={{ padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, marginBottom: '1rem', color: 'var(--red)', fontSize: '0.9rem' }}>{error}</div>
            )}

            <motion.button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ padding: '1rem 2.5rem', fontSize: '1.05rem', width: '100%', maxWidth: 380 }}
            >
              {loading ? 'Analyzing your data...' : '🧠 Generate My Recommendations →'}
            </motion.button>
          </form>
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ marginTop: '3rem', textAlign: 'center' }}>
              <Loader size={48} text="AI is building your personalized plan..." />
            </motion.div>
          )}

          {result && !loading && (
            <motion.div
              ref={resultRef}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{ marginTop: '3rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.6rem' }}>Your Results</h2>
                {!user?.isPro && (
                  <Link to="/pricing" className="badge badge-purple" style={{ cursor: 'pointer' }}>
                    ⚡ Upgrade for full plan
                  </Link>
                )}
              </div>

              {/* Summary cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                {[
                  { label: 'BMI', value: result.summary.bmi, sub: result.summary.bmiCategory, color: { Normal: 'green', Overweight: 'yellow', Underweight: 'blue', Obese: 'red' }[result.summary.bmiCategory] || 'purple' },
                  { label: 'Daily Calories', value: result.summary.calorieTarget, sub: 'kcal target', color: 'purple' },
                  { label: 'Hydration', value: result.summary.hydrationGoal + 'L', sub: 'water/day', color: 'blue' },
                  { label: 'Ideal Weight', value: `${result.summary.idealWeightRange.min}–${result.summary.idealWeightRange.max}kg`, sub: 'healthy range', color: 'green' },
                ].map(item => (
                  <motion.div key={item.label} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    className="card" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>{item.label}</div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.6rem', marginBottom: '0.25rem' }}>{item.value}</div>
                    <span className={`badge badge-${item.color}`}>{item.sub}</span>
                  </motion.div>
                ))}
              </div>

              {/* BMI Gauge */}
              <div className="card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>BMI Analysis</h3>
                <p style={{ color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '1rem' }}>Goal: <strong style={{ color: 'var(--accent)' }}>{result.summary.inferredGoal.replace('_', ' ').toUpperCase()}</strong> · TDEE: {result.summary.tdee} kcal/day</p>
                <BMIGauge bmi={result.summary.bmi} category={result.summary.bmiCategory} />
              </div>

              {/* Diet Preview */}
              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h3 style={{ fontWeight: 700 }}>🥗 {result.diet.title}</h3>
                  <Link to="/diet" className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Full Plan →</Link>
                </div>
                <p style={{ color: 'var(--text2)', marginBottom: '1rem', fontSize: '0.95rem' }}>{result.diet.description}</p>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  {Object.entries(result.diet.macros).map(([k, v]) => (
                    <div key={k} style={{ background: 'var(--surface2)', borderRadius: 8, padding: '0.5rem 0.9rem', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text2)', textTransform: 'capitalize' }}>{k}</div>
                      <div style={{ fontWeight: 700, color: 'var(--accent)' }}>{v}</div>
                    </div>
                  ))}
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {result.diet.tips.map(tip => (
                    <li key={tip} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>
                      <span style={{ color: 'var(--green)', marginTop: 2 }}>✓</span> {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Workout Preview */}
              <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h3 style={{ fontWeight: 700 }}>💪 {result.workout.title}</h3>
                  <Link to="/workout" className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Full Plan →</Link>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  <span className="badge badge-blue">{result.workout.frequency}</span>
                  <span className="badge badge-purple">{result.workout.focus}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem' }}>
                  {result.workout.exercises.map((ex, i) => (
                    <div key={i} style={{ background: 'var(--surface2)', borderRadius: 10, padding: '0.75rem' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{ex.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text2)' }}>
                        {ex.sets && `${ex.sets} sets × `}{ex.reps && ex.reps}{ex.duration && ex.duration}
                      </div>
                      <span className="badge badge-purple" style={{ fontSize: '0.7rem', marginTop: '0.3rem' }}>{ex.type}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pro Voice Tip */}
              {result.voiceCoachTip && (
                <div className="card" style={{ background: 'linear-gradient(135deg, rgba(124,106,247,0.1), rgba(236,72,153,0.08))', border: '1px solid rgba(124,106,247,0.2)', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                        <span>🎙️</span>
                        <span style={{ fontWeight: 700 }}>Voice Coach</span>
                        <span className="badge badge-purple">Pro</span>
                      </div>
                      <p style={{ color: 'var(--text2)', fontSize: '0.95rem', lineHeight: 1.6 }}>{result.voiceCoachTip}</p>
                    </div>
                    <button onClick={() => speakTip(result.voiceCoachTip)} className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem', flexShrink: 0 }}>
                      ▶ Play
                    </button>
                  </div>
                </div>
              )}

              {/* Pro lock notice */}
              {!user?.isPro && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  style={{ background: 'linear-gradient(135deg, rgba(124,106,247,0.1), rgba(236,72,153,0.08))', border: '1px solid rgba(124,106,247,0.25)', borderRadius: 16, padding: '1.75rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>⚡</div>
                  <h3 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Unlock Full Pro Plan</h3>
                  <p style={{ color: 'var(--text2)', marginBottom: '1.25rem', fontSize: '0.95rem' }}>Get 7-day detailed meal plans, weekly workout schedules, progress tracking & voice coaching.</p>
                  <Link to="/pricing" className="btn btn-primary" style={{ padding: '0.8rem 2rem' }}>See Pro Plans →</Link>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
