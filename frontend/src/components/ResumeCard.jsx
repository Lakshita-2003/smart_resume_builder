export default function ResumeCard({ resume, onSelect, onDelete }) {
  return (
    <div className="border p-4 rounded shadow-sm bg-white">
      <h3 className="font-semibold">{resume.data.name}</h3>
      <p className="text-sm text-gray-500">{resume.template}</p>

      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onSelect(resume)}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Preview
        </button>

        <button
          onClick={() => onDelete(resume.id)}
          className="px-3 py-1 bg-red-600 text-white rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
