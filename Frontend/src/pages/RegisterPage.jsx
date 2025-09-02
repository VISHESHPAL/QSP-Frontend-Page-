import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Register = () => {
  const navigate = useNavigate();
  const [SignupUser, setSignupUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    let { name, value } = e.target;
    setSignupUser({ ...SignupUser, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic frontend validation
    if (!SignupUser.username || !SignupUser.email || !SignupUser.password) {
      toast.error("Please fill all fields");
      return;
    }
    if (SignupUser.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:4000/users", // Ensure this matches backend route
        SignupUser,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      toast.success(res.data.message || "User Registered Successfully");
      navigate("/login"); // Redirect after success
    } catch (error) {
      console.error("Registration Error:", error);
      if (error.response) {
        toast.error(error.response.data.message || "Registration Failed");
      } else {
        toast.error("Server not responding");
      }
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 flex justify-center items-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md flex flex-col p-8 gap-5 rounded-2xl shadow-lg border border-gray-100"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Register
        </h1>

        <TextField
          name="username"
          onChange={handleChange}
          value={SignupUser.username}
          label="Username"
          variant="outlined"
          fullWidth
          required
        />

        <TextField
          name="email"
          onChange={handleChange}
          value={SignupUser.email}
          label="Email Address"
          type="email"
          variant="outlined"
          fullWidth
          required
        />

        <TextField
          name="password"
          onChange={handleChange}
          value={SignupUser.password}
          label="Password"
          type="password"
          helperText="At least 8 characters"
          variant="outlined"
          fullWidth
          required
        />

        <Button
          variant="contained"
          type="submit"
          className="!bg-amber-500 hover:!bg-amber-600 !text-white !py-2 !text-lg !rounded-lg"
        >
          Sign Up
        </Button>

        <p className="mt-5 text-center text-gray-700">
          Already a member?{" "}
          <Link
            component="button"
            onClick={() => navigate("/login")}
            className="text-amber-500 hover:underline"
          >
            Log in here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
