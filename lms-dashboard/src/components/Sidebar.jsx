import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        background: "#222",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h2>LMS</h2>

      <p><Link to="/dashboard">Dashboard</Link></p>
      <p><Link to="/my-courses">My Courses</Link></p>
      <p><Link to="/course-details">Course Details</Link></p>
      <p><Link to="/video-learning">Video Learning</Link></p>
      <p><Link to="/live-classes">Live Classes</Link></p>
      <p><Link to="/assignments">Assignments</Link></p>
      <p><Link to="/quiz">Quiz</Link></p>
      <p><Link to="/certificates">Certificates</Link></p>
      <p><Link to="/profile">Profile</Link></p>
      <p><Link to="/settings">Settings</Link></p>
    </div>
  );
}

export default Sidebar;