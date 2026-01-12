import TemplateModernSidebar from "../templates/TemplateModernSidebar";
import TemplateTimeline from "../templates/TemplateTimeline";
import TemplateATS from "../templates/TemplateATS";

export default function ResumePreview({ template, data }) {
  return (
    <div id="resume-preview" className="bg-white">
      {template === "timeline" && <TemplateTimeline data={data} />}
      {template === "ats" && <TemplateATS data={data} />}
      {template === "modern" && <TemplateModernSidebar data={data} />}
    </div>
  );
}
