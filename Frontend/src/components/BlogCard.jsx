import React from "react";
import EditModel from "./EditModel";
import axios from "axios";
import toast from "react-hot-toast";

const BlogCard = (props) => {
  let { id, title, description, category } = props.blog;

  const deleteblog = async(blogId) =>{
    
    const res = await axios.delete(`http://localhost:4000/blogs/${blogId}`);
    console.log(res)
    if(res.status === 200){
      toast.success("Blog Deleted !")
      props.getAllBlogs();
    }
    else{
      toast.error("Delete Failed !")
    }

  }

  return (
    <div
      key={id}
      className="bg-white p-6 sm:p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 flex flex-col justify-between"
    >
      <span className="inline-block text-center px-3 py-1 text-sm font-medium text-white bg-amber-500 rounded-full mb-4">
        {category}
      </span>

      <h1 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">
        {title}
      </h1>

      <p className="text-sm sm:text-base text-gray-600 leading-relaxed flex-grow">
        {description}
      </p>

      <div className="flex justify-center sm:justify-around items-center mt-6 gap-4">
        <div className="px-4 py-2 sm:px-5 sm:py-2 text-sm sm:text-base font-medium text-white bg-amber-500 rounded-full hover:bg-amber-600 transition-colors duration-300">
          <EditModel editBlog={props.blog}
            getAllBlogs={props.getAllBlogs}
          />
        </div>
        <button onClick={() => deleteblog(id)}  className="px-4 py-2 sm:px-5 sm:py-2 text-sm sm:text-base font-medium text-white bg-amber-500 rounded-full hover:bg-amber-600 transition-colors duration-300">
          Delete
        </button>
      </div>
    </div>
  );
};

export default BlogCard;
