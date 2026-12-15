import { useState } from "react";
import { 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Send, 
  ArrowRight, 
  Copy, 
  Check, 
  RefreshCw,
  Search
} from "lucide-react";
import { ResumeData } from "../types";

interface AtsMatcherModalProps {
  resume: ResumeData;
  onApplyBullet?: (bullet: string) => void;
}

export function AtsMatcherModal({ resume, onApplyBullet }: AtsMatcherModalProps) {
  const [jobDescription, setJobDescription] = useState(`We are seeking a Software Engineer to join our core backend engineering team.
Requirements:
- Strong proficiency in Node.js, Express, and modern JavaScript/TypeScript.
- Experience with relational databases (MySQL/PostgreSQL), schema design, and query optimization.
- Familiarity with RESTful API design, microservices, and Docker containerization.
- Knowledge of authentication protocols (JWT, OAuth 2.0) and security best practices.
- Excellent debugging, problem-solving, and communication skills.`);
  
  const [isScanning, setIsScanning] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [copiedBulletIdx, setCopiedBulletIdx] = useState<number | null>(null);

  const handleScan = async () => {
    if (!jobDescription.trim()) return;
    setIsScanning(true);

    try {
      const res = await fetch("/api/ats-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeData: resume,
          jobDescription
        })
      });

      const data = await res.json();
      setAnalysisResult(data);
    } catch (err) {
      console.error("Scan error:", err);
    } finally {
      setIsScanning(false);
    }
  };

  const handleCopyBullet = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedBulletIdx(idx);
    setTimeout(() => setCopiedBulletIdx(null), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            Real-Time ATS Scanner
          </span>
          <span className="text-xs text-neutral-400">•</span>
          <span className="text-xs font-semibold text-neutral-600">{resume.title}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">
          Job Description Match & Keyword Optimizer
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
          Paste any job posting to calculate real-time qualification percentage, uncover missing ATS keywords, and generate Google XYZ bullet points.
        </p>
      </div>

      {/* Input Box */}
      <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-xs space-y-4">
        <div>
          <label className="block text-xs font-bold text-neutral-700 mb-1">
            Target Job Description (Paste from LinkedIn, Indeed, Greenhouse, or Workday):
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={6}
            className="w-full p-3.5 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-mono text-neutral-800 leading-relaxed focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            placeholder="Paste complete job description text here..."
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="text-xs text-neutral-500">
            Comparing against: <strong className="text-neutral-800">{resume.title}</strong>
          </div>

          <button
            onClick={handleScan}
            disabled={isScanning}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition"
          >
            <Sparkles className={`w-4 h-4 ${isScanning ? "animate-spin" : ""}`} />
            <span>{isScanning ? "Scanning ATS Match..." : "Analyze & Calculate Match"}</span>
          </button>
        </div>
      </div>

      {/* Results View */}
      {analysisResult && (
        <div className="space-y-6">
          
          {/* Match Score & Summary */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-100">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">Match Result</span>
                <h3 className="text-lg font-bold text-neutral-900">
                  Target Role Qualification Score
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-xs font-bold text-neutral-500">ATS Match Probability</div>
                  <div className="text-xs font-semibold text-emerald-700">
                    {analysisResult.matchScore >= 80 ? "High Match (Top 10%)" : "Good Baseline"}
                  </div>
                </div>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-extrabold text-2xl border-2 shadow-xs ${
                  analysisResult.matchScore >= 80 ? "text-emerald-700 bg-emerald-50 border-emerald-400" : "text-blue-700 bg-blue-50 border-blue-400"
                }`}>
                  {analysisResult.matchScore}%
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mt-4">
              {analysisResult.summary}
            </p>
          </div>

          {/* Keywords Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Matched Keywords */}
            <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <h4 className="text-sm font-bold text-neutral-900">
                  Matched ATS Keywords ({analysisResult.matchedKeywords?.length || 0})
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysisResult.matchedKeywords?.map((kw: string, i: number) => (
                  <span key={i} className="px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-md text-xs font-semibold font-mono">
                    ✓ {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing Keywords */}
            <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <h4 className="text-sm font-bold text-neutral-900">
                  Missing Keywords to Add
                </h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {analysisResult.missingKeywords?.map((kw: string, i: number) => (
                  <span key={i} className="px-2.5 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-md text-xs font-semibold font-mono">
                    + {kw}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Tailored Google XYZ Bullets */}
          {analysisResult.tailoredBulletSuggestions && (
            <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h4 className="text-sm font-bold text-neutral-900">
                  Tailored Bullet Points for this JD (Google XYZ Formula)
                </h4>
              </div>
              <p className="text-xs text-neutral-500 mb-4">
                Accomplished [X] as measured by [Y], by doing [Z]. Ready to copy into your resume.
              </p>

              <div className="space-y-3">
                {analysisResult.tailoredBulletSuggestions.map((bullet: string, idx: number) => (
                  <div key={idx} className="p-3.5 bg-neutral-50 rounded-xl border border-neutral-200 flex items-start justify-between gap-3">
                    <div className="text-xs text-neutral-800 leading-relaxed font-mono">
                      • {bullet}
                    </div>
                    <button
                      onClick={() => handleCopyBullet(bullet, idx)}
                      className="p-1.5 rounded-lg bg-white border border-neutral-200 hover:bg-neutral-100 text-neutral-700 flex-shrink-0 transition"
                      title="Copy bullet point"
                    >
                      {copiedBulletIdx === idx ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Strategic Recommendations */}
          {analysisResult.recommendations && (
            <div className="bg-white rounded-2xl p-6 border border-neutral-200 shadow-xs">
              <h4 className="text-sm font-bold text-neutral-900 mb-3">
                Strategic Recommendations for this Application
              </h4>
              <ul className="list-disc list-outside pl-4 space-y-1.5 text-xs text-neutral-700">
                {analysisResult.recommendations.map((rec: string, rIdx: number) => (
                  <li key={rIdx} className="leading-relaxed">{rec}</li>
                ))}
              </ul>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
