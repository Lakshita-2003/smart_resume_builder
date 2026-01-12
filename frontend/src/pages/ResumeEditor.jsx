import { useState } from "react";
import { saveResume } from "../utils/storage";

export default function ResumeEditor() {
  const [title, setTitle] = useState("");

  function handleSave() {
    if (!title) return alert("Enter resume title");

    saveResume({
      id: Date.now(),
      title,
      createdAt: new Date(),
    });

    window.location.href = "/";
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-96">
        <h1 className="text-2xl font-bold mb-4">Create Resume</h1>

        <input
          type="text"
          placeholder="Resume Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full p-3 border rounded mb-4"
        />

        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white py-3 rounded"
        >
          Save Resume
        </button>
      </div>
    </div>
  );
}
