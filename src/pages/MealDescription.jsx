import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { mealDetailContext } from "../services/AppContext.js";
import Description from "../components/Description.jsx";
import "../components/description.css";

export default function MealDescription() {
  const navigate = useNavigate();
  const { mealDetail } = useContext(mealDetailContext);

  useEffect(() => {
    if (!mealDetail || !mealDetail.day) navigate("/weeklyDietPlan");
  }, [mealDetail, navigate]);

  if (!mealDetail || !mealDetail.day) return null;

  return (
    <>
      <p className="day">{mealDetail.day}</p>
      <div className="headings">
        <p>Main meal</p>
        <p>Nutrients</p>
        <p>Ads on</p>
      </div>
      <Description meal={mealDetail.breakfast} />
      <Description meal={mealDetail.lunch} />
      <Description meal={mealDetail.dinner} />
      <button className="back" onClick={() => navigate("/weeklyDietPlan")}>back</button>
    </>
  );
}
