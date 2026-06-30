import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Dashboard Overview</h1>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            <div
              style={{
                background: "#4CAF50",
                color: "white",
                padding: "20px",
                borderRadius: "10px",
                width: "200px",
              }}
            >
              <h3>Total Courses</h3>
              <h2>12</h2>
            </div>

            <div
              style={{
                background: "#2196F3",
                color: "white",
                padding: "20px",
                borderRadius: "10px",
                width: "200px",
              }}
            >
              <h3>Completed Courses</h3>
              <h2>5</h2>
            </div>

            <div
              style={{
                background: "#FF9800",
                color: "white",
                padding: "20px",
                borderRadius: "10px",
                width: "200px",
              }}
            >
              <h3>Certificates</h3>
              <h2>3</h2>
            </div>
          </div>

          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
            }}
          >
            <h2>Upcoming Classes</h2>

            <ul>
              <li>React Basics - 10:00 AM</li>
              <li>JavaScript ES6 - 2:00 PM</li>
              <li>Frontend Interview Prep - 5:00 PM</li>
            </ul>
          </div>

          <div
            style={{
              marginTop: "30px",
              border: "1px solid gray",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>Learning Progress</h2>

            <p>Frontend Development - 80%</p>
            <progress value="80" max="100"></progress>

            <br />
            <br />

            <p>React Fundamentals - 65%</p>
            <progress value="65" max="100"></progress>

            <br />
            <br />

            <p>JavaScript Essentials - 90%</p>
            <progress value="90" max="100"></progress>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;