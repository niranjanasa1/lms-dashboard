import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Certificates() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Certificates</h1>

          <div
            style={{
              border: "1px solid gray",
              padding: "20px",
              borderRadius: "10px",
              marginTop: "20px",
            }}
          >
            <h2>Frontend Development Certificate</h2>
            <p>Successfully Completed</p>
          </div>

          <div
            style={{
              border: "1px solid gray",
              padding: "20px",
              borderRadius: "10px",
              marginTop: "20px",
            }}
          >
            <h2>React Fundamentals Certificate</h2>
            <p>Successfully Completed</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Certificates;