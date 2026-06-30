import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Quiz() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Quiz</h1>

          <h3>
            Which hook is used for state management in React?
          </h3>

          <div style={{ marginTop: "20px" }}>
            <input type="radio" name="quiz" />
            useState

            <br />
            <br />

            <input type="radio" name="quiz" />
            useEffect

            <br />
            <br />

            <input type="radio" name="quiz" />
            useRef

            <br />
            <br />

            <input type="radio" name="quiz" />
            useMemo

            <br />
            <br />

            <button>Submit Quiz</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Quiz;