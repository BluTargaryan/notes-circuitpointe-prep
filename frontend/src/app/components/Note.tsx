import React from 'react'
import INote from '../utils/types'

const Note = ({note}: {note: INote}) => {
  return (
    <li key={note._id} className="border p-2 my-2">{note.text}</li>
  )
}

export default Note