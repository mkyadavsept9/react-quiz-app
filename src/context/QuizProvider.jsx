/* eslint-disable no-unused-vars */
import { initial } from "lodash";
import { createContext, useEffect, useReducer } from "react";

const BASE_CATEGORY_URL = "https://opentdb.com/api_category.php";
const BASE_DATA_URL = "https://opentdb.com/api.php?&type=multiple";

const initialStates = {
  status: "",
  userName: null,
  categories: [],
  category: null,
  numQuestions: 10,
  questions: [],
  currentQuestion: [],
  index: 0,
  hasAnswered: false,
  points: 0,
  selectedOption: null,
  seconds: 0,
  count: 0,
};

const QuizContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "inputName":
      return { ...state, userName: action.payload };
    case "categoriesFetching":
      return { ...state, status: "loading" };
    case "categoriesFetched":
      return {
        ...state,
        status: "ready",
        categories: action.payload,
      };
    case "inputCategory":
      return { ...state, category: action.payload };
    case "inputQuestionNum":
      return { ...state, numQuestions: action.payload };
    case "dataFetching":
      return { ...state, status: "loading" };
    case "dataFetched":
      return {
        ...state,
        isLoading: false,
        status: "active",
        questions: action.payload,
        seconds: action.payload.length * 20,
        currentQuestion: action.payload[state.index],
      };
    case "tick":
      return {
        ...state,
        seconds: state.seconds - 1,
        status: state.seconds === 0 ? "finished" : state.status,
      };
    case "answered":
      return {
        ...state,
        hasAnswered: true,
        selectedOption: action.payload,
        points: Number(
          `${
            action.payload === state.currentQuestion.correct_answer
              ? state.points + 100 / state.numQuestions
              : state.points
          }`
        ),
      };
    case "nextQuestion":
      return {
        ...state,
        index: state.index + 1,
        currentQuestion: state.questions.at(state.index + 1),
        hasAnswered: false,
        selectedOption: null,
      };
    case "getResult":
      return {
        ...state,
        status: "finished",
      };
    case "reset":
      return { ...initialStates, count: state.count + 1 };

    default:
      throw new Error("Unknown action type");
  }
}

function QuizProvider({ children }) {
  const [
    {
      userName,
      status,
      isLoading,
      categories,
      category,
      numQuestions,
      questions,
      currentQuestion,
      index,
      hasAnswered,
      points,
      selectedOption,
      seconds,
      count,
    },
    dispatch,
  ] = useReducer(reducer, initialStates);

  useEffect(
    function () {
      async function getCategories() {
        dispatch({ type: "categoriesFetching" });
        const res = await fetch(BASE_CATEGORY_URL);
        const data = await res.json();
        dispatch({
          type: "categoriesFetched",
          payload: data.trivia_categories,
        });
      }
      getCategories();
    },
    [count]
  );

  async function getQuizData() {
    dispatch({ type: "dataFetching" });
    const res = await fetch(
      `${BASE_DATA_URL}&amount=${numQuestions}${
        category ? `&category=${category}` : ""
      }`
    );
    const data = await res.json();
    console.log(data.results);
    dispatch({ type: "dataFetched", payload: data.results });
  }

  return (
    <QuizContext.Provider
      value={{
        userName,
        status,
        isLoading,
        categories,
        category,
        numQuestions,
        questions,
        currentQuestion,
        index,
        hasAnswered,
        points,
        seconds,
        dispatch,
        getQuizData,
        selectedOption,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export { QuizProvider, QuizContext };
