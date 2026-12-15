import { useState } from "react";
import { 
  FileText, 
  BarChart3, 
  Mail, 
  GraduationCap, 
  Sparkles, 
  Printer, 
  Copy, 
  Check, 
  Download, 
  SlidersHorizontal,
  RefreshCw
} from "lucide-react";
import { ResumeData } from "../types";

interface NavbarProps {
  activeTab: "resumes" | "ats-rating" | "cover-letter" | "interview-prep" | "ats-matcher";
  setActiveTab: (tab: "resumes" | "ats-rating" | "cover-letter" | "interview-prep" | "ats-matcher") => void;
  currentResume: ResumeData;
  onPrint: () => void;
  onCopyAtsText: () => void;
  onCopyMarkdown: () => void;
  onDownloadJson: () => void;
  onOpenEditor: () => void;
  onResetDefaults: () => void;
}

export function Navbar({
  activeTab,
  setActiveTab,
  currentResume,
  onPrint,
  onCopyAtsText,
  onCopyMarkdown,
  onDownloadJson,
  onOpenEditor,
  onResetDefaults,
}: NavbarProps) {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopy = (type: "text" | "md", fn: () => void) => {
    fn();
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand & Active Resume Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-sm flex-shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 tracking-tight text-base sm:text-lg">
                  EngineeredCV <span className="text-indigo-600">AI</span>
                </span>
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 bg-indigo-50 border border-indigo-100 rounded-full">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-semibold text-indigo-700 uppercase tracking-wider">
                    10 Tracks Ready
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-500 truncate hidden md:block">
                {currentResume.personalInfo.name} • {currentResume.industrySector}
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80 overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveTab("resumes")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === "resumes"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>10 Resumes</span>
            </button>

            <button
              onClick={() => setActiveTab("ats-rating")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === "ats-rating"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              <BarChart3 className="w-4 h-4 text-emerald-600" />
              <span>ATS Rating</span>
              <span className="ml-1 px-1.5 py-0.2 bg-emerald-100 text-emerald-800 text-[10px] rounded-full font-bold">
                {currentResume.atsEvaluation.overallScore}%
              </span>
            </button>

            <button
              onClick={() => setActiveTab("cover-letter")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === "cover-letter"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              <Mail className="w-4 h-4 text-amber-600" />
              <span>Cover Letters</span>
            </button>

            <button
              onClick={() => setActiveTab("interview-prep")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === "interview-prep"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              <GraduationCap className="w-4 h-4 text-purple-600" />
              <span>Interview Prep</span>
            </button>

            <button
              onClick={() => setActiveTab("ats-matcher")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === "ats-matcher"
                  ? "bg-white text-indigo-600 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" />
              <span className="font-bold">AI Job Matcher</span>
            </button>
          </nav>

          {/* Quick Actions (Print, Export, Edit) */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={onOpenEditor}
              title="Edit Resume Fields & Custom Content"
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition flex items-center gap-1.5 text-xs font-semibold"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-600" />
              <span className="hidden lg:inline">Edit Resume</span>
            </button>

            <button
              onClick={() => handleCopy("text", onCopyAtsText)}
              title="Copy ATS Plain Text format"
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition flex items-center gap-1.5 text-xs font-semibold"
            >
              {copiedType === "text" ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline">{copiedType === "text" ? "Copied!" : "Copy ATS"}</span>
            </button>

            <button
              onClick={onPrint}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white transition flex items-center gap-1.5 text-xs sm:text-sm font-medium shadow-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Export / Print</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
