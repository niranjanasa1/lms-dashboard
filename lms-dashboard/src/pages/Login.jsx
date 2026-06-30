import { Link } from "react-router-dom";

function Login() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Login Page</h1>

      <input type="email" placeholder="Email" />
      <br />
      <br />

      <input type="password" placeholder="Password" />
      <br />
      <br />

      <a href="/dashboard">
        <button>Login</button>
      </a>

      <br />
      <br />

      <Link to="/register">Create Account</Link>

      <br />
      <br />

      <Link to="/forgot-password">Forgot Password?</Link>
    </div>
  );
}

export default Login;