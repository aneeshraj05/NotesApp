import express from "express";
const router = express.Router();
import { getAllnotes,createNotes,updateNotes,deleteNotes,getNotesById} from "../controllers/notesController.js";

router.get("/", getAllnotes);
router.get("/:id", getNotesById);
router.post("/", createNotes);
router.put("/:id", updateNotes);

router.delete("/:id",deleteNotes);
export default router;
