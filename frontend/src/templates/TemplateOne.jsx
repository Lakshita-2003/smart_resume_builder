export default function TemplateOne({ data }) {
  return (
    <div className="p-6 font-sans">
      <h1 className="text-3xl font-bold">{data.name}</h1>
      <p className="text-gray-600">{data.education}</p>

      <h3 className="mt-4 font-semibold">Skills</h3>
      <ul className="list-disc ml-5">
        {data.skills.map((s, i) => <li key={i}>{s}</li>)}
      </ul>

      <h3 className="mt-4 font-semibold">Experience</h3>
      <p>{data.experience}</p>

      <h3 className="mt-4 font-semibold">Projects</h3>
      <p>{data.projects}</p>
    </div>
  );
}
