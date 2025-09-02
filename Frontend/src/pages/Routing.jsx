import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import LoginPage from "./LoginPage";
import Register from "./RegisterPage";
import Home from "./Home";
import UserDashBoard from "./UserDashBoard";

export const myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <Register />,
        
      },
      {
        path : "/userdashboard/:id",
        element : <UserDashBoard/>
      }
    ],
  },
]);
