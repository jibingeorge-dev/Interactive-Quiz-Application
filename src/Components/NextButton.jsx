import "./NextButton.css";

function NextButton({ isLast, onClick }) {
  return (
    <button className="next-btn" onClick={onClick}>
      {isLast ? "See Results →" : "Next Question →"}
    </button>
  );
}

export default NextButton;
