import { useEffect, useState } from "react";
import { profileContext, dietPlanContext, mealDetailContext } from "./AppContext.js";

function readLocal(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function writeLocal(key, value) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

export function AppProviders({ children }) {
  const [profile, setProfile] = useState(() => readLocal("profile", {}));
  const [dietPlan, setDietPlan] = useState(() => readLocal("dietPlan", {}));
  const [mealDetail, setMealDetail] = useState({});

  useEffect(() => writeLocal("profile", profile), [profile]);
  useEffect(() => writeLocal("dietPlan", dietPlan), [dietPlan]);

  return (
    <dietPlanContext.Provider value={{ dietPlan, setDietPlan }}>
      <mealDetailContext.Provider value={{ mealDetail, setMealDetail }}>
        <profileContext.Provider value={{ profile, setProfile }}>
          {children}
        </profileContext.Provider>
      </mealDetailContext.Provider>
    </dietPlanContext.Provider>
  );
}
