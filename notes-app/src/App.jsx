import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  // Load all notes
  const loadNotes = async () => {
    const res = await axios.get(API);
    setNotes(res.data);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  // Add or update note
  const saveNote = async () => {
    if (editId) {
      await axios.put(`${API}/${editId}`, { title, content });
    } else {
      await axios.post(API, { title, content });
    }
    setTitle("");
    setContent("");
    setEditId(null);
    loadNotes();
  };

  // Delete note
  const del = async (id) => {
    await axios.delete(`${API}/${id}`);
    loadNotes();
  };

  // Edit note
  const edit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
  };

  return (
    <div>
      <h2>Notes App (Vite + React)</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /><br/>

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      /><br/>

      <button onClick={saveNote}>{editId ? "Update" : "Add"} Note</button>

      <hr/>
      {notes.map((n) => (
        <div key={n._id}>
          <h4>{n.title}</h4>
          <p>{n.content}</p>
          <button onClick={() => edit(n)}>Edit</button>
          <button onClick={() => del(n._id)}>Delete</button>
          <hr/>
        </div>
      ))}
    </div>
  );
}

export default App;
