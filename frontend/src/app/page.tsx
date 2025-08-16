import INote from "./utils/types";
import Note from "./components/Note";
import Input from "./components/Input";


export default async function Home() {

  const data = await fetch('http://localhost:5000/notes/getNotes')
  const notes = await data.json();
  // console.log(notes);

    // const [notes, setNotes] = useState<INote[]>([]);
  // useEffect(() => {
  //   axios.get("http://localhost:5000/notes").then(res => setNotes(res.data));
  // }, []);

  // const addNote = async () => {
  //   const res = await axios.post("http://localhost:5000/notes", { text });
  // //   setNotes([...notes, res.data]);
  // //   setText("");
  // // };

  return (
<div className="p-6">
      <h1 className="text-2xl font-bold">Notes</h1>
      <ul className="mt-4">
        {notes.map((note: INote) => (
          <Note key={note._id} note={note} />
        ))}
      </ul>
      <Input />
    </div>
  );
}
