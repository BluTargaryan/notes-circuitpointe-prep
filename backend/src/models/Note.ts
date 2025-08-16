import mongoose, {Document, Schema} from "mongoose";

export interface INote extends Document {
    text: string;
}

const NoteSchema: Schema = new Schema(
   { text: {
        type: String,
        required: true,
    }},
    {timestamps: true}
);

const Note = mongoose.model<INote>("Note", NoteSchema);
export default Note;