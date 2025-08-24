const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let otpStore = {}; // { email: { otp: "123456", expires: Date.now() + 300000 } }
let users = {}; // { email: hashedPassword }

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your-email@gmail.com", // change to your email
    pass: "your-app-password", // use App Password from Google
  },
});

// Send OTP
app.post("/api/send-otp", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[email] = { otp, expires: Date.now() + 5 * 60 * 1000 };

  transporter.sendMail({
    from: "your-email@gmail.com",
    to: email,
    subject: "Password Reset OTP",
    text: `Your OTP is ${otp}. It will expire in 5 minutes.`,
  });

  res.json({ success: true });
});

// Verify OTP
app.post("/api/verify-otp", (req, res) => {
  const { email, otp } = req.body;
  const record = otpStore[email];
  if (!record) return res.json({ success: false, message: "No OTP found" });
  if (Date.now() > record.expires) return res.json({ success: false, message: "OTP expired" });
  if (record.otp !== otp) return res.json({ success: false, message: "Invalid OTP" });

  res.json({ success: true });
});

// Reset Password
app.post("/api/reset-password", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Missing fields" });

  const hashedPassword = await bcrypt.hash(password, 10);
  users[email] = hashedPassword;

  delete otpStore[email]; // remove OTP after reset
  res.json({ success: true });
});

// Login (simple check)
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const hashedPassword = users[email];
  if (!hashedPassword) return res.json({ success: false, message: "User not found" });

  const isMatch = await bcrypt.compare(password, hashedPassword);
  if (!isMatch) return res.json({ success: false, message: "Invalid password" });

  res.json({ success: true });
});

app.listen(5000, () => console.log("Server running on port 5000"));
