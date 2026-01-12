export default function TemplateATS({ data }) {
  return (
    <div className="max-w-4xl mx-auto p-6 font-sans bg-white border">
      <h1 className="text-2xl font-bold">{data.name}</h1>
      <p className="mb-4">{data.title}</p>

      <h3 className="font-semibold">Summary</h3>
      <p>{data.summary}</p>

      <h3 className="mt-4 font-semibold">Skills</h3>
      <p>{data.skills.join(", ")}</p>
    </div>
  );
}
