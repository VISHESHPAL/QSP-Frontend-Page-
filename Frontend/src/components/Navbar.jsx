import React, { useState, useContext } from "react";
import { FaBehance } from "react-icons/fa6";
import { FaDribbble, FaHome } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { setLoggedInUser, loggedInUser } = useContext(AuthContext);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logoutUser = () => {
    localStorage.removeItem("token");
    setLoggedInUser(null);
    navigate("/login");
    toast.success("User Logout");
  };

  return (
    <nav className="shadow-lg h-20 w-full px-4 sm:px-8 flex items-center justify-between sticky top-0 bg-white z-50">
      {/* Logo */}
      <figure className="text-2xl sm:text-3xl font-extrabold">
        <span className="text-orange-400">Q</span>-Blogs
      </figure>

      {/* Nav Links */}
      <ul className="flex items-center gap-4 sm:gap-6 font-semibold text-lg relative">
        <li className="cursor-pointer text-gray-600 hover:text-orange-400 transition-colors duration-300">
          <FaBehance className="text-xl sm:text-2xl" />
        </li>
        <li className="cursor-pointer text-gray-600 hover:text-orange-400 transition-colors duration-300">
          <FaDribbble className="text-xl sm:text-2xl" />
        </li>
        <li className="cursor-pointer text-gray-600 hover:text-orange-400 transition-colors duration-300">
          <Link to={"/"}>
            <FaHome className="text-xl sm:text-2xl" />
          </Link>
        </li>

        {token ? (
          <li
            className="relative"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button className="border border-blue-500 px-4 py-1 sm:px-6 sm:py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition-colors duration-300 text-sm sm:text-base">
              Profile
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-0 w-40 bg-white shadow-md rounded-md overflow-hidden border border-gray-200">
                <Link to={`/userdashboard/${loggedInUser?.id}`}>
                  <button className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">
                    Dashboard
                  </button>
                </Link>
                <button
                  onClick={logoutUser}
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </li>
        ) : (
          <>
            <li>
              <Link
                to="/login"
                className="px-5 py-2 rounded-full border border-amber-500 text-amber-500 font-semibold hover:bg-amber-500 hover:text-white transition-all duration-300 shadow-sm"
              >
                Login
              </Link>
            </li>

            <li>
              <Link
                to="/register"
                className="px-5 py-2 rounded-full bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-all duration-300 shadow-sm"
              >
                Signup
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
