import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Settings() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <h1>Settings</h1>

          <label>
            <input type="checkbox" />
            Enable Notifications
          </label>

          <br />
          <br />

          <label>
            <input type="checkbox" />
            Dark Mode
          </label>

          <br />
          <br />

          <button>Save Settings</button>
        </div>
      </div>
    </>
  );
}

export default Settings;