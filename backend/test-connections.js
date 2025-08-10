import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import "dotenv/config";

// Test MongoDB connection
async function testMongoDB() {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
    console.log("✅ MongoDB connection successful!");
    mongoose.connection.close();
  } catch (error) {
    console.log("❌ MongoDB connection failed:", error.message);
  }
}

// Test Cloudinary connection
async function testCloudinary() {
  try {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_SECRET_KEY,
    });

    // Test API call
    const result = await cloudinary.api.ping();
    console.log("✅ Cloudinary connection successful!", result);
  } catch (error) {
    console.log("❌ Cloudinary connection failed:", error.message);
  }
}

console.log("Testing connections...\n");
testMongoDB();
testCloudinary();
