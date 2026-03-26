const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Gemini setup
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// 🍱 AI Meal Generator
async function generateMealPlan(data) {
  const prompt = `
Create a personalized Indian meal plan in STRICT JSON format.

User Details:
Age: ${data.age}
Weight: ${data.weight} kg
Height: ${data.height} cm
Goal: ${data.goal || "general fitness"}
Diet Type: ${data.diet_type || "vegetarian"}

Rules:
- Only Indian foods
- Keep meals realistic
- Provide calories for each meal
- Balanced nutrition

Return ONLY JSON in this format:

{
  "meal_plan": {
    "breakfast": { "items": ["item1", "item2"], "calories": number },
    "lunch": { "items": ["item1", "item2"], "calories": number },
    "dinner": { "items": ["item1", "item2"], "calories": number },
    "snacks": { "items": ["item1"], "calories": number }
  },
  "nutrition": {
    "calories": number,
    "protein": number,
    "carbs": number,
    "fats": number,
    "fiber": number
  },
  "insights": "short health insight"
}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let text = response.text;

    // Clean markdown if AI adds ```json
    text = text.replace(/```json/g, "").replace(/```/g, "").trim();

    return JSON.parse(text);
  } catch (err) {
    console.error("❌ Gemini Error:", err);

    // ✅ fallback (never crashes app)
    return {
      meal_plan: {
        breakfast: { items: ["Idli", "Sambar"], calories: 300 },
        lunch: { items: ["Rice", "Dal", "Sabzi"], calories: 600 },
        dinner: { items: ["Chapati", "Paneer"], calories: 500 },
        snacks: { items: ["Fruits"], calories: 200 },
      },
      nutrition: {
        calories: 1600,
        protein: 60,
        carbs: 220,
        fats: 50,
        fiber: 25,
      },
      insights: "Fallback plan due to AI error",
    };
  }
}

// 🚀 API Route
app.post("/generate-meal-plan", async (req, res) => {
  try {
    const result = await generateMealPlan(req.body);
    res.json(result);
  } catch (err) {
    console.error("❌ Server Error:", err);
    res.status(500).json({ error: "Gemini failed" });
  }
});

// 🚀 Start server
app.listen(8000, () => {
  console.log("✅ Server running on http://localhost:8000");
});