const KEY = "resume_history";

export function getResumes() {
  return JSON.parse(localStorage.getItem(KEY)) || [];
}

export function saveResume(resume) {
  const resumes = getResumes();
  resumes.push({ ...resume, id: Date.now() });
  localStorage.setItem(KEY, JSON.stringify(resumes));
}

export function deleteResume(id) {
  const resumes = getResumes().filter(r => r.id !== id);
  localStorage.setItem(KEY, JSON.stringify(resumes));
}
