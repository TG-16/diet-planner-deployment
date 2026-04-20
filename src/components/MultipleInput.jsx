import { useEffect } from "react";
import "./multipleInput.css";

export default function MultipleChoiceInput({
  title, name, values, setState, nextText = "Next", goToNextStep,
}) {
  useEffect(() => {
    setState(values.firstValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="singleInput">
      <h2>{title}</h2>
      <div>
        <span>
          <label htmlFor={values.firstValue}>{values.firstValue}</label>
          <input defaultChecked id={values.firstValue} type="radio" name={name}
            value={values.firstValue} onChange={(e) => setState(e.target.value)} />
        </span>
        <span>
          <label htmlFor={values.secondValue}>{values.secondValue}</label>
          <input id={values.secondValue} type="radio" name={name}
            value={values.secondValue} onChange={(e) => setState(e.target.value)} />
        </span>
        {values.thirdValue !== "disable" && (
          <span>
            <label htmlFor={values.thirdValue}>{values.thirdValue}</label>
            <input id={values.thirdValue} type="radio" name={name}
              value={values.thirdValue} onChange={(e) => setState(e.target.value)} />
          </span>
        )}
      </div>
      <button onClick={goToNextStep}>{nextText}</button>
    </div>
  );
}
