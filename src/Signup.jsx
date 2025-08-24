import React, { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== rePassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    console.log("Signing up with", { email, password });
  };

  return (
    <div style={styles.page}>
      {/* Blurred background image */}
      <div style={styles.backgroundImage} />

      {/* Signup form container */}
      <div style={styles.formWrapper}>
        <div style={styles.formContainer}>
          <h2 style={styles.title}>Signup</h2>
          <form style={styles.form} onSubmit={handleSignup}>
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
            <input
              style={styles.input}
              type="password"
              placeholder="Re-enter Password"
              value={rePassword}
              onChange={(e) => setRePassword(e.target.value)}
              required
            />
            {error && <p style={styles.error}>{error}</p>}
            <button style={styles.signUpButton} type="submit">
              Signup
            </button>
          </form>
          <p style={styles.loginText}>
            Already have an account?{" "}
            <Link to="/login" style={styles.loginLink}>
              Login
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
    alignItems: "center",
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
  },
  formWrapper: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "400px",
    padding: "40px",
  },
  formContainer: {
    backgroundColor: "rgba(17, 17, 17, 0.85)",
    padding: "30px",
    borderRadius: "10px",
    color: "#fff",
    boxShadow: "0 0 15px rgba(0,0,0,0.5)",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    margin: "8px 0",
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#222",
    color: "#fff",
  },
  error: {
    color: "red",
    fontSize: "14px",
    marginTop: "5px",
  },
  signUpButton: {
    padding: "10px",
    backgroundColor: "#ff4d00",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    marginTop: "15px",
    cursor: "pointer",
  },
  loginText: {
    fontSize: "14px",
    color: "#aaa",
    marginTop: "20px",
  },
  loginLink: {
    color: "#ff4d00",
    textDecoration: "none",
  },
};

export default Signup;
