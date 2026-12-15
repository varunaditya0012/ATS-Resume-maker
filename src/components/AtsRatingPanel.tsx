import { 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  Zap, 
  Layers, 
  ArrowRight,
  PlusCircle,
  FileCheck2
} from "lucide-react";
import { ResumeData } from "../types";

interface AtsRatingPanelProps {
  resume: ResumeData;
  onApplyImprovement?: (improvementId: string, suggestedFix: string) => void;
  onOpenMatcher?: () => void;
}

export function AtsRatingPanel({
  resume,
  onApplyImprovement,
  onOpenMatcher
}: AtsRatingPanelProps) {
  const ats = resume.atsEvaluation;

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-600 border-emerald-500 bg-emerald-50";
    if (score >= 75) return "text-blue-600 border-blue-500 bg-blue-50";
    if (score >= 60) return "text-amber-600 border-amber-500 bg-amber-50";
    return "text-rose-600 border-rose-500 bg-rose-50";
  };

  const getProgressBarColor = (score: number) => {
    if (score >= 90) return "bg-emerald-500";
    if (score >= 75) return "bg-blue-500";
    if (score >= 60) return "bg-amber-500";
    return "bg-rose-500";
  };

  return (
    <div className="space-y-6">
      
      {/* Top ATS Summary & Split Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Col (8 cols): Overall ATS Strength Score & Meter Breakdown */}
        <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    Automated Rating Engine
                  </span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs font-semibold text-slate-600">{resume.targetRole}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  ATS Strength & Diagnostics Score
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Score:</span>
                <span className="text-3xl font-black text-emerald-600 font-mono">
                  {ats.overallScore}<span className="text-lg text-slate-400 font-normal">/100</span>
                </span>
              </div>
            </div>

            {/* Main Progress Meter */}
            <div className="w-full bg-slate-100 h-2.5 rounded-full my-4 overflow-hidden">
              <div 
                className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${ats.overallScore}%` }}
              ></div>
            </div>

            {/* 5-Category Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {ats.categoryBreakdown.map((item, idx) => (
                <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-800">{item.category}</span>
                    <span className="text-xs font-mono font-bold text-slate-900">{item.score}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${getProgressBarColor(item.score)}`} 
                      style={{ width: `${item.score}%` }}
                    ></div>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-tight">
                    {item.feedback}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col (4 cols): AI Smart Suggestions Card (Sleek Dark Theme) */}
        <div className="lg:col-span-4 bg-slate-900 p-6 rounded-xl text-white shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <h3 className="text-sm font-bold tracking-tight text-white">AI Smart Insights</h3>
            </div>
            
            <div className="space-y-3">
              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-1">
                  Industry Calibration
                </p>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  Recruiters in {resume.industrySector.split(" &")[0]} prioritize measurable impact metrics and strict adherence to modern toolchains ({resume.primaryStack.slice(0, 3).join(", ")}).
                </p>
              </div>

              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mb-1">
                  Parser Compatibility
                </p>
                <p className="text-xs text-slate-300 leading-relaxed italic">
                  Single-column standard section headings ensure 100% readability across Workday, Taleo, and Greenhouse ATS scanners.
                </p>
              </div>
            </div>
          </div>

          {onOpenMatcher && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <button
                onClick={onOpenMatcher}
                className="w-full py-2.5 bg-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-500 transition-colors flex items-center justify-center gap-2 text-white shadow-xs"
              >
                <span>Run Job Description Matcher</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Actionable Improvement Suggestions */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold text-slate-900">
              Actionable Improvement Checklist
            </h3>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {ats.actionableImprovements.length} Opportunities Identified
          </span>
        </div>

        {ats.actionableImprovements.length === 0 ? (
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-3 text-emerald-800 text-xs font-medium">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <span>Excellent! No critical optimization issues detected. This resume is in the top tier of ATS-ready formats.</span>
          </div>
        ) : (
          <div className="space-y-3">
            {ats.actionableImprovements.map((imp) => (
              <div key={imp.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      {imp.section}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 mt-1">
                      {imp.issue}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
                  {imp.suggestion}
                </p>

                {imp.suggestedFix && (
                  <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-800 font-mono space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Suggested ATS-Optimized Phrasing:
                    </div>
                    <div className="text-emerald-900 font-medium">
                      "{imp.suggestedFix}"
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Keywords Analysis (Detected vs Recommended) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Detected ATS Keywords */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <FileCheck2 className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Detected High-Value Keywords ({ats.detectedKeywords.length})
            </h3>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            These keywords match core search queries recruiter algorithms parse for this role.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ats.detectedKeywords.map((kw, i) => (
              <span key={i} className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-md text-xs font-semibold font-mono">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Recommended Additional Keywords */}
        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-indigo-600" />
            <h3 className="text-sm font-bold text-slate-900">
              Recommended Tech Terms
            </h3>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            Consider integrating these common industry terms to maximize ATS keyword density.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ats.recommendedKeywords.map((kw, i) => (
              <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-md text-xs font-medium font-mono">
                +{kw}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Resume Strengths Summary */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-indigo-600" />
          <span>Core Structural & ATS Strengths</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
          {ats.strengths.map((str, idx) => (
            <div key={idx} className="flex items-start gap-2.5 p-3 bg-slate-50 rounded-lg border border-slate-200/80">
              <div className="w-4 h-4 bg-emerald-100 text-emerald-600 rounded flex-shrink-0 flex items-center justify-center font-bold text-[10px]">
                ✓
              </div>
              <span className="leading-relaxed">{str}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
