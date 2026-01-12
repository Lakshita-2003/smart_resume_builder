# 🚀 Smart Resume Builder

A full-stack **Smart Resume Builder** web application that allows users to create professional resumes with live preview, multiple templates, photo upload, PDF download, and resume history.

---

## 🌟 Features

### ✅ Core Features
- User **Signup & Login**
- Resume **Live Editor**
- **Multiple Resume Templates**
- **Template Switcher (Dropdown)**
- Add / Remove **Experience, Education, Projects**
- **Profile Photo Upload & Preview**
- **Resume History Dashboard**
- Save resumes to **MongoDB**
- **PDF Download** (HTML → PDF)
- **ATS Score Checker (Basic Logic)**

---

## 🧰 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- JavaScript
- HTML → PDF (`html2pdf.js`)

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication

---

## 📁 Project Structure

resume-builder/
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── ResumeEditor.jsx
│ │ │ ├── ResumePreview.jsx
│ │ │ └── TemplateSwitcher.jsx
│ │ ├── templates/
│ │ │ ├── TemplateModernSidebar.jsx
│ │ │ ├── TemplateTimeline.jsx
│ │ │ └── TemplateATS.jsx
│ │ ├── pages/
│ │ │ ├── Login.jsx
│ │ │ ├── Signup.jsx
│ │ │ ├── Dashboard.jsx
│ │ │ └── ResumeEditor.jsx
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ └── package.json
│
├── backend/
│ ├── models/
│ │ ├── User.js
│ │ └── Resume.js
│ ├── routes/
│ │ ├── authRoutes.js
│ │ └── resumeRoutes.js
│ ├── server.js
│ └── package.json
│
└── README.md

yaml
Copy code

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/your-username/smart-resume-builder.git
cd smart-resume-builder
2️⃣ Frontend Setup
bash
Copy code
cd frontend
npm install
npm run dev
➡ Runs at: http://localhost:5173

3️⃣ Backend Setup
bash
Copy code
cd backend
npm install
node server.js
➡ Runs at: http://localhost:5000

🖼 Resume Templates
Modern Sidebar Template

Timeline Resume Template

ATS Friendly Resume Template

Users can switch templates instantly using a dropdown.

📄 PDF Download
Converts resume HTML to PDF

Maintains layout & styling

One-click download

📊 ATS Score Checker (Logic)
Checks keyword density

Section completeness

Resume length

Skill relevance

Returns an ATS score (0–100)

🔐 Authentication
JWT based login/signup

Password hashing

Protected routes

🗂 Resume History
Save multiple resumes per user

View previous resumes

Edit or re-download anytime

🚧 Future Enhancements
AI Resume Suggestions

Job-specific ATS optimization

Cloud image storage

Resume sharing links

👩‍💻 Author
Lakshita Sharma
📧 Email: lakshitaduttsharma2003@gmail.com

⭐ Support
If you like this project:

⭐ Star the repository

🍴 Fork it

🛠 Contribute

Happy Coding 💙
yaml
Copy code

---

If you want next:
👉 **`.gitignore` file**  
👉 **GitHub push commands**  
👉 **Deployment (Vercel + Render)**  

Just tell me 👍