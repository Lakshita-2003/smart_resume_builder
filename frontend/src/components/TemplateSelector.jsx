export default function TemplateSelector({ setTemplate }) {
  return (
    <div>
      <h3>Select Template</h3>

      <button onClick={() => setTemplate("one")}>
        Template 1
      </button>

      <button onClick={() => setTemplate("two")}>
        Template 2
      </button>
    </div>
  );
}
