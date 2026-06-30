import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function MyCourses() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>My Courses</h1>

          <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
            <div style={{ border: "1px solid gray", padding: "20px" }}>
              <h3>React JS</h3>
              <p>Progress: 75%</p>
            </div>

            <div style={{ border: "1px solid gray", padding: "20px" }}>
              <h3>JavaScript ES6</h3>
              <p>Progress: 60%</p>
            </div>

            <div style={{ border: "1px solid gray", padding: "20px" }}>
              <h3>CSS Mastery</h3>
              <p>Progress: 80%</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MyCourses;