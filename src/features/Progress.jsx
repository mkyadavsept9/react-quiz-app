import { useContext } from "react";
import { QuizContext } from "../context/QuizProvider";

function Progress() {
  const { numQuestions, index, points } = useContext(QuizContext);
  return (
    <>
      <progress
        className="progress"
        value={index + 1}
        max={numQuestions}
      ></progress>
      <div className="stats">
        <p>{index + 1}/{numQuestions}</p>
        <p>{points} Points</p>
      </div>
    </>
  );
}

export default Progress;
