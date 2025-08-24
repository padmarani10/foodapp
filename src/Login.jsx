import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    setError("");
    console.log("Logging in with", { email, password });
  };

  return (
    <div style={styles.page}>
      {/* Blurred background image */}
      <div style={styles.backgroundImage} />

      {/* Login form container */}
      <div style={styles.loginSection}>
        <div style={styles.formContainer}>
          <h2 style={styles.title}>Login</h2>
          <form style={styles.form} onSubmit={handleLogin}>
            <input
              style={styles.input}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              style={styles.input}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p style={styles.error}>{error}</p>}
            <button style={styles.signInButton} type="submit">
              Sign in
            </button>
          </form>

          <Link to="/forgot-password" style={styles.forgotLink}>
            Forgot Password?
          </Link>

          <div style={styles.orContainer}>
            <hr style={styles.line} />
            <span style={styles.orText}>or continue with</span>
            <hr style={styles.line} />
          </div>

          <div style={styles.socialContainer}>
            <button style={styles.socialButton}>G</button>
            <button style={styles.socialButton}>f</button>
          </div>

          <p style={styles.signupText}>
            Don’t have an account?{" "}
            <Link to="/signup" style={styles.signupLink}>
              Register for free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    position: "relative",
    height: "100vh",
    backgroundColor: "#000",
    overflow: "hidden",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: "url('/food-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(8px)",
    transform: "scale(1.1)",
    zIndex: 0,
    // Optional dark overlay effect
    // You can add a backgroundColor with rgba if you want it darker
  },
  loginSection: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "400px",
    padding: "40px",
  },
  formContainer: {
    backgroundColor: "rgba(17, 17, 17, 0.85)", // slightly transparent dark background
    padding: "30px",
    borderRadius: "10px",
    color: "#fff",
    boxShadow: "0 0 15px rgba(0,0,0,0.5)"
  },
  title: {
    marginBottom: "20px",
    textAlign: "center"
  },
  form: {
    display: "flex",
    flexDirection: "column"
  },
  input: {
    margin: "8px 0",
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#222",
    color: "#fff"
  },
  error: {
    color: "red",
    fontSize: "14px"
  },
  signInButton: {
    padding: "10px",
    backgroundColor: "#ff4d00",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    marginTop: "10px",
    cursor: "pointer"
  },
  forgotLink: {
    color: "#ff4d00",
    fontSize: "14px",
    textDecoration: "none",
    display: "block",
    marginTop: "10px",
    textAlign: "center"
  },
  orContainer: {
    display: "flex",
    alignItems: "center",
    margin: "20px 0"
  },
  line: {
    flex: 1,
    border: "none",
    height: "1px",
    backgroundColor: "#444"
  },
  orText: {
    margin: "0 10px",
    fontSize: "12px",
    color: "#aaa"
  },
  socialContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px"
  },
  socialButton: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    backgroundColor: "#222",
    border: "none",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer"
  },
  signupText: {
    fontSize: "14px",
    color: "#aaa",
    textAlign: "center"
  },
  signupLink: {
    color: "#ff4d00",
    textDecoration: "none"
  }
};

export default Login;
