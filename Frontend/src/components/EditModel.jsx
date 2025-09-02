import * as React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
  maxWidth: 400,
};

export default function EditModel(props) {
  // console.log(props.editBlog)
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [editBlog, setEditBlog] = useState({
    title: "",
    category: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditBlog({ ...editBlog, [name]: value });
  };

  useEffect(() => {
    setEditBlog(props.editBlog);
  }, [props.getAllBlogs]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    console.log("Form Updated");
    handleClose();
    console.log(editBlog); 

    const res = await axios.put(
      `http://localhost:4000/blogs/${editBlog.id} `,
      editBlog
    );
    if (res.status === 200) {
      toast.success("Blog Updated ! ");
      props.getAllBlogs();
    } else {
      toast.error("Blog Update Failed ! ");
    }
  };

  return (
    <div>
      <button
        onClick={handleOpen}
      >
        Edit
      </button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="edit-blog-modal"
        aria-describedby="edit-blog-modal-description"
      >
        <Box sx={style}>
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col gap-5">
            <h2 className="text-2xl font-bold text-gray-800 text-center">
              Edit Blog
            </h2>

            <TextField
              required
              name="category"
              onChange={handleChange}
              value={editBlog.category}
              label="Category"
              variant="outlined"
              fullWidth
            />
            <TextField
              required
              name="title"
              onChange={handleChange}
              value={editBlog.title}
              label="Title"
              variant="outlined"
              fullWidth
            />
            <TextField
              required
              name="description"
              onChange={handleChange}
              value={editBlog.description}
              label="Description"
              variant="outlined"
              multiline
              rows={3}
              fullWidth
            />

            <button
              variant="contained"
              onClick={handleUpdate}
              className="bg-amber-500 hover:bg-amber-600 text-white py-2 text-lg rounded-lg"
              fullWidth
            >
              Update
            </button>
          </div>
        </Box>
      </Modal>
    </div>
  );
}
