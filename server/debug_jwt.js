const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

// Load env vars
dotenv.config();

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiZW1haWwiOiJzaHViaGFhbmcua2F0YXJ1a2EyMDI0QG5zdC5yaXNoaWhvb2QuZWR1LmluIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzY0NzU2MzIwLCJleHAiOjE3NjQ3NTcyMjB9.fMvoCW49F89ec41eglwHYDVjkF43DyZbJ0IlRFkqwr0";

console.log("JWT_SECRET exists:", !!process.env.JWT_SECRET);
if (process.env.JWT_SECRET) {
  console.log("JWT_SECRET length:", process.env.JWT_SECRET.length);
}

try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log("Verification SUCCESS!");
  console.log("Decoded:", decoded);
} catch (error) {
  console.error("Verification FAILED:");
  console.error(error.message);
  if (error.message === "invalid signature") {
    console.log("The token was likely signed with a different secret.");
  }
}
