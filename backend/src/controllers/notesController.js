import Notes from "../models/Notes.js";
export async function getAllnotes(req, res) {
  try {
    const notes = await Notes.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (err) {
    console.log("error in get notes", err);
    res.status(500).json({ message: err.message });
  }
}
export async function createNotes(req, res) {
  try {
    const { title, content } = req.body;
    const newNote = new Notes({ title, content });
    const savedNote = await newNote.save();
    res.status(201).json(savedNote);
  } catch (err) {
    res.status(500).json({ message: err.message });
    console.log("err");
  }
}

export async function updateNotes(req, res) {
  try {
    const { title, content } = req.body;
    const noteId = req.params.id;
    await Notes.findByIdAndUpdate(noteId, { title, content },{new:true});
    res.status(200).json({ message: "note updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function deleteNotes(req, res) {
  try {
    const noteId = req.params.id;
    const deletedNotes = await Notes.findByIdAndDelete(noteId);
    if (!deletedNotes) {
      return res.status(404).json({ message: "note not found" });
    }
    res.status(200).json(deletedNotes);
  } catch (err) {
    res.status(500).json({ message: "note not found" });
  }
}
export async function getNotesById(req, res) {
  try {
    const noteId = req.params.id;
    const note = await Notes.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: "note not found" });
    }
    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
