import html2pdf from "html2pdf.js";

export default function PDFDownload() {
  function downloadPDF() {
    const element = document.getElementById("resume-preview");

    html2pdf().from(element).set({
      margin: 0.5,
      filename: "resume.pdf",
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    }).save();
  }

  return (
    <button
      onClick={downloadPDF}
      className="bg-purple-600 text-white px-4 py-2 rounded"
    >
      Download PDF
    </button>
  );
}
