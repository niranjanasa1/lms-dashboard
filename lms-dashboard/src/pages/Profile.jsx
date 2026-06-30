import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Profile() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Student Profile</h1>

          <p><strong>Name:</strong> Niranjana S A</p>
          <p><strong>Email:</strong> niranjana@example.com</p>
          <p><strong>Program:</strong> Frontend Development</p>
          <p><strong>Completed Courses:</strong> 5</p>
          <p><strong>Certificates Earned:</strong> 2</p>
        </div>
      </div>
    </>
  );
}

export default Profile;