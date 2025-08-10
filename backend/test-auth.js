import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Test token creation and verification
console.log("Testing JWT token creation and verification...");
console.log("Admin Email:", process.env.ADMIN_EMAIL);
console.log("Admin Password:", process.env.ADMIN_PASSWORD);
console.log("JWT Secret:", process.env.JWT_SECRET ? "Present" : "Missing");

// Create token like in adminLogin
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
const token = jwt.sign({ email, password }, process.env.JWT_SECRET);
console.log("\nGenerated Token:", token);

// Verify token like in adminAuth
try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log("\nDecoded Token:", decoded);

  if (
    decoded.email === process.env.ADMIN_EMAIL &&
    decoded.password === process.env.ADMIN_PASSWORD
  ) {
    console.log("✅ Token verification successful!");
  } else {
    console.log("❌ Token verification failed - credentials mismatch");
    console.log("Expected:", {
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    });
    console.log("Got:", { email: decoded.email, password: decoded.password });
  }
} catch (error) {
  console.log("❌ Token verification error:", error.message);
}
