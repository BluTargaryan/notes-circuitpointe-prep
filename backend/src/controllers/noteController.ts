import {Request, Response} from "express";
import Note, {INote} from "../models/Note";

//get notes
export const getNotes = async (req: Request, res: Response) => {
    try {
        const notes:INote[] = await Note.find();
        res.json(notes);
    } catch (error) {
        res.status(500).json({message: "Error fetching notes"});
    }
}

//post note
export const createNote = async (req: Request, res: Response) => {
    try {
        const {text} = req.body as INote;
        if(!text) {
            return res.status(400).json({message: "Text is required"});
            return;
        }
        const newNote:INote = new Note({text});
        await newNote.save();
        res.status(201).json(newNote);
    } catch (error) {
        res.status(500).json({message: "Error creating note"});
    }
}