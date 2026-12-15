import { useState } from "react";
import { 
  GraduationCap, 
  Layers, 
  HelpCircle, 
  CheckCircle, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Flame, 
  Code, 
  MessageSquare, 
  KeyRound,
  ExternalLink,
  BookOpen
} from "lucide-react";
import { ResumeData } from "../types";
import { initialInterviewPrep } from "../data/interviewPrepData";

interface InterviewPrepViewerProps {
  resume: ResumeData;
}

export function InterviewPrepViewer({ resume }: InterviewPrepViewerProps) {
  const prepData = initialInterviewPrep[resume.id] || initialInterviewPrep["backend-engineer"];
  const [expandedTechQ, setExpandedTechQ] = useState<Record<string, boolean>>({
    "be-q1": true,
    "fe-q1": true,
    "fs-q1": true,
    "do-q1": true
  });
  const [expandedStar, setExpandedStar] = useState<Record<string, boolean>>({
    "be-b1": true,
    "fe-b1": true,
    "fs-b1": true,
    "do-b1": true
  });

  const toggleTechQ = (id: string) => {
    setExpandedTechQ(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleStar = (id: string) => {
    setExpandedStar(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                Technical Interview Mastery
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs font-semibold text-slate-600">{resume.targetRole}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Specialized Interview Prep & Cheat-Sheet
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Curated technical Q&A, system design walkthroughs, and behavioral STAR stories tailored for this track.
            </p>
          </div>
        </div>
      </div>

      {/* 10-Minute Pre-Interview Cheat Sheet */}
      <div className="bg-slate-900 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-bold text-white tracking-tight">
            10-Minute Pre-Call Technical Cheat-Sheet
          </h3>
        </div>
        <p className="text-xs text-slate-300 mb-4">
          Quick-fire concepts and architectural principles to review right before speaking with the hiring manager or technical interviewer:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {prepData.quickReviewCheatSheet.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 p-3 bg-white/10 rounded-lg border border-white/10 text-xs text-slate-200 leading-relaxed font-mono">
              <span className="text-amber-400 font-bold">⚡</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture & System Design Deep-Dive */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-5 h-5 text-indigo-600" />
          <h3 className="text-base font-bold text-slate-900">
            System Design & Architecture Deep-Dive
          </h3>
        </div>
        <h4 className="text-sm font-bold text-indigo-900 mb-1">
          {prepData.architectureDeepDive.topic}
        </h4>
        <p className="text-xs text-slate-600 mb-4 leading-relaxed">
          {prepData.architectureDeepDive.summary}
        </p>

        {/* Step-by-Step Architecture Flow */}
        <div className="space-y-2 mb-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
            Architectural Sequence:
          </div>
          {prepData.architectureDeepDive.steps.map((step, sIdx) => (
            <div key={sIdx} className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-800 leading-relaxed">
              {step}
            </div>
          ))}
        </div>

        {/* Key Tradeoffs */}
        <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
          <div className="text-xs font-bold text-amber-900 mb-1.5 flex items-center gap-1.5">
            <KeyRound className="w-4 h-4 text-amber-700" />
            <span>Engineering Tradeoffs & Discussion Points</span>
          </div>
          <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-amber-800">
            {prepData.architectureDeepDive.tradeoffs.map((t, tIdx) => (
              <li key={tIdx} className="leading-relaxed">{t}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Technical & Coding Questions */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">
              Core Technical Questions & Model Answers
            </h3>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {prepData.technicalQuestions.length} High-Frequency Questions
          </span>
        </div>

        <div className="space-y-3">
          {prepData.technicalQuestions.map((q) => {
            const isExpanded = !!expandedTechQ[q.id];
            return (
              <div key={q.id} className="border border-slate-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleTechQ(q.id)}
                  className="w-full p-4 bg-slate-50/70 hover:bg-slate-100/80 flex items-center justify-between gap-3 text-left transition"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white border border-slate-200 text-slate-700">
                      {q.difficulty}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {q.question}
                    </span>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />}
                </button>

                {isExpanded && (
                  <div className="p-4 bg-white border-t border-slate-200 space-y-3 text-xs sm:text-sm">
                    {/* Concise Summary Answer */}
                    <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200/80 text-emerald-900 text-xs font-medium leading-relaxed">
                      <span className="font-bold">Elevator Pitch (30s): </span>
                      {q.conciseAnswer}
                    </div>

                    {/* In-Depth Explanation */}
                    <div className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                      <span className="font-bold text-slate-900 block mb-1">Deep Explanation:</span>
                      {q.deepExplanation}
                    </div>

                    {/* Keywords to hit */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-400 mr-1">Key Buzzwords:</span>
                      {q.keyKeywords.map((k, ki) => (
                        <span key={ki} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px] font-mono">
                          {k}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Behavioral STAR Stories */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-indigo-600" />
          <h3 className="text-base font-bold text-slate-900">
            Behavioral STAR Framework (Anchored in Real Experience)
          </h3>
        </div>

        <div className="space-y-4">
          {prepData.behavioralQuestions.map((b) => {
            const isExpanded = !!expandedStar[b.id];
            return (
              <div key={b.id} className="border border-slate-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleStar(b.id)}
                  className="w-full p-4 bg-slate-50/70 hover:bg-slate-100/80 flex items-center justify-between gap-3 text-left transition"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      {b.competency}
                    </span>
                    <div className="text-xs sm:text-sm font-bold text-slate-900 mt-1">
                      "{b.question}"
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />}
                </button>

                {isExpanded && (
                  <div className="p-4 bg-white border-t border-slate-200 space-y-3 text-xs sm:text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="font-bold text-slate-900 block mb-0.5">S — Situation:</span>
                        <p className="text-slate-700 leading-relaxed">{b.starStory.situation}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                        <span className="font-bold text-slate-900 block mb-0.5">T — Task:</span>
                        <p className="text-slate-700 leading-relaxed">{b.starStory.task}</p>
                      </div>
                      <div className="p-3 bg-indigo-50/50 rounded-lg border border-indigo-200 sm:col-span-2">
                        <span className="font-bold text-indigo-950 block mb-0.5">A — Action Taken (What YOU Did):</span>
                        <p className="text-slate-800 leading-relaxed">{b.starStory.action}</p>
                      </div>
                      <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 sm:col-span-2">
                        <span className="font-bold text-emerald-950 block mb-0.5">R — Measurable Result:</span>
                        <p className="text-emerald-900 font-medium leading-relaxed">{b.starStory.result}</p>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-500 italic pt-1">
                      💡 <strong>Interviewer's Evaluation Lens: </strong>{b.interviewerInsight}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Questions to Ask Interviewer */}
      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>High-Impact Questions to Ask Your Interviewer</span>
        </h3>
        <div className="space-y-2 text-xs text-slate-800">
          {prepData.questionsToAskInterviewer.map((q, idx) => (
            <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-start gap-2">
              <span className="font-bold text-indigo-600">{idx + 1}.</span>
              <span className="leading-relaxed font-medium">{q}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
