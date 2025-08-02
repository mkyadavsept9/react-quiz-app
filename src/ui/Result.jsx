import { useContext } from "react";
import Loader from "../utils/Loader";
import { QuizContext } from "../context/QuizProvider";

function Result() {
  const { userName, dispatch, points } = useContext(QuizContext);

  let emoji;
  let remarks;

  if (points >= 90) {
    emoji = "🥇";
    remarks = "Excellent";
  }
  if (points >= 80 && points < 90) {
    emoji = "🥈";
    remarks = "Awesome";
  }
  if (points >= 70 && points < 80) {
    emoji = "🥉";
    remarks = "Good"
  }
  if (points >= 40 && points < 70) {emoji = "👍";
    remarks = "Okay"
  }
  if (points < 40){ emoji = "🤦";
    remarks = "Oops!"
  }

  function handleReset() {
    dispatch({
      type: "reset",
    });
  }
  return (
    <div id="result">
      <h1 className="emoji">{emoji}</h1>
      <p className="remarks">
        {remarks}, {userName}. You have scored {points} out of {100}.
      </p>
      <button className="btn btn--reset" onClick={handleReset}>
        Start Again
      </button>
    </div>
  );
}

export default Result;
