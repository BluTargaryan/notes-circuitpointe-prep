import {Router} from "express";
import {getNotes, createNote} from "../controllers/noteController";

const router: Router = Router();

router.get("/getNotes", getNotes);
router.post("/createNote", createNote);

export default router;