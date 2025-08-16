"use client"

import React, { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'

const Input = () => {
    const router = useRouter();
    const [text, setText] = useState("");

    const handleAddNote = async () => {
        const res = await axios.post("http://localhost:5000/notes/createNote", { text });
        console.log(res.data);
        setText("");
        router.refresh();
    }

  return (
    <div className="mt-4">
        <input
          className="border p-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note..."
        />
        <button className="ml-2 bg-blue-500 text-white p-2"
        onClick={handleAddNote}
        >
          Add
        </button>
      </div>
  )
}

export default Input