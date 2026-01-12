export default function TemplateTwo({ data }) {
  return (
    <div style={{ padding: "20px", fontFamily: "Georgia", background: "#f5f5f5" }}>
      <h1 style={{ color: "darkblue" }}>{data.name}</h1>

      <p>{data.education}</p>

      <hr />

      <h3>Skills</h3>
      <p>{data.skills.join(", ")}</p>

      <h3>Experience</h3>
      <p>{data.experience}</p>

      <h3>Projects</h3>
      <p>{data.projects}</p>
    </div>
  );
}
