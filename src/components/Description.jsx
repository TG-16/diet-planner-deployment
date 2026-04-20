import "./description.css";

export default function Description({ meal }) {
  return (
    <div className="description">
      <div className="mainMeal">
        <img src={`/images/no_background/${meal.meal}-removebg-preview.png`} alt={meal.meal} />
        <p><b>{meal.meal}</b></p>
      </div>
      <div className="calories">
        <p>Protien: <b>{meal.calorie.protien}g</b></p>
        <p>Fat: <b>{meal.calorie.fat}g</b></p>
        <p>carb: <b>{meal.calorie.carb}g</b></p>
      </div>
      <div className="ads">
        {meal.ads_on.map((ads) => (
          <span key={ads}>
            <img src={`/images/no_background/${ads}-removebg-preview.png`} alt={ads} />
            <p>{ads}</p>
          </span>
        ))}
      </div>
    </div>
  );
}
