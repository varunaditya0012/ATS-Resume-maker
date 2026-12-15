import { useState } from "react";
import { 
  Printer, 
  Copy, 
  Check, 
  Highlighter, 
  ExternalLink, 
  MapPin, 
  Phone, 
  Mail, 
  Github, 
  Linkedin, 
  Sparkles,
  SlidersHorizontal,
  FileCode,
  Layers,
  Award,
  BookOpen,
  Briefcase
} from "lucide-react";
import { ResumeData, ResumeLayoutStyle } from "../types";

interface ResumeViewerProps {
  resume: ResumeData;
  onOpenEditor: () => void;
  onCopyAtsText: () => void;
  onCopyMarkdown: () => void;
}

export function ResumeViewer({
  resume,
  onOpenEditor,
  onCopyAtsText,
  onCopyMarkdown,
}: ResumeViewerProps) {
  const [layoutStyle, setLayoutStyle] = useState<ResumeLayoutStyle>("ats-classic");
  const [highlightKeywords, setHighlightKeywords] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (type: string, fn: () => void) => {
    fn();
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const getStyleClass = () => {
    switch (layoutStyle) {
      case "technical-modern":
        return "font-sans leading-normal";
      case "silicon-valley":
        return "font-sans tracking-tight";
      case "executive-serif":
        return "font-serif leading-relaxed";
      case "ats-classic":
      default:
        return "font-sans leading-snug";
    }
  };

  // Keyword highlighting helper
  const renderTextWithHighlights = (text: string) => {
    if (!highlightKeywords) return text;
    const keywords = [
      ...Object.values(resume.skills).flat(),
      ...(resume.primaryStack || []),
      "mysql", "react", "node.js", "express", "docker", "python", "typescript", "javascript",
      "rest", "api", "git", "ci/cd", "playwright", "jest", "sql", "linux", "bash", "aws", "gcp",
      "redis", "jwt", "sop", "html5", "css3", "fastapi", "rag", "gemini"
    ].filter(Boolean);

    const regex = new RegExp(`\\b(${keywords.map(k => k.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')).join("|")})\\b`, "gi");
    const parts = text.split(regex);

    return parts.map((part, i) => {
      const isMatch = keywords.some(k => k.toLowerCase() === part.toLowerCase());
      if (isMatch) {
        return (
          <mark key={i} className="bg-amber-100 text-amber-900 px-1 py-0.2 rounded text-inherit font-semibold">
            {part}
          </mark>
        );
      }
      return part;
    });
  };

  return (
    <div className="w-full">
      {/* Top Toolbar (Hidden on Print) */}
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3 bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-sm">
        
        {/* Layout Style Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">Format:</span>
          
          <button
            onClick={() => setLayoutStyle("ats-classic")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              layoutStyle === "ats-classic"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            ATS Classic (100% Scannable)
          </button>

          <button
            onClick={() => setLayoutStyle("technical-modern")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              layoutStyle === "technical-modern"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Modern Tech
          </button>

          <button
            onClick={() => setLayoutStyle("silicon-valley")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              layoutStyle === "silicon-valley"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Silicon Valley Clean
          </button>

          <button
            onClick={() => setLayoutStyle("executive-serif")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition font-serif ${
              layoutStyle === "executive-serif"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Executive Serif
          </button>
        </div>

        {/* View Controls & Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setHighlightKeywords(!highlightKeywords)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
              highlightKeywords
                ? "bg-amber-50 text-amber-900 border-amber-300"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            <Highlighter className="w-3.5 h-3.5 text-amber-600" />
            <span>{highlightKeywords ? "Keywords Highlighted" : "Highlight ATS Keywords"}</span>
          </button>

          <button
            onClick={() => handleCopy("ats-text", onCopyAtsText)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition"
          >
            {copiedType === "ats-text" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedType === "ats-text" ? "Copied Plain Text!" : "Copy ATS Text"}</span>
          </button>

          <button
            onClick={() => handleCopy("md", onCopyMarkdown)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition"
          >
            {copiedType === "md" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <FileCode className="w-3.5 h-3.5" />}
            <span>{copiedType === "md" ? "Copied MD!" : "Markdown"}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Main Resume Document Canvas (A4 / US Letter Proportion with Sleek Container) */}
      <div 
        id="resume-printable-area" 
        className="resume-container max-w-4xl mx-auto bg-white shadow-xl rounded-xl border border-slate-200 overflow-hidden"
      >
        {/* Sleek Window Bar Header (No Print) */}
        <div className="no-print p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-xl">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Resume Document • {resume.title}
          </span>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
          </div>
        </div>

        {/* Paper Content */}
        <div className={`p-8 sm:p-12 text-slate-900 ${getStyleClass()}`}>
          
          {/* HEADER: Candidate Name & Contact Info */}
          <header className="border-b-2 border-slate-900 pb-4 mb-6 text-center page-break-inside-avoid">
            <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-slate-900 mb-1">
              {resume.personalInfo.name}
            </h1>
            <p className="text-sm sm:text-base font-semibold text-slate-700 mb-2">
              {resume.personalInfo.title}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 no-print" />
                <span>{resume.personalInfo.location}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-slate-400 no-print" />
                <a href={`tel:${resume.personalInfo.phone}`} className="hover:underline">{resume.personalInfo.phone}</a>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400 no-print" />
                <a href={`mailto:${resume.personalInfo.email}`} className="hover:underline">{resume.personalInfo.email}</a>
              </span>
              {resume.personalInfo.github && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Github className="w-3.5 h-3.5 text-slate-400 no-print" />
                    <a href={resume.personalInfo.github} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                      github.com/varunaditya0012
                    </a>
                  </span>
                </>
              )}
            </div>
          </header>

          {/* SECTION 1: PROFESSIONAL SUMMARY */}
          <section className="mb-6 page-break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-2 flex items-center justify-between">
              <span>Technical Profile</span>
              <span className="text-[10px] font-medium text-slate-400 lowercase tracking-normal no-print">ATS Verified</span>
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700 text-justify">
              {renderTextWithHighlights(resume.summary)}
            </p>
          </section>

          {/* SECTION 2: KEY TECHNICAL SKILLS */}
          <section className="mb-6 page-break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-2">
              Technical Stack & Skills
            </h2>
            <div className="text-xs sm:text-sm space-y-1.5 text-slate-700">
              <div>
                <span className="font-bold text-slate-900">Programming Languages: </span>
                <span>{resume.skills.languages.join(", ")}</span>
              </div>
              <div>
                <span className="font-bold text-slate-900">Frameworks & Libraries: </span>
                <span>{resume.skills.frameworks.join(", ")}</span>
              </div>
              <div>
                <span className="font-bold text-slate-900">Databases & Storage: </span>
                <span>{resume.skills.databases.join(", ")}</span>
              </div>
              <div>
                <span className="font-bold text-slate-900">Cloud & DevOps: </span>
                <span>{resume.skills.cloudDevops.join(", ")}</span>
              </div>
              <div>
                <span className="font-bold text-slate-900">Tools & Methodologies: </span>
                <span>{resume.skills.toolsAndMethodologies.join(", ")}</span>
              </div>
            </div>
          </section>

          {/* SECTION 3: RELEVANT EXPERIENCE & WORK HISTORY */}
          <section className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-3">
              Core Experience
            </h2>
            
            <div className="space-y-4">
              {resume.experience.map((exp) => (
                <div key={exp.id} className="page-break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-1 mb-0.5">
                    <span className="font-bold text-xs sm:text-sm text-slate-900">
                      {exp.role} {exp.isPartTime && <span className="font-normal text-slate-500 text-xs">(Part-Time)</span>}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 font-mono">
                      {exp.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between text-xs text-slate-600 mb-1.5 italic">
                    <span>{exp.company}</span>
                    <span>{exp.location}</span>
                  </div>

                  <ul className="list-disc list-outside pl-4 space-y-1 text-xs sm:text-sm text-slate-700">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {renderTextWithHighlights(bullet)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 4: SOFTWARE PROJECTS & TECHNICAL DELIVERABLES */}
          <section className="mb-6">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-3">
              Technical Projects
            </h2>

            <div className="space-y-4">
              {resume.projects.map((proj) => (
                <div key={proj.id} className="page-break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-1 mb-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-xs sm:text-sm text-slate-900">
                        {proj.title}
                      </span>
                      {proj.link && (
                        <a 
                          href={proj.link} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-indigo-600 hover:text-indigo-800 text-xs font-semibold inline-flex items-center gap-0.5 no-print"
                        >
                          [GitHub Demo <ExternalLink className="w-2.5 h-2.5" />]
                        </a>
                      )}
                    </div>
                    {proj.timeframe && (
                      <span className="text-[11px] font-semibold text-slate-500 font-mono">
                        {proj.timeframe}
                      </span>
                    )}
                  </div>

                  {proj.techUsed && proj.techUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 my-1.5 no-print">
                      {proj.techUsed.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-slate-100 rounded text-[9px] font-bold text-slate-600">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="list-disc list-outside pl-4 space-y-1 text-xs sm:text-sm text-slate-700">
                    {proj.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {renderTextWithHighlights(bullet)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 5: EDUCATION */}
          <section className="mb-6 page-break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-2">
              Education
            </h2>

            {resume.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-1 mb-0.5">
                  <span className="font-bold text-xs sm:text-sm text-slate-900">
                    {edu.degree}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 font-mono">
                    {edu.period}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between text-xs text-slate-700 mb-1">
                  <span className="font-medium">{edu.institution}</span>
                  <span className="font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 text-[11px]">
                    {edu.grade}
                  </span>
                </div>
                {edu.relevantCoursework && edu.relevantCoursework.length > 0 && (
                  <div className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-800">Relevant Coursework: </span>
                    {edu.relevantCoursework.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* SECTION 6: CERTIFICATIONS & CORE COMPETENCIES */}
          <section className="page-break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-200 pb-1 mb-2">
              Certifications & Core Competencies
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-800">
              <div>
                <span className="font-bold text-slate-900 block mb-1">Certifications:</span>
                <ul className="list-disc list-outside pl-4 space-y-0.5 text-xs text-slate-700">
                  {resume.certifications.map((c) => (
                    <li key={c.id}>
                      <span className="font-semibold text-slate-900">{c.name}</span> — {c.issuer} ({c.date || "2025"})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-bold text-slate-900 block mb-1">Languages & Competencies:</span>
                <p className="text-xs text-slate-700 leading-relaxed mb-1">
                  <span className="font-semibold">Core: </span>
                  {resume.coreCompetencies.join(" • ")}
                </p>
                <p className="text-xs text-slate-700">
                  <span className="font-semibold">Languages: </span>
                  {resume.languages.join(", ")}
                </p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
