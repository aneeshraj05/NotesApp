import React from "react";
import { DeleteIcon, Edit2Icon } from "lucide-react";
import { useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";

const Notescard = ({ id, title, content,setNotes }) => {
  const navigate = useNavigate();

  const handleEdit = (e) => {
    e.preventDefault();
    navigate(`/notes/${id}`);
  };

  const handleDelete = async (e, id) => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to delete this note?")) return;    try {
      await axios.delete(`http://localhost:5001/api/notes/${id}`);
      setNotes((prevNotes) => prevNotes.filter((note) => note._id !== id));
      toast.success("Note deleted successfully");
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  return (
    <div className="card w-96 card-sm shadow-sm bg-primary/9 flex flex-col m-4 hover:scale-[1.02] transition-transform cursor-pointer">
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{content}</p>
        <div className="justify-end card-actions gap-1.5">
          <button className="btn-xs" onClick={handleEdit}>
            <Edit2Icon />
          </button>
          <button className="btn-xs" onClick={(e) => handleDelete(e, id)}>
            <DeleteIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notescard;
