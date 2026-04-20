import "./singleInput.css";

export default function SingleInput({ title, type, placeholderText, state, setState, goToNextStep }) {
  return (
    <div className="singleInput">
      <h2>{title}</h2>
      <input
        type={type}
        placeholder={placeholderText}
        value={state}
        onChange={(e) => setState(e.target.value)}
      />
      <button onClick={goToNextStep} disabled={!state}>Next</button>
    </div>
  );
}
