import React, { useState } from 'react';
import './MealPlanResult.css';

const MEAL_ICONS = {
  breakfast: '🌅',
  lunch: '☀️',
  dinner: '🌙',
  snacks: '🍎',
  snack: '🍎',
  pre_workout: '⚡',
  post_workout: '💪',
};

const MACRO_COLORS = {
  calories: '#FF6B00',
  protein: '#2D6A4F',
  carbs: '#7C3AED',
  fats: '#D97706',
};

function NutritionBar({ label, value, unit, max, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="nutrition-bar">
      <div className="nutrition-bar-header">
        <span className="nutrition-bar-label">{label}</span>
        <span className="nutrition-bar-value" style={{ color }}>
          {value}{unit}
        </span>
      </div>
      <div className="nutrition-bar-track">
        <div
          className="nutrition-bar-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}

function MealCard({ mealKey, mealData }) {
  const [expanded, setExpanded] = useState(true);
  const label = mealKey.replace(/_/g, ' ');
  const icon = MEAL_ICONS[mealKey] || '🍽️';

  // mealData can be a string or an object with { items, calories, description }
  const isObj = typeof mealData === 'object' && mealData !== null;
  const items = isObj ? (mealData.items || [mealData.description || '']) : [mealData];
  const calories = isObj ? mealData.calories : null;

  return (
    <div className="meal-card">
      <button
        className="meal-card-header"
        onClick={() => setExpanded(e => !e)}
        type="button"
      >
        <div className="meal-card-title">
          <span className="meal-icon">{icon}</span>
          <span className="meal-name">{label}</span>
        </div>
        <div className="meal-card-right">
          {calories && <span className="meal-calories">{calories} kcal</span>}
          <span className="meal-chevron">{expanded ? '▲' : '▼'}</span>
        </div>
      </button>

      {expanded && (
        <div className="meal-card-body">
          {items.map((item, i) => (
            <div key={i} className="meal-item">
              <span className="meal-item-dot" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function MealPlanResult({ data, userProfile, onReset }) {
  const { meal_plan = {}, nutrition = {}, insights = '' } = data;

  const goalLabels = {
    weight_loss: 'Weight Loss',
    weight_gain: 'Weight Gain',
    maintain: 'Maintain Weight',
    muscle_gain: 'Muscle Gain',
  };

  return (
    <div className="result-wrapper">
      {/* Top bar */}
      <div className="result-topbar">
        <div className="result-user">
          <div className="result-avatar">
            {userProfile?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div>
            <div className="result-username">{userProfile?.name || 'Your'} plan</div>
            <div className="result-goal">
              Goal: {goalLabels[userProfile?.goal] || userProfile?.goal}
              {' · '}
              {userProfile?.region?.replace(/_/g, ' ')}
            </div>
          </div>
        </div>
        <button className="btn-reset" onClick={onReset} type="button">
          ← New Plan
        </button>
      </div>

      <h1 className="result-title">Your Daily Meal Plan</h1>

      <div className="result-layout">
        {/* Left: Meal Plan */}
        <div className="meals-section">
          <h2 className="section-heading">Today's Meals</h2>
          <div className="meals-list">
            {Object.entries(meal_plan).length > 0
              ? Object.entries(meal_plan).map(([key, val]) => (
                  <MealCard key={key} mealKey={key} mealData={val} />
                ))
              : <p className="empty-state">No meals returned. Please try again.</p>
            }
          </div>
        </div>

        {/* Right: Nutrition + Insights */}
        <div className="sidebar-section">
          {/* Nutrition Summary */}
          <div className="nutrition-card">
            <h2 className="section-heading">Nutritional Summary</h2>
            <div className="calorie-badge">
              <span className="calorie-number">{nutrition.calories ?? '—'}</span>
              <span className="calorie-label">kcal / day</span>
            </div>
            <div className="macro-bars">
              {nutrition.protein && (
                <NutritionBar
                  label="Protein"
                  value={parseInt(nutrition.protein)}
                  unit="g"
                  max={200}
                  color={MACRO_COLORS.protein}
                />
              )}
              {nutrition.carbs && (
                <NutritionBar
                  label="Carbohydrates"
                  value={parseInt(nutrition.carbs)}
                  unit="g"
                  max={400}
                  color={MACRO_COLORS.carbs}
                />
              )}
              {nutrition.fats && (
                <NutritionBar
                  label="Fats"
                  value={parseInt(nutrition.fats)}
                  unit="g"
                  max={100}
                  color={MACRO_COLORS.fats}
                />
              )}
              {nutrition.fiber && (
                <NutritionBar
                  label="Fiber"
                  value={parseInt(nutrition.fiber)}
                  unit="g"
                  max={40}
                  color="#6B7280"
                />
              )}
            </div>
          </div>

          {/* Insights */}
          {insights && (
            <div className="insights-card">
              <h2 className="section-heading">💡 Nutritionist Insights</h2>
              <p className="insights-text">{insights}</p>
            </div>
          )}

          {/* Tips */}
          <div className="tips-card">
            <h3 className="tips-heading">General Tips</h3>
            <ul className="tips-list">
              <li>Drink 8–10 glasses of water daily</li>
              <li>Eat slowly and mindfully — no screens at meals</li>
              <li>Have dinner at least 2 hours before bed</li>
              <li>Don't skip breakfast — it sets your metabolism</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="result-footer">
        <p>This plan is AI-generated and for informational purposes only. Consult a registered dietitian for medical advice.</p>
        <button className="btn-generate-new" onClick={onReset} type="button">
          Generate a New Plan
        </button>
      </div>
    </div>
  );
}

export default MealPlanResult;
