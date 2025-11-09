import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import { useState } from "react";
import RateLimitedUI from "../components/RateLimit";
import axios from "axios";
import { toast } from "react-hot-toast";
import Notescard from "../components/Notescard";
import NotesNotFound from "../components/NotesNotFound";
const Homepage = () => {
  const [rateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        if(notes.length==0){
          setLoading(false)
        }
        const res = await axios.get("http://localhost:5001/api/notes");
        console.log("Fetched notes:", res.data);
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error) {
        if (error.response?.status == 429) {
          setIsRateLimited(true);
        } else {
          toast.error("failed to load notes");
        }

        console.log("Error fetching notes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div className="">
      <Navbar />
      {rateLimited && <RateLimitedUI />}
      <div className="hero m-w-7xl mx-auto px-4 py-8 mt-6 ">
        {loading && (
          <div className="text-center text-primary py-10 ">
            Loading Notes...
          </div>
        )}
        {notes.length==0 && <NotesNotFound/>}
        {notes.length > 0 && !rateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
            {notes.map((note) => {
             return(
          

              <Notescard title={note.title} content={note.content} time={note.createdAt}  id={note._id}   setNotes={setNotes}
 />
             )
                            

            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Homepage;
