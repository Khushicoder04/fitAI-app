import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Loader from '../components/common/Loader';
import ProBadge from '../components/common/ProBadge';
import MealCard from '../components/common/MealCard';

const DAYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

export default function DietPlan() {
  const { user } = useAuth();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeDay, setActiveDay] = useState('monday');
  const [error, setError] = useState('');
  const [showGrocery, setShowGrocery] = useState(false);

  // Nutrition preferences (free + pro)
  const [prefs, setPrefs] = useState({
    diet: 'both',
    allergies: '',
  });
  const [showPrefs, setShowPrefs] = useState(false);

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
        preferences: {
          diet: prefs.diet,
          allergies: prefs.allergies ? prefs.allergies.split(',').map(s => s.trim()) : []
        }
      });
      setResult(data.data);
    } catch (err) {
      setError('Could not load diet plan. Please complete your profile on the Dashboard first.');
    } finally { setLoading(false); }
  };

  if (loading) return <div style={{ paddingTop: '100px' }}><Loader text="Generating your personalized diet plan..." /></div>;

  const groceryList = result?.groceryList;

  return (
    <div style={{ paddingTop: '80px', minHeight: '100vh', padding: '6rem 0 4rem' }}>
      <div className="container">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: '0.5rem' }}>
            🥗 <span className="gradient-text">Your Diet Plan</span>
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: '1.05rem' }}>Personalized nutrition guide with meal photos and grocery lists.</p>
        </motion.div>

        {/* Nutrition Preferences */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
            onClick={() => setShowPrefs(s => !s)}>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>🍽️ Nutrition Preferences</h3>
              <p style={{ color: 'var(--text2)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                Diet type: <strong style={{ color: 'var(--accent)' }}>{prefs.diet}</strong>
                {prefs.allergies && ` · Allergies: ${prefs.allergies}`}
              </p>
            </div>
            <span style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>{showPrefs ? '▲' : '▼'}</span>
          </div>

          {showPrefs && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{ marginTop: '1.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <label>Diet Preference</label>
                <select value={prefs.diet} onChange={e => setPrefs(p => ({ ...p, diet: e.target.value }))}>
                  <option value="both">No Preference (Both)</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="non-veg">Non-Vegetarian</option>
                  <option value="keto">Keto / Low-Carb</option>
                  <option value="mediterranean">Mediterranean</option>
                </select>
              </div>
              <div>
                <label>Allergies / Avoid (comma separated)</label>
                <input placeholder="e.g. gluten, dairy, nuts" value={prefs.allergies}
                  onChange={e => setPrefs(p => ({ ...p, allergies: e.target.value }))} />
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <button onClick={fetchPlan} className="btn btn-primary" style={{ width: '100%' }}>
                  🔄 Update Plan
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
            {/* Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              {[
                { label: 'Daily Calories', value: result.summary.calorieTarget + ' kcal', icon: '🔥' },
                { label: 'Protein', value: result.diet.macros.protein, icon: '🥩' },
                { label: 'Carbs', value: result.diet.macros.carbs, icon: '🌾' },
                { label: 'Fats', value: result.diet.macros.fats, icon: '🥑' },
                { label: 'Hydration', value: result.summary.hydrationGoal + 'L', icon: '💧' },
              ].map(s => (
                <div key={s.label} className="card" style={{ textAlign: 'center', padding: '1rem' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>{s.icon}</div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem' }}>{s.value}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text2)' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Basic tips */}
            <div className="card" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontWeight: 800, marginBottom: '0.75rem' }}>{result.diet.title}</h2>
              <p style={{ color: 'var(--text2)', marginBottom: '1rem' }}>{result.diet.description}</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {result.diet.tips.map(tip => (
                  <li key={tip} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text2)' }}>
                    <span style={{ color: 'var(--green)' }}>✓</span> {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro weekly meal plan */}
            {user?.isPro && result.detailedMealPlan ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <h2 style={{ fontWeight: 800 }}>7-Day Meal Plan</h2>
                    <span className="badge badge-purple">⚡ Pro</span>
                  </div>
                  {groceryList && (
                    <button onClick={() => setShowGrocery(s => !s)} className="btn btn-outline"
                      style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
                      🛒 {showGrocery ? 'Hide' : 'Show'} Grocery List
                    </button>
                  )}
                </div>

                {/* Grocery List */}
                {showGrocery && groceryList && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="card" style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(34,197,94,0.08), rgba(124,106,247,0.05))', border: '1px solid rgba(34,197,94,0.2)' }}>
                    <h3 style={{ fontWeight: 800, marginBottom: '1rem' }}>🛒 Weekly Grocery List</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
                      {Object.entries(groceryList).filter(([, items]) => items.length > 0).map(([cat, items]) => (
                        <div key={cat}>
                          <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text2)', marginBottom: '0.4rem' }}>{cat}</div>
                          {items.map(item => (
                            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.88rem', padding: '0.2rem 0' }}>
                              <span style={{ color: 'var(--green)' }}>○</span> {item}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text2)', marginTop: '1rem' }}>
                      💡 Quantities depend on your serving sizes. Buy fresh produce weekly, dry goods bi-weekly.
                    </p>
                  </motion.div>
                )}

                {/* Day tabs */}
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                  {DAYS.map(day => (
                    <button key={day} onClick={() => setActiveDay(day)}
                      style={{ padding: '0.5rem 1rem', borderRadius: 8, border: '1px solid', flexShrink: 0,
                        borderColor: activeDay === day ? 'var(--accent)' : 'var(--border)',
                        background: activeDay === day ? 'var(--glow)' : 'transparent',
                        color: activeDay === day ? 'var(--accent)' : 'var(--text2)',
                        fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize', fontSize: '0.85rem' }}>
                      {day.slice(0,3).toUpperCase()}
                    </button>
                  ))}
                </div>

                {result.detailedMealPlan[activeDay] && (
                  <motion.div key={activeDay} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                      <MealCard mealType="breakfast" meal={result.detailedMealPlan[activeDay].breakfast} isPro={true} />
                      <MealCard mealType="lunch" meal={result.detailedMealPlan[activeDay].lunch} isPro={true} />
                      <MealCard mealType="dinner" meal={result.detailedMealPlan[activeDay].dinner} isPro={true} />
                      {result.detailedMealPlan[activeDay].snacks?.map((snack, i) => (
                        <MealCard key={i} mealType="snack" meal={snack} isPro={true} />
                      ))}
                    </div>

                    {/* Day calorie total */}
                    {(() => {
                      const d = result.detailedMealPlan[activeDay];
                      const total = (d.breakfast?.calories || 0) + (d.lunch?.calories || 0) + (d.dinner?.calories || 0) + (d.snacks?.reduce((s, sn) => s + (sn.calories || 0), 0) || 0);
                      return total > 0 ? (
                        <div style={{ textAlign: 'center', padding: '0.75rem', background: 'var(--surface2)', borderRadius: 12, fontSize: '0.9rem' }}>
                          <span style={{ color: 'var(--text2)' }}>Total for {activeDay}: </span>
                          <strong style={{ color: 'var(--accent)' }}>{total} kcal</strong>
                          <span style={{ color: 'var(--text2)', marginLeft: '1rem' }}>Target: {result.summary.calorieTarget} kcal</span>
                        </div>
                      ) : null;
                    })()}
                  </motion.div>
                )}
              </motion.div>
            ) : !user?.isPro ? (
              <ProBadge message="Upgrade to Pro for the full 7-day meal plan with food photos, calorie breakdowns, and a weekly grocery list." />
            ) : null}
          </>
        )}

        {!result && !loading && !error && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🥗</div>
            <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>No plan yet</h3>
            <p style={{ color: 'var(--text2)', marginBottom: '1.5rem' }}>Complete your assessment on the Dashboard to generate your diet plan.</p>
            <a href="/dashboard" className="btn btn-primary">Go to Dashboard →</a>
          </div>
        )}
      </div>
    </div>
  );
}
