import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Assignments() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Assignments</h1>

          <div style={{ marginTop: "20px" }}>
            <h3>Assignment 1</h3>
            <p>Build a Responsive Landing Page</p>
            <p>Due Date: 15 July 2026</p>

            <hr />

            <h3>Assignment 2</h3>
            <p>Create a React Counter Application</p>
            <p>Due Date: 20 July 2026</p>

            <hr />

            <h3>Assignment 3</h3>
            <p>Design a Student Dashboard UI</p>
            <p>Due Date: 25 July 2026</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Assignments;