import { useContext } from "react";
import Form from "../features/Form";
import { QuizContext } from "../context/QuizProvider";
import Loader from "../utils/Loader";

function Home() {
  const { userName, getQuizData } = useContext(QuizContext);
  return (
    <div className="home--container">
      <p>Welcome to the react quiz.</p>
      <Form />
      <button
        className="btn btn--start"
        disabled={!userName || userName.length < 3}
        onClick={getQuizData}
      >
        Get Started
      </button>
    </div>
  );
}

export default Home;
