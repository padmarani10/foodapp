import React, { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleForgot = (e) => {
    e.preventDefault();
    console.log("Password reset link sent to", email);
  };

  return (
    <div style={styles.page}>
      {/* Blurred background */}
      <div style={styles.backgroundImage} />

      {/* Form container */}
      <div style={styles.formWrapper}>
        <div style={styles.formContainer}>
          <h2 style={styles.title}>Forgot Password</h2>
          <form style={styles.form} onSubmit={handleForgot}>
            <input
              style={styles.input}
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button style={styles.button} type="submit">
              Send Reset Link
            </button>
          </form>
          <p style={styles.backText}>
            <Link to="/login" style={styles.backLink}>
              Back to Login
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
    color: "skyblue",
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
  button: {
    padding: "10px",
    backgroundColor: "skyblue",
    color: "#000",
    border: "none",
    borderRadius: "5px",
    marginTop: "15px",
    cursor: "pointer",
  },
  backText: {
    fontSize: "14px",
    color: "#aaa",
    marginTop: "20px",
  },
  backLink: {
    color: "skyblue",
    textDecoration: "none",
  },
};

export default ForgotPassword;
