# Diet Planner — Frontend

React + Vite + React Router. Talks to the backend defined in `.env`:

```
VITE_API_URL=http://localhost:4000
```

## Run

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build into dist/
npm run preview      # preview the production build
```

## Routes
- `/`                  Onboarding (7-step form)
- `/loading`           Spinner while the plan is being generated
- `/weeklyDietPlan`    7-day meal grid
- `/mealDescription`   Per-day macro detail
