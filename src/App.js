import React, { useState } from 'react';
import UserForm from './components/UserForm';
import MealPlanResult from './components/MealPlanResult';
import Header from './components/Header';
import './App.css';

function App() {
  const [mealPlan, setMealPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userProfile, setUserProfile] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    setUserProfile(formData);

    try {
      const response = await fetch('http://localhost:8000/generate-meal-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setMealPlan(data);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMealPlan(null);
    setError(null);
    setUserProfile(null);
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        {!mealPlan && !loading && (
          <UserForm onSubmit={handleSubmit} error={error} />
        )}

        {loading && (
          <div className="loading-screen">
            <div className="loading-inner">
              <div className="loading-animation">
                <div className="thali-spinner">
                  <span>🍽️</span>
                </div>
              </div>
              <h2 className="loading-title">Crafting your personalized meal plan</h2>
              <p className="loading-subtitle">
                Balancing flavours, nutrients, and your health goals...
              </p>
              <div className="loading-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}

        {mealPlan && !loading && (
          <MealPlanResult
            data={mealPlan}
            userProfile={userProfile}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}

export default App;
