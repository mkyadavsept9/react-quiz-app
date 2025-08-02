import { useContext } from "react";
import { QuizContext } from "../context/QuizProvider";

function Form() {
  const { categories, numQuestions, dispatch } =
    useContext(QuizContext);

  function handleChange(e) {
    dispatch({
      type: e.target.name,
      payload: e.target.value,
    });
  }

  return (
    <>
      <p id="p_form"> Fill the form to get started &#8628;</p>
      <form id="form">
        <label htmlFor="username" id="label_username">
          Enter your name<span className="imp">*</span>
        </label>
        <input
          type="text"
          id="username"
          name="inputName"
          placeholder="Tyler Durden"
          onChange={(e) => handleChange(e)}
        />

        <label htmlFor="numsQuestions" id="label_numQuestions">
          Number of Questions
        </label>
        <input
          type="number"
          id="numsQuestions"
          name="inputQuestionNum"
          placeholder={numQuestions}
          onChange={(e) => handleChange(e)}
        />

        <label htmlFor="category" id="label_category">
          Select Category
        </label>

        <select
          id="category"
          name="inputCategory"
          onChange={(e) => handleChange(e)}
        >
          <option value="">Any Category</option>
          {categories.map((category) => {
            return (
              <option value={category.id} key={category.id}>
                {category.name}
              </option>
            );
          })}
        </select>
      </form>
    </>
  );
}

export default Form;
