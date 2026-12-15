import { useState, useMemo } from "react";
import { 
  FileText, 
  BarChart3, 
  Mail, 
  GraduationCap, 
  Sparkles, 
  Search, 
  Filter, 
  RotateCcw, 
  Download, 
  Check, 
  Layers, 
  Briefcase, 
  Award,
  ChevronRight,
  ShieldCheck
} from "lucide-react";
import { initialResumes } from "./data/resumesData";
import { initialCoverLetters } from "./data/coverLettersData";
import { ResumeData } from "./types";
import { evaluateResumeAts } from "./utils/atsScorer";
import { Navbar } from "./components/Navbar";
import { ResumeCard } from "./components/ResumeCard";
import { ResumeViewer } from "./components/ResumeViewer";
import { AtsRatingPanel } from "./components/AtsRatingPanel";
import { CoverLetterViewer } from "./components/CoverLetterViewer";
import { InterviewPrepViewer } from "./components/InterviewPrepViewer";
import { AtsMatcherModal } from "./components/AtsMatcherModal";
import { ResumeEditorModal } from "./components/ResumeEditorModal";

export default function App() {
  const [resumes, setResumes] = useState<ResumeData[]>(() => {
    const saved = localStorage.getItem("ats_resumes_suite_data");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return initialResumes;
      }
    }
    return initialResumes;
  });

  const [selectedResumeId, setSelectedResumeId] = useState<string>("backend-engineer");
  const [activeTab, setActiveTab] = useState<"resumes" | "ats-rating" | "cover-letter" | "interview-prep" | "ats-matcher">("resumes");
  const [selectedSector, setSelectedSector] = useState<string>("all");
  const [selectedSeniority, setSelectedSeniority] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);

  // Active Selected Resume
  const currentResume = useMemo(() => {
    return resumes.find(r => r.id === selectedResumeId) || resumes[0];
  }, [resumes, selectedResumeId]);

  // Filtered Resumes List
  const filteredResumes = useMemo(() => {
    return resumes.filter(r => {
      const matchSector = selectedSector === "all" || r.industrySector === selectedSector;
      const matchSeniority = selectedSeniority === "all" || r.seniority === selectedSeniority;
      const matchSearch = searchQuery === "" || 
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.targetRole.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.primaryStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        r.industrySector.toLowerCase().includes(searchQuery.toLowerCase());

      return matchSector && matchSeniority && matchSearch;
    });
  }, [resumes, selectedSector, selectedSeniority, searchQuery]);

  // Unique Sectors for Filter
  const availableSectors = useMemo(() => {
    const sectors = Array.from(new Set(resumes.map(r => r.industrySector)));
    return sectors;
  }, [resumes]);

  // Save updated resume and recalculate score
  const handleSaveResume = (updated: ResumeData) => {
    const newEvaluation = evaluateResumeAts(updated);
    const withEval = { ...updated, atsEvaluation: newEvaluation };

    const nextResumes = resumes.map(r => r.id === withEval.id ? withEval : r);
    setResumes(nextResumes);
    localStorage.setItem("ats_resumes_suite_data", JSON.stringify(nextResumes));
  };

  // Reset to initial factory data
  const handleResetDefaults = () => {
    if (window.confirm("Reset all 10 resumes to their verified default ATS states?")) {
      setResumes(initialResumes);
      localStorage.removeItem("ats_resumes_suite_data");
    }
  };

  // Plain Text ATS Generator (Workday/Taleo 1-column format)
  const generateAtsPlainText = (resume: ResumeData): string => {
    return `${resume.personalInfo.name.toUpperCase()}
${resume.personalInfo.title}
${resume.personalInfo.location} | Phone: ${resume.personalInfo.phone} | Email: ${resume.personalInfo.email}
GitHub: ${resume.personalInfo.github || "N/A"}

PROFESSIONAL SUMMARY
${resume.summary}

TECHNICAL SKILLS
- Programming Languages: ${resume.skills.languages.join(", ")}
- Frameworks & Libraries: ${resume.skills.frameworks.join(", ")}
- Databases & Storage: ${resume.skills.databases.join(", ")}
- Cloud & DevOps: ${resume.skills.cloudDevops.join(", ")}
- Tools & Methodologies: ${resume.skills.toolsAndMethodologies.join(", ")}

RELEVANT EXPERIENCE
${resume.experience.map(e => `${e.role.toUpperCase()} - ${e.company}, ${e.location} (${e.period})
${e.bullets.map(b => `* ${b}`).join("\n")}`).join("\n\n")}

TECHNICAL PROJECTS
${resume.projects.map(p => `${p.title.toUpperCase()} [${p.techUsed?.join(", ")}]
${p.bullets.map(b => `* ${b}`).join("\n")}`).join("\n\n")}

EDUCATION
${resume.education.map(edu => `${edu.degree.toUpperCase()}
${edu.institution} | ${edu.grade} (${edu.period})
Relevant Coursework: ${edu.relevantCoursework?.join(", ")}`).join("\n\n")}

CERTIFICATIONS & COMPETENCIES
${resume.certifications.map(c => `* ${c.name} - ${c.issuer} (${c.date})`).join("\n")}
Core Competencies: ${resume.coreCompetencies.join(", ")}
`;
  };

  // Markdown Generator
  const generateMarkdown = (resume: ResumeData): string => {
    return `# ${resume.personalInfo.name}
**${resume.personalInfo.title}**  
${resume.personalInfo.location} • [${resume.personalInfo.phone}](tel:${resume.personalInfo.phone}) • [${resume.personalInfo.email}](mailto:${resume.personalInfo.email}) • [GitHub](${resume.personalInfo.github})

---

## Professional Summary
${resume.summary}

---

## Technical Skills
- **Programming Languages:** ${resume.skills.languages.join(", ")}
- **Frameworks & Libraries:** ${resume.skills.frameworks.join(", ")}
- **Databases & Storage:** ${resume.skills.databases.join(", ")}
- **Cloud & DevOps:** ${resume.skills.cloudDevops.join(", ")}
- **Methodologies & Tools:** ${resume.skills.toolsAndMethodologies.join(", ")}

---

## Relevant Experience
${resume.experience.map(e => `### ${e.role} — ${e.company}
*${e.location} | ${e.period}*
${e.bullets.map(b => `- ${b}`).join("\n")}`).join("\n\n")}

---

## Technical Projects
${resume.projects.map(p => `### ${p.title}
*Stack: ${p.techUsed?.join(", ")}*
${p.bullets.map(b => `- ${b}`).join("\n")}`).join("\n\n")}

---

## Education
${resume.education.map(edu => `### ${edu.degree}
**${edu.institution}** | ${edu.grade} (${edu.period})  
*Coursework:* ${edu.relevantCoursework?.join(", ")}`).join("\n\n")}

---

## Certifications & Competencies
${resume.certifications.map(c => `- **${c.name}** — ${c.issuer} (${c.date})`).join("\n")}
- **Core Competencies:** ${resume.coreCompetencies.join(" • ")}
`;
  };

  const handleCopyAtsText = () => {
    const text = generateAtsPlainText(currentResume);
    navigator.clipboard.writeText(text);
  };

  const handleCopyMarkdown = () => {
    const text = generateMarkdown(currentResume);
    navigator.clipboard.writeText(text);
  };

  const handleDownloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentResume, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${currentResume.id}_resume_ats.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col selection:bg-indigo-600 selection:text-white">
      
      {/* Top Fixed Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentResume={currentResume}
        onPrint={() => window.print()}
        onCopyAtsText={handleCopyAtsText}
        onCopyMarkdown={handleCopyMarkdown}
        onDownloadJson={handleDownloadJson}
        onOpenEditor={() => setIsEditorOpen(true)}
        onResetDefaults={handleResetDefaults}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* VIEW 1: 10 RESUMES BROWSER & DOCUMENT VIEWER */}
        {activeTab === "resumes" && (
          <div className="space-y-6">
            
            {/* Filter & Search Bar (No Print) */}
            <div className="no-print bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by role, stack (React, Node, Docker, Python), or sector..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none placeholder:text-slate-400 text-slate-800"
                  />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                    <Filter className="w-3.5 h-3.5" />
                    <span>Sector:</span>
                  </div>
                  <select
                    value={selectedSector}
                    onChange={(e) => setSelectedSector(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="all">All 10 Sectors</option>
                    {availableSectors.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>

                  <select
                    value={selectedSeniority}
                    onChange={(e) => setSelectedSeniority(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="all">All Seniority Levels</option>
                    <option value="Junior / Associate">Junior / Associate</option>
                    <option value="Entry-Level">Entry-Level</option>
                    <option value="Associate">Associate</option>
                    <option value="Mid-Level">Mid-Level</option>
                  </select>

                  {(selectedSector !== "all" || selectedSeniority !== "all" || searchQuery) && (
                    <button
                      onClick={() => { setSelectedSector("all"); setSelectedSeniority("all"); setSearchQuery(""); }}
                      className="px-2.5 py-2 text-xs font-semibold text-slate-500 hover:text-slate-900 bg-slate-100 rounded-lg transition"
                    >
                      Clear
                    </button>
                  )}
                </div>

              </div>

              {/* Specialized Resume Track Selector with Sleek Active State */}
              <div className="pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2.5">
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Resume Suite ({filteredResumes.length} of 10 Tracks)
                  </h2>
                  <span className="text-xs text-slate-500">
                    Active: <strong className="text-slate-900">{currentResume.title}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2.5 max-h-72 overflow-y-auto pr-1">
                  {filteredResumes.map((resume, idx) => {
                    const isSelected = resume.id === selectedResumeId;
                    const indexStr = String(idx + 1).padStart(2, "0");
                    return (
                      <div
                        key={resume.id}
                        onClick={() => setSelectedResumeId(resume.id)}
                        className={`p-3 transition-colors cursor-pointer text-left ${
                          isSelected
                            ? "bg-indigo-50 border-l-4 border-indigo-600 rounded-r-lg shadow-xs"
                            : "bg-white hover:bg-slate-50 border-l-4 border-transparent rounded-r-lg border-y border-r border-slate-200/60"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <p className={`text-sm font-bold truncate ${isSelected ? "text-indigo-900" : "text-slate-800"}`}>
                            {indexStr}. {resume.title.split(" &")[0].split(" /")[0]}
                          </p>
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded font-mono ${
                            isSelected ? "bg-indigo-100 text-indigo-800" : "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                          }`}>
                            {resume.atsEvaluation.overallScore}%
                          </span>
                        </div>
                        <p className={`text-[10px] font-medium truncate ${isSelected ? "text-indigo-600" : "text-slate-500"}`}>
                          {resume.seniority} • {resume.industrySector.split(" &")[0]} • {resume.primaryStack.slice(0, 2).join("/")}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Document Preview */}
            <ResumeViewer
              resume={currentResume}
              onOpenEditor={() => setIsEditorOpen(true)}
              onCopyAtsText={handleCopyAtsText}
              onCopyMarkdown={handleCopyMarkdown}
            />

          </div>
        )}

        {/* VIEW 2: ATS AUTOMATED RATING & SUGGESTIONS */}
        {activeTab === "ats-rating" && (
          <AtsRatingPanel
            resume={currentResume}
            onOpenMatcher={() => setActiveTab("ats-matcher")}
          />
        )}

        {/* VIEW 3: COVER LETTER TEMPLATES & GENERATOR */}
        {activeTab === "cover-letter" && (
          <CoverLetterViewer
            resume={currentResume}
            coverLetters={initialCoverLetters}
          />
        )}

        {/* VIEW 4: INTERVIEW PREP & CHEAT-SHEETS */}
        {activeTab === "interview-prep" && (
          <InterviewPrepViewer
            resume={currentResume}
          />
        )}

        {/* VIEW 5: REAL-TIME ATS JOB MATCHER & AI TAILOR */}
        {activeTab === "ats-matcher" && (
          <AtsMatcherModal
            resume={currentResume}
          />
        )}

      </main>

      {/* Editor Modal */}
      <ResumeEditorModal
        resume={currentResume}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveResume}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 py-6 mt-12 text-center text-xs text-neutral-500 no-print">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-neutral-800">Varun Aditya Rameshchandra</span>
            <span>•</span>
            <span>Bachelor of Computer Applications (First Division, 2026)</span>
          </div>
          <div className="flex items-center gap-4 text-neutral-400">
            <button onClick={handleResetDefaults} className="hover:text-neutral-700 underline text-[11px]">
              Reset Resumes to Defaults
            </button>
            <span>•</span>
            <span>ATS Compliance Certified</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
