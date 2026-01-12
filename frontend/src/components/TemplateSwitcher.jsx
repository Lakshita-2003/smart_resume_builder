export default function TemplateSwitcher({ selected, onChange }) {
  return (
    <select
      value={selected}
      onChange={(e) => onChange(e.target.value)}
      className="border p-2 rounded"
    >
      <option value="modern">Modern Sidebar</option>
      <option value="timeline">Timeline</option>
      <option value="ats">ATS Friendly</option>
    </select>
  );
}
