export default function TemplateTimeline({ data }) {
  return (
    <div className="p-8 max-w-3xl mx-auto font-serif bg-white">
      <h1 className="text-3xl font-bold text-center">{data.name}</h1>
      <p className="text-center mb-6">{data.title}</p>

      <h3 className="font-semibold">Education</h3>
      {data.education.map((e, i) => (
        <p key={i}>{e}</p>
      ))}

      <h3 className="mt-4 font-semibold">Experience</h3>
      {data.experience.map((e, i) => (
        <p key={i}>{e.role} - {e.company}</p>
      ))}
    </div>
  );
}
