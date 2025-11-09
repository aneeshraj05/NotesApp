import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import axios from "axios";

const NoteDetail = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch note details
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/api/notes/${id}`);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch (err) {
        toast.error("Failed to load note details");
        console.error("Error fetching note:", err);
      }
    };

    fetchNote();
  }, [id]);

  // Update note
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("All fields must be filled!");
      return;
    }

    try {
      setLoading(true);
      await axios.put(`http://localhost:5001/api/notes/${id}`, { title, content });
      toast.success("Note updated successfully!");
      navigate("/home");
    } catch (err) {
      console.error("Error updating note:", err);
      toast.error("Failed to update note");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card w-full max-w-md bg-base-100 shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-6 text-primary">
          Update Your Note
        </h2>

        <form onSubmit={handleUpdate} className="space-y-5">
          <div>
            <label className="label">
              <span className="label-text font-medium">Title</span>
            </label>
            <input
              type="text"
              className="input input-bordered w-full"
              placeholder="Enter note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text font-medium">Content</span>
            </label>
            <textarea
              className="textarea textarea-bordered w-full min-h-32"
              placeholder="Type your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full mt-2"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Note"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default NoteDetail;
