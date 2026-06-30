import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function LiveClasses() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Live Classes</h1>

          <table
            border="1"
            cellPadding="10"
            style={{
              marginTop: "20px",
              borderCollapse: "collapse",
              width: "80%",
            }}
          >
            <thead>
              <tr>
                <th>Course</th>
                <th>Date</th>
                <th>Time</th>
                <th>Instructor</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Frontend Development</td>
                <td>10 July 2026</td>
                <td>6:00 PM</td>
                <td>John Doe</td>
              </tr>

              <tr>
                <td>React Workshop</td>
                <td>12 July 2026</td>
                <td>5:00 PM</td>
                <td>Sarah Wilson</td>
              </tr>

              <tr>
                <td>JavaScript Essentials</td>
                <td>15 July 2026</td>
                <td>7:00 PM</td>
                <td>David Lee</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default LiveClasses;