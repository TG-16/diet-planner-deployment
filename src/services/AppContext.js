import { createContext } from "react";

export const profileContext = createContext({ profile: {}, setProfile: () => {} });
export const dietPlanContext = createContext({ dietPlan: {}, setDietPlan: () => {} });
export const mealDetailContext = createContext({ mealDetail: {}, setMealDetail: () => {} });
