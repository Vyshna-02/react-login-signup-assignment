import { useState } from "react";

/**
 * Login Component
 * - Fields: Email, Password
 * - Validations:
 *    - Email must not be empty and must be valid
 *    - Password must not be empty and minimum 6 characters
 */

function Login() {
  // State for input fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // State for errors
  const [errors, setErrors] = useState({});

  // Email format checker
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validation function
  const validateLogin = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    // If no errors, return true
    return Object.keys(newErrors).length === 0;
  };

  // Form submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateLogin()) {
      alert("Login successful (demo)");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="card">
      <h2 className="h">Login</h2>
      <p className="sub">Please enter your login details</p>

      <form onSubmit={handleSubmit}>
        {/* Email Field */}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        {/* Password Field */}
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <p className="error">{errors.password}</p>}
        </div>

        {/* Buttons */}
        <div className="actions">
          <button type="submit" className="btn btn-primary">
            Login
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setEmail("");
              setPassword("");
              setErrors({});
            }}
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;

