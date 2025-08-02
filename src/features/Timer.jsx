import { useContext, useEffect } from "react";
import { QuizContext } from "../context/QuizProvider";

function Timer() {
  const { seconds, dispatch } = useContext(QuizContext);

  useEffect(() => {
    const id = setInterval(() => {
      dispatch({
        type: "tick",
      });
    }, 1000);
    return () => clearInterval(id);
  }, [dispatch]);

  const min = `${Math.floor(seconds / 60)}`.padStart(2, "0");
  const sec = `${seconds % 60}`.padStart(2, "0");

  return (
    <div id="timer">
      {min}:{sec}
    </div>
  );
}

export default Timer;
