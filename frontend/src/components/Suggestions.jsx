export default function Suggestions({ suggestions }) {
  if (suggestions.length === 0) return null;

  return (
    <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-400 p-4">
      <h3 className="font-semibold mb-2">Smart Suggestions</h3>
      <ul className="list-disc ml-5">
        {suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
