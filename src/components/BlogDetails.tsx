import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import React from "react";
import type { Blog } from "../../types";
import type { RootState } from "../redux/store";
import { useSelector } from "react-redux";

function BlogDetails({
  blog,
  open,
  setOpen,
}: {
  blog: Blog;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { currentUser } = useSelector((state: RootState) => state.userReducer);
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const handleClose = () => setOpen(false);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Typography
          id="modal-modal-title"
          variant="h6"
          component="h2"
          className="text-blue-400! font-medium capitalize"
        >
          {blog.title}
        </Typography>
        <Typography
          id="modal-modal-description"
          sx={{ mt: 2 }}
          className="text-gray-600! text-lg"
        >
          By {currentUser?.name} • {new Date(blog.createdAt).toLocaleString()}
        </Typography>
        <Typography
          id="modal-modal-description"
          sx={{ mt: 2 }}
          className="text-2xl! text-gray-800!"
        >
          {blog.content}
        </Typography>
      </Box>
    </Modal>
  );
}

export default BlogDetails;
