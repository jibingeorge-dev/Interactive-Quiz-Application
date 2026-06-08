import "./OptionList.css";

const LABELS = ["A", "B", "C", "D"];

function getOptionState(i, selected, correct, answered) {
  if (!answered) return i === selected ? "highlight" : "idle";
  if (i === correct) return "correct";
  if (i === selected && selected !== correct) return "wrong";
  return "idle";
}

function getDotLabel(state, label) {
  if (state === "correct") return "✓";
  if (state === "wrong") return "✕";
  return label;
}

function OptionList({ options, selected, answered, correctAnswer, onSelect }) {
  return (
    <ul className="options-list">
      {options.map((opt, i) => {
        const state = getOptionState(i, selected, correctAnswer, answered);

        const btnClass = `option-btn ${
          state === "idle" && answered ? "idle-answered" : state
        }`;

        return (
          <li key={i}>
            <button className={btnClass} onClick={() => onSelect(i)}>
              <span className="option-dot">
                {getDotLabel(state, LABELS[i])}
              </span>
              {opt}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default OptionList;