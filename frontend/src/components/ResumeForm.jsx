import { useState } from "react";
import API from "../api";
import Suggestions from "./Suggestions";
import ResumePreview from "./ResumePreview";
import TemplateSelector from "./TemplateSelector";
import ATSScore from "./ATSScore";

export default function ResumeForm() {
  const [data, setData] = useState({
    name: "",
    education: "",
    skills: [],
    experience: "",
    projects: ""
  });

  const [rawSkills, setRawSkills] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [template, setTemplate] = useState("one");

  const submit = async () => {
    const payload = {
      ...data,
      skills: rawSkills.split(",").map(s => s.trim())
    };

    setData(payload);

    const res = await API.post("/resume", payload);
    setSuggestions(res.data.suggestions);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Resume Builder</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className="input" placeholder="Full Name" onChange={e => setData({ ...data, name: e.target.value })} />
        <input className="input" placeholder="Education" onChange={e => setData({ ...data, education: e.target.value })} />
        <input className="input col-span-2" placeholder="Skills (comma separated)" onChange={e => setRawSkills(e.target.value)} />
        <textarea className="input col-span-2" placeholder="Experience" onChange={e => setData({ ...data, experience: e.target.value })} />
        <textarea className="input col-span-2" placeholder="Projects" onChange={e => setData({ ...data, projects: e.target.value })} />
      </div>

      <button onClick={submit} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Generate Resume
      </button>

      <ATSScore data={data} />
      <Suggestions suggestions={suggestions} />
      <TemplateSelector setTemplate={setTemplate} />
      <ResumePreview data={data} template={template} />
    </div>
  );
}
