<h2 className="mt-4 font-semibold">Projects</h2>

{data.projects.map((proj, i) => (
  <div key={i} className="mb-3">
    <p className="font-semibold">{proj.title}</p>
    <p className="text-sm text-gray-600">{proj.description}</p>

    {proj.tech && (
      <div className="flex flex-wrap gap-1 mt-1">
        {proj.tech.split(",").map((t, idx) => (
          <span
            key={idx}
            className="bg-gray-200 px-2 py-0.5 rounded text-xs"
          >
            {t.trim()}
          </span>
        ))}
      </div>
    )}

    {proj.github && (
      <a
        href={proj.github}
        target="_blank"
        className="text-blue-600 text-sm"
      >
        GitHub Repo
      </a>
    )}
  </div>
))}
