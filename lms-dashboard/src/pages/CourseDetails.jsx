import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function CourseDetails() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Course Details</h1>

          <div style={{ border: "1px solid gray", padding: "20px" }}>
            <h2>React JS Complete Course</h2>
            <p>Instructor: John Doe</p>
            <p>Duration: 20 Hours</p>
            <p>Students Enrolled: 1200</p>
            <button>Enroll Now</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CourseDetails;