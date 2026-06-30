import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function VideoLearning() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Video Learning</h1>

          <div
            style={{
              border: "1px solid gray",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>Web Development Bootcamp</h2>

            <p>
              Introduction to responsive design, component-based
              development, and frontend best practices.
            </p>

            <div
              style={{
                width: "600px",
                height: "350px",
                background: "#222",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "40px",
                color: "white",
                marginTop: "20px",
                borderRadius: "10px",
              }}
            >
              ▶️ Video Lesson
            </div>

            <p style={{ marginTop: "20px" }}>
              Module 1: Introduction to Modern Web Development
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default VideoLearning;