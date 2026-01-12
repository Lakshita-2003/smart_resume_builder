import { useState, useEffect } from "react";
import ResumeEditor from "../components/ResumeEditor";
import ResumePreview from "../components/ResumePreview";
import TemplateSwitcher from "../components/TemplateSwitcher";
import PDFDownload from "../components/PDFDownload";
import ResumeCard from "../components/ResumeCard";
import { getResumes, saveResume, deleteResume } from "../utils/storage";

export default function Dashboard() {
  const [template, setTemplate] = useState("modern");
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState(null);

  const [resumeData, setResumeData] = useState({
    name: "",
    title: "",
    summary: "",
    skills: [],
    experience: [{ role: "", company: "" }],
    education: [],
    projects: [],
    languages: [],
    contact: {},
  });

  useEffect(() => {
    setHistory(getResumes());
  }, []);

  function handleSave() {
    saveResume({ template, data: resumeData });
    setHistory(getResumes());
  }

  return (
    <div className="grid grid-cols-3 gap-4 p-4">

      {/* LEFT: EDITOR */}
      <div className="col-span-1 space-y-4">
        <TemplateSwitcher selected={template} onChange={setTemplate} />

        <ResumeEditor data={resumeData} setData={setResumeData} />

        <button
          onClick={handleSave}
          className="w-full bg-green-600 text-white py-2 rounded"
        >
          Save Resume
        </button>

        <PDFDownload />
      </div>

      {/* RIGHT: PREVIEW */}
      <div className="col-span-2 bg-gray-100 p-4">
        <ResumePreview template={template} data={resumeData} />
      </div>
    </div>
  );
}
