import "./ScoreScreen.css";

function getMessage(score, total) {
  const pct = score / total;

  if (pct === 1) return "Perfect score — outstanding!";
  if (pct >= 0.8) return "Great work, nearly flawless.";
  if (pct >= 0.6) return "Good effort, keep improving.";
  return "Keep practicing!";
}

function ScoreScreen({ score, total, onRetry }) {
  return (
    <div className="score-wrap">

      <div className="score-badge">
        ✦ Results
      </div>

      <div className="score-circle">
        <div className="score-num">{score}</div>
        <div className="score-den">/ {total}</div>
      </div>

      <h2 className="score-title">
        {getMessage(score, total)}
      </h2>

      <p className="score-desc">
        You answered {score} out of {total} questions correctly.
      </p>

      <button className="retry-btn" onClick={onRetry}>
        Try Again
      </button>

    </div>
  );
}

export default ScoreScreen;
// import "./ScoreScreen.css";

// function getMessage(score, total) {
//   const pct = score / total;

//   if (pct === 1) return "Perfect score — outstanding!";
//   if (pct >= 0.8) return "Great work, nearly flawless.";
//   if (pct >= 0.6) return "Good effort, keep improving.";
//   return "Keep practicing!";
// }

// function ScoreScreen({ score, total, onRetry }) {
//   return (
//     <div className="score-wrap">
//       <h2>{getMessage(score, total)}</h2>
//       <p>
//         You scored {score} / {total}
//       </p>
//       <button className="retry-btn" onClick={onRetry}>Try Again</button>
//     </div>
//   );
// }

// export default ScoreScreen;