import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:8000/notes";

  const getNotes = async () => {
    const res = await axios.get(API);
    setNotes(res.data);
  };

  const submitNote = async () => {
    if (editId) {
      await axios.put(`${API}/${editId}`, { title, content });
      setEditId(null);
    } else {
      await axios.post(API, { title, content });
    }
    setTitle("");
    setContent("");
    getNotes();
  };

  const editNote = (note) => {
    setEditId(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  const deleteNote = async (id) => {
    await axios.delete(`${API}/${id}`);
    getNotes();
  };

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Notes App</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />
      <textarea
        placeholder="Content..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br />
      <button onClick={submitNote}>
        {editId ? "Update" : "Add"} Note
      </button>

      <hr />

      {notes.map((note) => (
        <div key={note.id} style={{ padding: "10px", border: "1px solid #ccc", marginBottom: "10px" }}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => editNote(note)}>Edit</button>
          <button onClick={() => deleteNote(note.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
