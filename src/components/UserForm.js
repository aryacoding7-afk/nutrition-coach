import React, { useState } from 'react';
import './UserForm.css';

const GOALS = [
  { value: 'weight_loss', label: 'Weight Loss', icon: '📉' },
  { value: 'weight_gain', label: 'Weight Gain', icon: '📈' },
  { value: 'maintain', label: 'Maintain Weight', icon: '⚖️' },
  { value: 'muscle_gain', label: 'Muscle Gain', icon: '💪' },
];

const DIET_TYPES = [
  { value: 'vegetarian', label: 'Vegetarian', icon: '🥦' },
  { value: 'non_vegetarian', label: 'Non-Vegetarian', icon: '🍗' },
  { value: 'vegan', label: 'Vegan', icon: '🌱' },
  { value: 'eggetarian', label: 'Eggetarian', icon: '🥚' },
];

const REGIONS = [
  { value: 'north_indian', label: 'North Indian' },
  { value: 'south_indian', label: 'South Indian' },
  { value: 'west_indian', label: 'West Indian' },
  { value: 'east_indian', label: 'East Indian' },
];

const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Sedentary', desc: 'Desk job, little/no exercise' },
  { value: 'light', label: 'Light', desc: 'Light exercise 1-3 days/week' },
  { value: 'moderate', label: 'Moderate', desc: 'Exercise 3-5 days/week' },
  { value: 'active', label: 'Active', desc: 'Hard exercise 6-7 days/week' },
];

const HEALTH_CONDITIONS = [
  'Diabetes', 'Hypertension', 'High Cholesterol', 'PCOS', 'Thyroid', 'None'
];

function UserForm({ onSubmit, error }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    weight: '',
    height: '',
    goal: '',
    diet_type: '',
    region: '',
    activity_level: '',
    health_conditions: [],
    allergies: '',
    meals_per_day: '3',
  });

  const [validationError, setValidationError] = useState('');

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setValidationError('');
  };

  const toggleCondition = (condition) => {
    setForm(prev => {
      const current = prev.health_conditions;
      if (condition === 'None') return { ...prev, health_conditions: ['None'] };
      const filtered = current.filter(c => c !== 'None');
      if (filtered.includes(condition)) {
        return { ...prev, health_conditions: filtered.filter(c => c !== condition) };
      }
      return { ...prev, health_conditions: [...filtered, condition] };
    });
  };

  const validateStep = () => {
    if (step === 1) {
      if (!form.name.trim()) return 'Please enter your name';
      if (!form.age || form.age < 10 || form.age > 100) return 'Please enter a valid age';
      if (!form.gender) return 'Please select your gender';
      if (!form.weight || form.weight < 20 || form.weight > 300) return 'Please enter a valid weight';
      if (!form.height || form.height < 100 || form.height > 250) return 'Please enter a valid height';
    }
    if (step === 2) {
      if (!form.goal) return 'Please select your health goal';
      if (!form.diet_type) return 'Please select your diet type';
      if (!form.region) return 'Please select your region';
    }
    return '';
  };

  const nextStep = () => {
    const err = validateStep();
    if (err) { setValidationError(err); return; }
    setStep(s => s + 1);
  };

  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = () => {
    const err = validateStep();
    if (err) { setValidationError(err); return; }
    onSubmit(form);
  };

  const bmi = form.weight && form.height
    ? (form.weight / ((form.height / 100) ** 2)).toFixed(1)
    : null;

  const getBmiLabel = (bmi) => {
    if (bmi < 18.5) return { label: 'Underweight', color: '#3B82F6' };
    if (bmi < 25) return { label: 'Healthy', color: '#16A34A' };
    if (bmi < 30) return { label: 'Overweight', color: '#F59E0B' };
    return { label: 'Obese', color: '#DC2626' };
  };

  return (
    <div className="form-wrapper">
      {/* Hero */}
      <div className="form-hero">
        <h1 className="form-hero-title">Your personalised<br />Indian nutrition plan</h1>
        <p className="form-hero-sub">
          Tell us about yourself and get a curated daily meal plan with nutritional insights — built around Indian foods you already love.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="step-indicator">
        {[1, 2, 3].map(s => (
          <React.Fragment key={s}>
            <div className={`step-dot ${step === s ? 'active' : step > s ? 'done' : ''}`}>
              {step > s ? '✓' : s}
            </div>
            {s < 3 && <div className={`step-line ${step > s ? 'done' : ''}`} />}
          </React.Fragment>
        ))}
      </div>
      <div className="step-labels">
        <span className={step >= 1 ? 'active' : ''}>Basic Info</span>
        <span className={step >= 2 ? 'active' : ''}>Diet & Goals</span>
        <span className={step >= 3 ? 'active' : ''}>Health Details</span>
      </div>

      {/* Form Card */}
      <div className="form-card">
        {/* STEP 1: Basic Info */}
        {step === 1 && (
          <div className="form-step">
            <h2 className="step-title">Tell us about yourself</h2>

            <div className="field">
              <label>Your name</label>
              <input
                type="text"
                placeholder="e.g. Priya Sharma"
                value={form.name}
                onChange={e => update('name', e.target.value)}
              />
            </div>

            <div className="field-row">
              <div className="field">
                <label>Age</label>
                <input
                  type="number"
                  placeholder="25"
                  value={form.age}
                  onChange={e => update('age', e.target.value)}
                  min="10"
                  max="100"
                />
              </div>
              <div className="field">
                <label>Gender</label>
                <select value={form.gender} onChange={e => update('gender', e.target.value)}>
                  <option value="">Select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  placeholder="65"
                  value={form.weight}
                  onChange={e => update('weight', e.target.value)}
                  min="20"
                  max="300"
                />
              </div>
              <div className="field">
                <label>Height (cm)</label>
                <input
                  type="number"
                  placeholder="165"
                  value={form.height}
                  onChange={e => update('height', e.target.value)}
                  min="100"
                  max="250"
                />
              </div>
            </div>

            {bmi && (
              <div className="bmi-card">
                <span className="bmi-label">Your BMI</span>
                <span className="bmi-value" style={{ color: getBmiLabel(bmi).color }}>
                  {bmi}
                </span>
                <span className="bmi-status" style={{ color: getBmiLabel(bmi).color }}>
                  {getBmiLabel(bmi).label}
                </span>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: Diet & Goals */}
        {step === 2 && (
          <div className="form-step">
            <h2 className="step-title">Your goal & diet preferences</h2>

            <div className="field">
              <label>Health goal</label>
              <div className="chip-grid">
                {GOALS.map(g => (
                  <button
                    key={g.value}
                    className={`chip ${form.goal === g.value ? 'selected' : ''}`}
                    onClick={() => update('goal', g.value)}
                    type="button"
                  >
                    <span className="chip-icon">{g.icon}</span>
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Diet type</label>
              <div className="chip-grid">
                {DIET_TYPES.map(d => (
                  <button
                    key={d.value}
                    className={`chip ${form.diet_type === d.value ? 'selected' : ''}`}
                    onClick={() => update('diet_type', d.value)}
                    type="button"
                  >
                    <span className="chip-icon">{d.icon}</span>
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Region / Cuisine preference</label>
              <select value={form.region} onChange={e => update('region', e.target.value)}>
                <option value="">Select your region</option>
                {REGIONS.map(r => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Meals per day</label>
              <div className="meals-slider-row">
                <input
                  type="range"
                  min="3"
                  max="6"
                  value={form.meals_per_day}
                  onChange={e => update('meals_per_day', e.target.value)}
                  className="meals-slider"
                />
                <span className="meals-value">{form.meals_per_day} meals</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Health Details */}
        {step === 3 && (
          <div className="form-step">
            <h2 className="step-title">Health details</h2>

            <div className="field">
              <label>Activity level</label>
              <div className="activity-grid">
                {ACTIVITY_LEVELS.map(a => (
                  <button
                    key={a.value}
                    className={`activity-card ${form.activity_level === a.value ? 'selected' : ''}`}
                    onClick={() => update('activity_level', a.value)}
                    type="button"
                  >
                    <span className="activity-label">{a.label}</span>
                    <span className="activity-desc">{a.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Health conditions (if any)</label>
              <div className="chip-grid">
                {HEALTH_CONDITIONS.map(c => (
                  <button
                    key={c}
                    className={`chip ${form.health_conditions.includes(c) ? 'selected' : ''}`}
                    onClick={() => toggleCondition(c)}
                    type="button"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Food allergies or dislikes <span className="optional">(optional)</span></label>
              <input
                type="text"
                placeholder="e.g. peanuts, mushrooms, bitter gourd"
                value={form.allergies}
                onChange={e => update('allergies', e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Validation Error */}
        {(validationError || error) && (
          <div className="error-banner">
            ⚠️ {validationError || error}
          </div>
        )}

        {/* Navigation */}
        <div className="form-nav">
          {step > 1 && (
            <button className="btn-secondary" onClick={prevStep} type="button">
              ← Back
            </button>
          )}
          <div style={{ flex: 1 }} />
          {step < 3 ? (
            <button className="btn-primary" onClick={nextStep} type="button">
              Continue →
            </button>
          ) : (
            <button className="btn-submit" onClick={handleSubmit} type="button">
              Generate My Meal Plan 🍽️
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserForm;
