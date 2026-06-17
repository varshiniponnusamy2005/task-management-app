import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Login() {
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const navigate = useNavigate();
const handleLogin = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (
    user &&
    email === user.email &&
    password === user.password
  ) {
    alert("Login Successful!");
    navigate("/dashboard");
  } else {
    alert("Invalid Email or Password");
  }
};
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Login</h2>

            <div className="mb-3">
              <label>Email</label>
              <input
  type="email"
  className="form-control"
  placeholder="Enter Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
  type="password"
  className="form-control"
  placeholder="Enter Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
            </div>

            <button
  className="btn btn-primary w-100"
  onClick={handleLogin}
>
  Login
</button>

            <p className="text-center mt-3">
              Don't have an account?{" "}
              <Link to="/register">Register</Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;