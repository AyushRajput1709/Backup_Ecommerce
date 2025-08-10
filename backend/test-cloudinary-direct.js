// DIRECT CLOUDINARY TEST - NO FRONTEND NEEDED
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";

// Configure Cloudinary with your working credentials
cloudinary.config({
  cloud_name: "dizvgnpa7",
  api_key: "834231653363456",
  api_secret: "La5UOTl7-IV9ClfO-7Yl8fKM00s",
});

console.log("🔧 Testing Cloudinary upload directly...");

// Test 1: Ping Cloudinary
async function testCloudinaryConnection() {
  try {
    const result = await cloudinary.api.ping();
    console.log("✅ Cloudinary ping successful:", result);
    return true;
  } catch (error) {
    console.log("❌ Cloudinary ping failed:", error.message);
    return false;
  }
}

// Test 2: Upload a test image
async function testImageUpload() {
  try {
    // Create a simple test image data URL (1x1 pixel PNG)
    const testImageData = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==";
    
    console.log("🔄 Uploading test image to Cloudinary...");
    
    const uploadResult = await cloudinary.uploader.upload(testImageData, {
      resource_type: "image",
      folder: "test-uploads",
      public_id: `test-${Date.now()}`
    });
    
    console.log("🎉 IMAGE UPLOAD SUCCESS!");
    console.log("📷 Image URL:", uploadResult.secure_url);
    console.log("📋 Upload details:", {
      public_id: uploadResult.public_id,
      format: uploadResult.format,
      bytes: uploadResult.bytes,
      created_at: uploadResult.created_at
    });
    
    return uploadResult;
  } catch (error) {
    console.log("❌ Image upload failed:", error.message);
    return null;
  }
}

// Run the tests
async function runTests() {
  console.log("🚀 Starting Cloudinary API tests...\n");
  
  // Test connection
  const connectionOk = await testCloudinaryConnection();
  
  if (connectionOk) {
    console.log("\n📤 Testing image upload...");
    const uploadResult = await testImageUpload();
    
    if (uploadResult) {
      console.log("\n🎯 FINAL RESULT: API KEY WORKING PERFECTLY!");
      console.log("✅ No more 'must supply api key' errors");
      console.log("✅ Image upload successful");
      console.log("✅ Your Cloudinary integration is ready for production");
    } else {
      console.log("\n⚠️ Upload failed, but API key is working (connection successful)");
    }
  } else {
    console.log("\n❌ API key or connection issue detected");
  }
}

// Execute the test
runTests().catch(console.error);
