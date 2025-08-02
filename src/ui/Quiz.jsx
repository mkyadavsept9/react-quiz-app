import { useContext, useMemo } from "react";
import Progress from "../features/Progress";
import Timer from "../features/Timer";
import { QuizContext } from "../context/QuizProvider";
import shuffleArray from "../helpers/shuffleArray";
import decodeHTMLEntities from "../helpers/decodeHTMLEntities";

function Quiz() {
  const {
    currentQuestion,
    index,
    numQuestions,
    hasAnswered,
    selectedOption,
    dispatch,
  } = useContext(QuizContext);

  const correct_answer = currentQuestion.correct_answer;
  const options = useMemo(
    () =>
      shuffleArray([
        currentQuestion.correct_answer,
        ...currentQuestion.incorrect_answers,
      ]),
    [currentQuestion]
  );

  function handleAnswer(e) {
    dispatch({
      type: "answered",
      payload: e.target.value,
    });
  }

  function handleNextQuestion() {
    dispatch({
      type: "nextQuestion",
    });
  }
  function handleResult() {
    dispatch({
      type: "getResult",
    });
  }
  return (
    <div id="quiz--container">
      <Progress />
      <div id="question">
        <p>
          Q{index + 1}. {decodeHTMLEntities(currentQuestion.question)}
        </p>
      </div>

      <div className="options--container">
        {options.map((option, i) => {
          return (
            <button
              className={`btn btn--option ${
                hasAnswered
                  ? `${option === correct_answer ? "correct" : "wrong"}`
                  : ""
              } ${option === selectedOption ? "slide--right" : ""}`}
              key={i}
              value={option}
              onClick={(e) => handleAnswer(e)}
              disabled={hasAnswered}
            >
              {decodeHTMLEntities(option)}
            </button>
          );
        })}
      </div>

      <Timer />

      {hasAnswered && index < numQuestions - 1 && (
        <button className="btn btn--next" onClick={handleNextQuestion}>
          Next &rarr;
        </button>
      )}

      {hasAnswered && index === numQuestions - 1 && (
        <button className="btn btn--result" onClick={handleResult}>
          Result &rarr;
        </button>
      )}
    </div>
  );
}

export default Quiz;
