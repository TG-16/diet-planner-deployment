import "./dailyMeal.css";

export default function DailyMeals({ day, breakFast, lunch, dinner, onClick }) {
  return (
    <div onClick={onClick} className="dailyMeal">
      <p className="dates">{day}</p>
      <div>
        <img src={`/images/no_background/${breakFast.meal}-removebg-preview.png`} alt={breakFast.meal} />
        <p>{breakFast.meal}</p>
      </div>
      <div>
        <img src={`/images/no_background/${lunch.meal}-removebg-preview.png`} alt={lunch.meal} />
        <p>{lunch.meal}</p>
      </div>
      <div>
        <img src={`/images/no_background/${dinner.meal}-removebg-preview.png`} alt={dinner.meal} />
        <p>{dinner.meal}</p>
      </div>
    </div>
  );
}
