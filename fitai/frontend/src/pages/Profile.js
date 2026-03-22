import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Loader from '../components/common/Loader';
import ProBadge from '../components/common/ProBadge';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [progress, setProgress] = useState([]);
  const [logForm, setLogForm] = useState({ weight: '', notes: '', metrics: { workoutDone: false, waterIntake: '', sleepHours: '' } });
  const [logging, setLogging] = useState(false);
  const [logMsg, setLogMsg] = useState('');
  const [loadingProgress, setLoadingProgress] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', profile: { age: user?.profile?.age || '', weight: user?.profile?.weight || '', height: user?.profile?.height || '', activityLevel: user?.profile?.activityLevel || '', gender: user?.profile?.gender || '' } });
  const [saving, setSaving] = useState(false);

  useEffect(() => { loadProgress(); }, []);

  const loadProgress = async () => {
    setLoadingProgress(true);
    try {
      const { data } = await api.get('/progress');
      setProgress(data.data.reverse()); // oldest first for chart
    } catch {} finally { setLoadingProgress(false); }
  };

  const handleLogProgress = async (e) => {
    e.preventDefault();
    setLogging(true); setLogMsg('');
    try {
      await api.post('/progress', {
        weight: logForm.weight,
        notes: logForm.notes,
        metrics: { ...logForm.metrics, waterIntake: Number(logForm.metrics.waterIntake), sleepHours: Number(logForm.metrics.sleepHours) }
      });
      setLogMsg('✅ Progress saved!');
      setLogForm({ weight: '', notes: '', metrics: { workoutDone: false, waterIntake: '', sleepHours: '' } });
      await loadProgress();
      await refreshUser();
    } catch (err) {
      setLogMsg('❌ ' + (err.response?.data?.message || 'Failed to save progress.'));
    } finally { setLogging(false); }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/user/profile', profileForm);
      await refreshUser();
      setEditMode(false);
    } catch {} finally { setSaving(false); }
  };

  const chartData = progress.map(p => ({
    date: new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    weight: p.weight,
    bmi: p.bmi,
  }));

  const latestWeight = progress.length ? progress[progress.length - 1].weight : (user?.profile?.weight || null);
  const startWeight = progress.length ? progress[0].weight : null;
  const weightChange = latestWeight && startWeight ? (latestWeight - startWeight).toFixed(1) : null;

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', padding: '6rem 0 4rem' }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
            👤 <span className="gradient-text">Your Profile</span>
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: '1.05rem' }}>Track your progress and manage your personal details.</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {/* Profile card */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontWeight: 800, fontSize: '1.1rem' }}>Account Info</h2>
              <button onClick={() => setEditMode(e => !e)} className="btn btn-outline" style={{ padding: '0.4rem 0.9rem', fontSize: '0.82rem' }}>
                {editMode ? 'Cancel' : '✏️ Edit'}
              </button>
            </div>

            {editMode ? (
              <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div><label>Name</label><input value={profileForm.name} onChange={e => setProfileForm(f => ({ ...f, name: e.target.value }))} /></div>
                <div><label>Age</label><input type="number" value={profileForm.profile.age} onChange={e => setProfileForm(f => ({ ...f, profile: { ...f.profile, age: e.target.value } }))} /></div>
                <div><label>Weight (kg)</label><input type="number" value={profileForm.profile.weight} onChange={e => setProfileForm(f => ({ ...f, profile: { ...f.profile, weight: e.target.value } }))} /></div>
                <div><label>Height (cm)</label><input type="number" value={profileForm.profile.height} onChange={e => setProfileForm(f => ({ ...f, profile: { ...f.profile, height: e.target.value } }))} /></div>
                <div>
                  <label>Activity Level</label>
                  <select value={profileForm.profile.activityLevel} onChange={e => setProfileForm(f => ({ ...f, profile: { ...f.profile, activityLevel: e.target.value } }))}>
                    <option value="">Select...</option>
                    {['sedentary','light','moderate','active','very_active'].map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
              </form>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent), var(--pink))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800, color: 'white', fontFamily: 'Syne, sans-serif' }}>
                    {user?.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{user?.name}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text2)' }}>{user?.email}</div>
                  </div>
                  {user?.isPro && <span className="badge badge-purple" style={{ marginLeft: 'auto' }}>⚡ Pro</span>}
                </div>
                {[['Age', user?.profile?.age ? `${user.profile.age} years` : '—'],
                  ['Weight', user?.profile?.weight ? `${user.profile.weight} kg` : '—'],
                  ['Height', user?.profile?.height ? `${user.profile.height} cm` : '—'],
                  ['Activity', user?.profile?.activityLevel || '—'],
                  ['Goal', user?.fitnessGoal ? user.fitnessGoal.replace('_', ' ') : '—'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--text2)', fontWeight: 600 }}>{k}</span>
                    <span style={{ textTransform: 'capitalize' }}>{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              { label: 'Entries Logged', value: progress.length, icon: '📊', color: 'var(--accent)' },
              { label: 'Current Weight', value: latestWeight ? `${latestWeight} kg` : '—', icon: '⚖️', color: 'var(--blue)' },
              { label: 'Weight Change', value: weightChange ? `${weightChange > 0 ? '+' : ''}${weightChange} kg` : '—', icon: weightChange > 0 ? '📈' : '📉', color: weightChange > 0 ? 'var(--green)' : 'var(--red)' },
              { label: 'Plan', value: user?.isPro ? 'Pro ⚡' : 'Free', icon: '🏅', color: user?.isPro ? 'var(--accent)' : 'var(--text2)' },
            ].map(s => (
              <div key={s.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.25rem' }}>
                <span style={{ fontSize: '1.8rem' }}>{s.icon}</span>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{s.label}</div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: s.color }}>{s.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Log Progress */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontWeight: 800, marginBottom: '1.25rem', fontSize: '1.15rem' }}>📝 Log Today's Progress</h2>
          <form onSubmit={handleLogProgress}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div><label>Weight (kg) *</label><input type="number" step="0.1" placeholder="e.g. 72.5" value={logForm.weight} onChange={e => setLogForm(f => ({ ...f, weight: e.target.value }))} required /></div>
              <div><label>Water Intake (L)</label><input type="number" step="0.1" placeholder="e.g. 2.5" value={logForm.metrics.waterIntake} onChange={e => setLogForm(f => ({ ...f, metrics: { ...f.metrics, waterIntake: e.target.value } }))} /></div>
              <div><label>Sleep (hours)</label><input type="number" step="0.5" placeholder="e.g. 7.5" value={logForm.metrics.sleepHours} onChange={e => setLogForm(f => ({ ...f, metrics: { ...f.metrics, sleepHours: e.target.value } }))} /></div>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Notes (optional)</label>
              <input placeholder="How are you feeling today?" value={logForm.notes} onChange={e => setLogForm(f => ({ ...f, notes: e.target.value }))} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', textTransform: 'none', fontWeight: 500, fontSize: '0.9rem' }}>
                <input type="checkbox" checked={logForm.metrics.workoutDone} onChange={e => setLogForm(f => ({ ...f, metrics: { ...f.metrics, workoutDone: e.target.checked } }))} style={{ width: 'auto' }} />
                Workout completed today
              </label>
              <button type="submit" className="btn btn-primary" disabled={logging} style={{ padding: '0.6rem 1.5rem' }}>
                {logging ? 'Saving...' : '✓ Log Progress'}
              </button>
              {logMsg && <span style={{ fontSize: '0.9rem', color: logMsg.startsWith('✅') ? 'var(--green)' : 'var(--red)' }}>{logMsg}</span>}
            </div>
          </form>
        </div>

        {/* Charts */}
        {user?.isPro ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <h2 style={{ fontWeight: 800 }}>Progress Charts</h2>
              <span className="badge badge-purple">⚡ Pro</span>
            </div>
            {loadingProgress ? <Loader text="Loading charts..." /> : chartData.length >= 2 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                  <h3 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>⚖️ Weight Over Time</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7c6af7" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#7c6af7" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="date" tick={{ fill: 'var(--text2)', fontSize: 11 }} />
                      <YAxis tick={{ fill: 'var(--text2)', fontSize: 11 }} domain={['auto','auto']} />
                      <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10 }} />
                      <Area type="monotone" dataKey="weight" stroke="#7c6af7" fill="url(#wGrad)" strokeWidth={2} dot={{ fill: '#7c6af7', r: 4 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="card">
                  <h3 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>📊 BMI Trend</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="date" tick={{ fill: 'var(--text2)', fontSize: 11 }} />
                      <YAxis tick={{ fill: 'var(--text2)', fontSize: 11 }} domain={['auto','auto']} />
                      <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10 }} />
                      <Line type="monotone" dataKey="bmi" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text2)' }}>
                Log at least 2 progress entries to see your charts.
              </div>
            )}
          </motion.div>
        ) : (
          <ProBadge message="Upgrade to Pro to unlock full progress charts, BMI trend analysis, and unlimited progress history." />
        )}
      </div>
    </div>
  );
}
