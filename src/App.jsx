import { Routes, Route } from "react-router-dom";
import OnBoarding from "./pages/OnBoarding.jsx";
import Loading from "./pages/Loading.jsx";
import WeeklyDiet from "./pages/WeeklyDiet.jsx";
import MealDescription from "./pages/MealDescription.jsx";

export default function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<OnBoarding />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/weeklyDietPlan" element={<WeeklyDiet />} />
        <Route path="/mealDescription" element={<MealDescription />} />
        <Route path="*" element={<OnBoarding />} />
      </Routes>
    </div>
  );
}
