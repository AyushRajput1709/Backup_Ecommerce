import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
// import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";

// App Config
const app = express();
const port = process.env.PORT || 4000;

connectDB()
connectCloudinary()

// middlewares
app.use(express.json());
app.use(cors());

// api endpoints
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);

app.get("/", (req, res) => {
  res.send("API Working");
});

// Start server first
app.listen(port, () => {
  console.log("Server started on PORT : " + port);
});

// Initialize connections after server starts
// const initializeApp = async () => {
//   try {
//     // Connect to MongoDB
//     await connectDB();
//     console.log("✅ MongoDB connected successfully");
//   } catch (error) {
//     console.log("❌ MongoDB connection failed:", error.message);
//     console.log("⚠️  Server will continue without database");
//   }

//   try {
//     // Connect to Cloudinary
//     connectCloudinary();
//     console.log("✅ Cloudinary configured");
//   } catch (error) {
//     console.log("❌ Cloudinary configuration failed:", error.message);
//   }
// };

// initializeApp();
