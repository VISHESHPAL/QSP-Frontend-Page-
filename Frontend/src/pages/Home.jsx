import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import BlogCard from "../components/BlogCard";

const Home = () => {
  const [allBlogs, setAllBlogs] = useState([]);

  async function getAllBlogs() {
    let res = await axios.get("http://localhost:4000/blogs");
    // console.log(res);
    setAllBlogs(res.data);
  }

  useEffect(() => {
    getAllBlogs();
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300">
      <Navbar />
      <section className="max-w-7xl mx-auto p-6">
        {allBlogs.length === 0 ? (
          <h1 className="text-center text-2xl font-semibold text-gray-700 mt-20">
            No Blogs Available...
          </h1>
        ) : (
          <article className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-3 gap-8">
            {allBlogs.map((blog, index) => {
              // let { id, title, description, category } = blog;

              return (
                   <BlogCard key={index} blog={blog} getAllBlogs={getAllBlogs}/>
              );
            })}
          </article>
        )}
      </section>
    </div>
  );
};

export default Home;
