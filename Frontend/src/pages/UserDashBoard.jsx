import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useParams } from "react-router-dom";
import axios from "axios";

const UserDashBoard = () => {
  const [user, setUser] = useState({});
  let { id } = useParams();
  console.log(id);

  async function getAuthUser() {
    let data = await axios(`http://localhost:4000/users/${id}`);
    console.log(data);
    setUser(data);
  }

  useEffect(() => {
    getAuthUser();
  }, [id]);

  const { loggedInUser } = useContext(AuthContext);
  console.log(loggedInUser);

  return (
    <div>
      <section className="flex">
        <aside className="w-[20%] bg-white shadow-xl h-[calc(100vh-80px)]">
          <div className="text-2xl font-semibold"> 
             Create Blog
          </div>
        </aside> 
        <article className="p-5">
          <h1 className="p-5 text-center font-extrabold text-5xl ">
            User DashBoard
          </h1>
        </article>
      </section>
    </div>
  );
};

export default UserDashBoard;
