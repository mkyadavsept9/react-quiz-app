function Loader({ message }) {
  return (
    <div className="loader--container">
      <div className="loader"></div>

      <p id="loading-message" className="text-gray-700 text-lg mt-4">
        {message ? message : "Loading..."}
      </p>
    </div>
  );
}

export default Loader;
