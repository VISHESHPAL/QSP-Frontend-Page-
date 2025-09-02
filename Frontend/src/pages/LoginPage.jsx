import React, { useContext, useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";



const LoginPage = () => {

  const {setLoggedInUser } = useContext(AuthContext)

  const navigate = useNavigate();
  const [loginUser, setLoginUser] = useState({ email: "", password: "" });
  const [allRegisteredUser, setAllRegisteredUser] = useState([]);

  const handleChange = (e) => {
    let { name, value } = e.target;
    setLoginUser({ ...loginUser, [name]: value });
  };

  const getAllUsers = async () => {
    try {
      const res = await axios.get("http://localhost:4000/users");
      setAllRegisteredUser(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch users!");
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!loginUser.email || !loginUser.password) {
      toast.error("Please fill all the fields");
      return;
    }

    try {
      const authUser = allRegisteredUser.find(
        (ele) =>
          ele.email === loginUser.email && ele.password === loginUser.password
      );

      if (authUser) {
        localStorage.setItem("token", Date.now());
        toast.success("User Logged In Successfully!");
        setLoggedInUser(authUser);
        navigate("/");
      } else {
        toast.error("Login Failed!");
        setLoginUser({ email: "", password: "" });
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while logging in!");
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-amber-200 via-amber-300 to-amber-400 flex justify-center items-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md flex flex-col p-8 gap-5 rounded-2xl shadow-lg border border-gray-100"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800">Login</h1>

        <TextField
          required
          name="email"
          onChange={handleChange}
          value={loginUser.email}
          label="Email Address"
          variant="outlined"
          fullWidth
        />
        <TextField
          required
          name="password"
          onChange={handleChange}
          value={loginUser.password}
          label="Password"
          type="password"
          variant="outlined"
          fullWidth
        />

        <div className="flex justify-between items-center text-sm text-gray-600">
          <p className="hover:text-amber-500 cursor-pointer">Forgot Password?</p>
        </div>

        <Button
          variant="contained"
          type="submit"
          className="!bg-amber-500 hover:!bg-amber-600 !text-white !py-2 !text-lg !rounded-lg"
        >
          Login
        </Button>

        <p className="mt-5 text-center text-gray-700">
          Not a member?{" "}
          <Link
            component="button"
            onClick={() => navigate("/register")}
            className="text-amber-500 hover:underline"
          >
            Sign up here
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
