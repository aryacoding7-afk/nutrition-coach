# 🌿 Aahar — AI Nutrition Coach (Indian Context)

A React frontend for a personalized Indian diet meal plan generator.

---

## Project Structure

```
nutrition-coach/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js / Header.css
│   │   ├── UserForm.js / UserForm.css       ← 3-step input form
│   │   └── MealPlanResult.js / MealPlanResult.css  ← Output display
│   ├── App.js / App.css
│   ├── index.js
│   └── index.css
└── package.json
```

---

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start
```

App runs at `http://localhost:3000`

---

## Backend API Expected

The frontend POSTs to `http://localhost:8000/generate-meal-plan`

### Request Body:
```json
{
  "name": "Priya",
  "age": "25",
  "gender": "female",
  "weight": "60",
  "height": "162",
  "goal": "weight_loss",
  "diet_type": "vegetarian",
  "region": "south_indian",
  "activity_level": "moderate",
  "health_conditions": ["None"],
  "allergies": "",
  "meals_per_day": "3"
}
```

### Expected Response:
```json
{
  "meal_plan": {
    "breakfast": {
      "items": ["Idli (2 pieces) with sambar", "Coconut chutney", "1 cup filter coffee"],
      "calories": 350,
      "description": "Light South Indian breakfast"
    },
    "lunch": {
      "items": ["1 cup brown rice", "Sambar", "Cabbage sabzi", "1 small cup curd"],
      "calories": 520
    },
    "dinner": {
      "items": ["2 chapati", "Dal tadka", "Cucumber raita", "Salad"],
      "calories": 480
    },
    "snacks": {
      "items": ["Handful of roasted chana", "1 banana"],
      "calories": 200
    }
  },
  "nutrition": {
    "calories": 1550,
    "protein": "65g",
    "carbs": "210g",
    "fats": "45g",
    "fiber": "28g"
  },
  "insights": "Your plan is calorie-controlled for weight loss. Protein is slightly above average to preserve muscle mass. The high fiber content from dal and vegetables will keep you full and support gut health."
}
```

> **Note:** `meal_plan` values can also be plain strings — the frontend handles both formats.

---

## Features

- ✅ 3-step user input form (Basic Info → Diet & Goals → Health Details)
- ✅ BMI calculator with live feedback
- ✅ Expandable meal cards for each meal
- ✅ Macro nutrition progress bars
- ✅ Nutritionist insight panel
- ✅ Responsive layout (mobile-friendly)
- ✅ Error handling & loading state

---

## Tech Stack

- React 18
- CSS Modules (plain CSS, no external UI library)
- Google Fonts: Playfair Display + DM Sans
- No external component library — fully custom UI

---

## Customisation Tips

| What | Where |
|------|-------|
| Change API URL | `src/App.js` → `fetch('http://localhost:8000/...')` |
| Add more health conditions | `src/components/UserForm.js` → `HEALTH_CONDITIONS` array |
| Add more regions | `UserForm.js` → `REGIONS` array |
| Change color scheme | `src/index.css` → CSS variables at `:root` |
