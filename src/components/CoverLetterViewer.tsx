import { useState } from "react";
import { 
  Mail, 
  Sparkles, 
  Copy, 
  Check, 
  Printer, 
  Building2, 
  UserCheck, 
  Send, 
  RefreshCw,
  Sliders
} from "lucide-react";
import { ResumeData, CoverLetterTemplate } from "../types";

interface CoverLetterViewerProps {
  resume: ResumeData;
  coverLetters: CoverLetterTemplate[];
}

export function CoverLetterViewer({ resume, coverLetters }: CoverLetterViewerProps) {
  // Find template matching current resume or default to first
  const defaultTemplate = coverLetters.find(c => c.resumeId === resume.id) || coverLetters[0];

  const [companyName, setCompanyName] = useState("Target Tech Corp");
  const [roleTitle, setRoleTitle] = useState(resume.targetRole);
  const [hiringManager, setHiringManager] = useState("Engineering Hiring Team");
  const [tone, setTone] = useState<"Professional" | "Confident" | "Technical Deep-Dive">("Professional");
  const [customBody, setCustomBody] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Compute final text
  const currentLetterText = customBody || defaultTemplate.paragraphs
    .map(p => p
      .replace(/\[Target Company\]/g, companyName)
      .replace(/\[Backend Software Engineer \/ Node.js Developer\]/g, roleTitle)
      .replace(/\[Frontend Software Engineer \/ React Developer\]/g, roleTitle)
      .replace(/\[Full Stack Software Engineer\]/g, roleTitle)
      .replace(/\[DevOps & Cloud Platform Engineer\]/g, roleTitle)
      .replace(/\[Data Engineer \/ SQL & ETL Developer\]/g, roleTitle)
      .replace(/\[AI Application & Generative AI Engineer\]/g, roleTitle)
      .replace(/\[Site Reliability Engineer \/ Systems Administrator\]/g, roleTitle)
      .replace(/\[Application Security Associate\]/g, roleTitle)
      .replace(/\[Mobile Application Developer \/ React Native Engineer\]/g, roleTitle)
      .replace(/\[QA Automation Engineer \/ SDET\]/g, roleTitle)
    )
    .join("\n\n");

  const fullLetter = `${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}\n\n${hiringManager}\n${companyName}\n\nSubject: Application for ${roleTitle} — ${resume.personalInfo.name}\n\n${defaultTemplate.greeting.replace(/\[Target Company\]/g, companyName)}\n\n${currentLetterText}\n\n${defaultTemplate.signOff}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAiTailor = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate-cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeData: resume,
          companyName,
          roleTitle,
          tone
        })
      });
      const data = await res.json();
      if (data.coverLetter) {
        setCustomBody(data.coverLetter);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Configuration Box */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                Tailored Cover Letter Engine
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-500 font-semibold">{resume.industrySector}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Personalized Cover Letter Generator
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAiTailor}
              disabled={isGenerating}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow-xs transition"
            >
              <Sparkles className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
              <span>{isGenerating ? "Tailoring with AI..." : "AI Custom Tailor"}</span>
            </button>

            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-2 transition"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? "Copied Letter!" : "Copy Letter"}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 transition"
            >
              <Printer className="w-4 h-4" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* Dynamic Placeholders */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Target Company Name</label>
            <div className="relative">
              <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                placeholder="e.g. Google, Stripe, Razorpay"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Target Role Title</label>
            <input
              type="text"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Letter Tone</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="Professional">Professional & Confident</option>
              <option value="Technical Deep-Dive">Technical & Metric-Driven</option>
              <option value="Startup Agility">Startup & Agile Adaptability</option>
            </select>
          </div>
        </div>
      </div>

      {/* Rendered Letter Canvas */}
      <div className="resume-container max-w-4xl mx-auto bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden">
        
        {/* Sleek Window Bar Header (No Print) */}
        <div className="no-print p-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-xl font-sans">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Cover Letter • {roleTitle} at {companyName}
          </span>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
          </div>
        </div>

        <div className="p-8 sm:p-12 text-slate-900 leading-relaxed font-serif text-sm">
          {/* Letter Head */}
          <div className="border-b-2 border-slate-900 pb-4 mb-6 font-sans">
            <div className="text-xl font-bold text-slate-900 uppercase tracking-wide">
              {resume.personalInfo.name}
            </div>
            <div className="text-xs text-slate-600 mt-1">
              {resume.personalInfo.location} • {resume.personalInfo.phone} • {resume.personalInfo.email}
            </div>
          </div>

          {/* Date & Addressee */}
          <div className="mb-6 font-sans text-xs text-slate-700 space-y-1">
            <div>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
            <div className="font-bold text-slate-900">{hiringManager}</div>
            <div className="text-slate-800">{companyName}</div>
            <div className="mt-3 font-semibold text-slate-900">
              Re: Application for {roleTitle}
            </div>
          </div>

          {/* Letter Body */}
          <div className="space-y-4 text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
            {customBody ? customBody : currentLetterText}
          </div>

          {/* Sign-off */}
          <div className="mt-8 pt-4 font-sans text-xs text-slate-800 whitespace-pre-line">
            {defaultTemplate.signOff}
          </div>
        </div>

      </div>

    </div>
  );
}
