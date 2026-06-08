import { useState } from "react";
import Header from "./Header";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";
import OptionList from "./OptionList";
import NextButton from "./NextButton";
import ScoreScreen from "./ScoreScreen";
import "./QuizApp.css";

const questions = [
  {
    question: "What does useState return?",
    options: [
      "A single state value",
      "An array with state and setter",
      "An object with methods",
      "A promise",
    ],
    answer: 1,
  },
  {
    question: "Which hook is used for side effects?",
    options: ["useState", "useEffect", "useRef", "useMemo"],
    answer: 1,
  },
  {
    question: "What is JSX?",
    options: [
      "A database query language",
      "A JavaScript extension for UI",
      "A CSS framework",
      "A backend language",
    ],
    answer: 1,
  },
  {
    question: "Which method renders React to DOM?",
    options: [
      "React.mount()",
      "ReactDOM.render()",
      "renderHTML()",
      "useRender()",
    ],
    answer: 1,
  },
  {
    question: "What does key prop do?",
    options: [
      "Styles components",
      "Helps React identify elements",
      "Stores state",
      "Handles events",
    ],
    answer: 1,
  },
];

function QuizApp() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[current];

  const handleSelect = (i) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const handleRetry = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setDone(false);
  };

  return (
    <div className="quiz-root">
      <div className="quiz-card">
        {!done ? (
          <>
            <Header total={questions.length} />
            <ProgressBar
              current={current}
              total={questions.length}
              answered={answered}
            />
            <QuestionCard
              question={q.question}
              current={current}
              total={questions.length}
            />
            <OptionList
              options={q.options}
              selected={selected}
              answered={answered}
              correctAnswer={q.answer}
              onSelect={handleSelect}
            />
            {answered && (
              <NextButton
                isLast={current + 1 === questions.length}
                onClick={handleNext}
              />
            )}
          </>
        ) : (
          <ScoreScreen
            score={score}
            total={questions.length}
            onRetry={handleRetry}
          />
        )}
      </div>
    </div>
  );
}

export default QuizApp;