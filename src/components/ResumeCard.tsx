import { CheckCircle2, Star, ArrowRight, Layers, ShieldCheck, Briefcase } from "lucide-react";
import { ResumeData } from "../types";

interface ResumeCardProps {
  resume: ResumeData;
  isSelected: boolean;
  onSelect: () => void;
}

export function ResumeCard({ resume, isSelected, onSelect }: ResumeCardProps) {
  const getSectorColor = (sector: string) => {
    switch (sector) {
      case "Fintech & Payments": return "bg-blue-50 text-blue-700 border-blue-200";
      case "SaaS & Enterprise": return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "E-Commerce & Digital Products": return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "Cloud & Platform Infrastructure": return "bg-amber-50 text-amber-700 border-amber-200";
      case "Retail Analytics & Supply Chain": return "bg-teal-50 text-teal-700 border-teal-200";
      case "AI & Intelligent Automation": return "bg-purple-50 text-purple-700 border-purple-200";
      case "Telecom & Enterprise Infrastructure": return "bg-rose-50 text-rose-700 border-rose-200";
      case "Cybersecurity & Banking Tech": return "bg-cyan-50 text-cyan-700 border-cyan-200";
      case "Consumer Tech & On-Demand Delivery": return "bg-sky-50 text-sky-700 border-sky-200";
      case "Healthcare Tech & Quality Assurance": return "bg-green-50 text-green-700 border-green-200";
      default: return "bg-neutral-50 text-neutral-700 border-neutral-200";
    }
  };

  return (
    <div
      onClick={onSelect}
      className={`group relative rounded-xl p-4 sm:p-5 transition-all duration-200 cursor-pointer border ${
        isSelected
          ? "bg-white border-indigo-600 shadow-md ring-2 ring-indigo-500/20"
          : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs"
      }`}
    >
      {/* Sector & Seniority Badges */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getSectorColor(resume.industrySector)}`}>
          {resume.industrySector}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
            {resume.seniority}
          </span>
          <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{resume.atsEvaluation.overallScore}% ATS</span>
          </div>
        </div>
      </div>

      {/* Specialization Title & Target Role */}
      <div className="mb-2.5">
        <h3 className={`text-base font-bold transition-colors ${isSelected ? "text-indigo-600" : "text-slate-900 group-hover:text-indigo-600"}`}>
          {resume.title}
        </h3>
        <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-0.5">
          <Briefcase className="w-3 h-3 text-slate-400" />
          <span>{resume.targetRole}</span>
        </p>
      </div>

      {/* Summary Excerpt */}
      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
        {resume.summary}
      </p>

      {/* Primary Tech Stack Chips */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {resume.primaryStack.slice(0, 5).map((tech, idx) => (
          <span
            key={idx}
            className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px] font-medium font-mono"
          >
            {tech}
          </span>
        ))}
        {resume.primaryStack.length > 5 && (
          <span className="px-1.5 py-0.5 text-slate-400 text-[10px] font-medium self-center">
            +{resume.primaryStack.length - 5}
          </span>
        )}
      </div>

      {/* Key Project Hook */}
      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1 text-slate-500 truncate max-w-[80%]">
          <Layers className="w-3 h-3 text-slate-400 flex-shrink-0" />
          <span className="truncate">{resume.projects[0]?.title || "Specialized Technical Project"}</span>
        </div>
        <span className="text-indigo-600 font-semibold flex items-center gap-0.5 text-xs flex-shrink-0 group-hover:translate-x-0.5 transition-transform">
          <span>View</span>
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
