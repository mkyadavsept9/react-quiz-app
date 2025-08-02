import Header from "./ui/Header";
import Home from "./ui/Home";
import Quiz from "./ui/Quiz";
import Result from "./ui/Result";
import { QuizContext } from "./context/QuizProvider";
import { useContext } from "react";
import Loader from "./utils/Loader";

function App() {
  const { status} = useContext(QuizContext);
  if (status === "loading") {
    return <Loader message="Loading....." />;
  }
  return (
    <>
      <Header />

      {status === "ready" && <Home />}
      {status === "active" && <Quiz />}
      {status === "finished" && <Result />}
    </>
  );
}

export default App;
