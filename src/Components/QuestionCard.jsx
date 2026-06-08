import "./QuestionCard.css";

function QuestionCard({ question, current, total }) {
  return (
    <>
      <div className="question-num">
        Question {current + 1} of {total}
      </div>
      <div className="question-text">{question}</div>
    </>
  );
}

export default QuestionCard;
