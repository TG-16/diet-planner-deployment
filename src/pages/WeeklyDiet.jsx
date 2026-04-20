import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DailyMeals from "../components/DailyMeals.jsx";
import { profileContext, dietPlanContext, mealDetailContext } from "../services/AppContext.js";
import "./weeklyDiet.css";

export default function WeeklyDiet() {
  const navigate = useNavigate();
  const { profile } = useContext(profileContext);
  const { dietPlan } = useContext(dietPlanContext);
  const { setMealDetail } = useContext(mealDetailContext);

  useEffect(() => {
    if (!dietPlan || !dietPlan.diet_plan) navigate("/");
  }, [dietPlan, navigate]);

  if (!dietPlan || !dietPlan.diet_plan) return null;

  const weeklyPlan = dietPlan.diet_plan.weekly_diet_plan;
  const targets = dietPlan.targets;
  const water = dietPlan.water;
  const gender = (profile.gender || "male").toLowerCase();
  const avatarSrc = `/images/no_background/${gender}_avatar-removebg-preview.png`;

  const handleShowDetail = (dailyPlan) => {
    setMealDetail(dailyPlan);
    navigate("/mealDescription");
  };

  return (
    <div className="weeklyDiet">
      <div className="profilePic">
        <img src={avatarSrc} alt="profile avatar" />
      </div>
      <div className="profile">
        <div>
          <p>Name: <i>{profile.name}</i></p>
          <p>Goal: <b>{profile.goal}</b></p>
        </div>
        <div>
          <p>Weight: <i>{profile.weight} Kg</i></p>
          <p>Height: <i>{profile.height} Cm</i></p>
        </div>
      </div>
      {targets && (
        <div className="targetSummary">
          Daily target: <strong>{targets.calories} kcal</strong> · P {targets.protein}g · C {targets.carb}g · F {targets.fat}g
          {water ? ` · 💧 ${water}` : ""}
        </div>
      )}
      {weeklyPlan.map((dp) => (
        <DailyMeals key={dp.day} day={dp.day}
          breakFast={dp.breakfast} lunch={dp.lunch} dinner={dp.dinner}
          onClick={() => handleShowDetail(dp)} />
      ))}
    </div>
  );
}
