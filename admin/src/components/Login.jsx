import React, { useState } from "react";
import { backendUrl } from "../config";
import axios from "axios";
import { toast } from "react-toastify";

const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Attempting login with:", { email, password });
    console.log("Backend URL:", backendUrl);

    try {
      const response = await axios.post(backendUrl + "/api/user/admin", {
        email,
        password,
      });

      console.log("Login response:", response.data);

      if (response.data.success) {
        setToken(response.data.token);
        toast.success("Login successful!");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      console.error("Error details:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });
      toast.error(
        "Network error: " + (error.response?.data?.message || error.message)
      );
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-sm rounded-md w-[90%] max-w-md p-6"
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Admin Panel
        </h2>

        <label className="block text-sm text-gray-600 mb-1">
          Email Address
        </label>
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-3 outline-none focus:ring-2 focus:ring-gray-200"
          required
        />

        <label className="block text-sm text-gray-600 mb-1">Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-gray-200"
          required
        />

        <button
          type="submit"
          className="w-full bg-black text-white rounded-md py-2"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
