import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import SingleInput from "../components/SingleInput.jsx";
import MultipleChoiceInput from "../components/MultipleInput.jsx";
import { profileContext, dietPlanContext } from "../services/AppContext.js";
import { onboard } from "../services/api.js";
import "./onboarding.css";

export default function OnBoarding() {
  const navigate = useNavigate();
  const { setProfile } = useContext(profileContext);
  const { setDietPlan } = useContext(dietPlanContext);

  const [next, setNext] = useState(1);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState("");
  const [goal, setGoal] = useState("");
  const [activity, setActivity] = useState("");

  const goToNextStep = () => setNext((n) => n + 1);

  const handleSubmit = async () => {
    navigate("/loading");
    try {
      const received = await onboard({ name, age, weight, height, gender, goal, activity });
      setProfile({ name, height, weight, goal, gender });
      setDietPlan(received);
      navigate("/weeklyDietPlan");
    } catch (err) {
      console.error(err);
      alert("Something went wrong building your plan. Please try again.");
      navigate("/");
    }
  };

  return (
    <div className="onboarding">
      {next === 1 && <SingleInput title="Name" type="text" placeholderText="Abebe" state={name} setState={setName} goToNextStep={goToNextStep} />}
      {next === 2 && <SingleInput title="Age" type="number" placeholderText="21" state={age} setState={setAge} goToNextStep={goToNextStep} />}
      {next === 3 && <SingleInput title="Weight" type="number" placeholderText="64 Kg" state={weight} setState={setWeight} goToNextStep={goToNextStep} />}
      {next === 4 && <SingleInput title="Height" type="number" placeholderText="170 Cm" state={height} setState={setHeight} goToNextStep={goToNextStep} />}
      {next === 5 && (
        <MultipleChoiceInput title="Gender" name="gender"
          values={{ firstValue: "Male", secondValue: "Female", thirdValue: "disable" }}
          setState={setGender} goToNextStep={goToNextStep} />
      )}
      {next === 6 && (
        <MultipleChoiceInput title="Goal" name="goal"
          values={{ firstValue: "Increase Weight", secondValue: "Maintain", thirdValue: "Decrese Weight" }}
          setState={setGoal} goToNextStep={goToNextStep} />
      )}
      {next === 7 && (
        <MultipleChoiceInput title="Activity Type" name="activity"
          values={{ firstValue: "Super Active", secondValue: "Active", thirdValue: "Mildly Active" }}
          setState={setActivity} goToNextStep={handleSubmit} nextText="Finish" />
      )}
    </div>
  );
}
