{/* PROJECTS */}
<div>
  <h2 className="font-semibold text-lg mb-2">Projects</h2>

  {data.projects.map((proj, index) => (
    <div key={index} className="border p-3 mb-3 rounded space-y-2">

      <input
        placeholder="Project Title"
        value={proj.title}
        onChange={(e) => {
          const updated = [...data.projects];
          updated[index].title = e.target.value;
          setData({ ...data, projects: updated });
        }}
        className="w-full border p-2 rounded"
      />

      <input
        placeholder="GitHub Link"
        value={proj.github}
        onChange={(e) => {
          const updated = [...data.projects];
          updated[index].github = e.target.value;
          setData({ ...data, projects: updated });
        }}
        className="w-full border p-2 rounded"
      />

      <input
        placeholder="Tech Stack (React, Node, MongoDB)"
        value={proj.tech}
        onChange={(e) => {
          const updated = [...data.projects];
          updated[index].tech = e.target.value;
          setData({ ...data, projects: updated });
        }}
        className="w-full border p-2 rounded"
      />

      <textarea
        placeholder="Project Description"
        value={proj.description}
        onChange={(e) => {
          const updated = [...data.projects];
          updated[index].description = e.target.value;
          setData({ ...data, projects: updated });
        }}
        className="w-full border p-2 rounded"
      />

      <button
        onClick={() => {
          const updated = data.projects.filter((_, i) => i !== index);
          setData({ ...data, projects: updated });
        }}
        className="text-red-600 text-sm"
      >
        Remove Project
      </button>
    </div>
  ))}

  <button
    onClick={() =>
      setData({
        ...data,
        projects: [
          ...data.projects,
          { title: "", description: "", github: "", tech: "" },
        ],
      })
    }
    className="bg-blue-600 text-white px-3 py-1 rounded"
  >
    + Add Project
  </button>
</div>
