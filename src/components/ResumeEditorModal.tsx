import { useState } from "react";
import { 
  X, 
  Save, 
  Plus, 
  Trash2, 
  RotateCcw, 
  Check, 
  Sparkles,
  Layers,
  Briefcase,
  User,
  GraduationCap
} from "lucide-react";
import { ResumeData, ExperienceItem, ProjectItem } from "../types";

interface ResumeEditorModalProps {
  resume: ResumeData;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedResume: ResumeData) => void;
}

export function ResumeEditorModal({
  resume,
  isOpen,
  onClose,
  onSave
}: ResumeEditorModalProps) {
  if (!isOpen) return null;

  const [activeSection, setActiveSection] = useState<"personal" | "summary" | "skills" | "experience" | "projects">("personal");
  const [formData, setFormData] = useState<ResumeData>({ ...resume });

  const handleTextChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePersonalChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handleSkillChange = (category: keyof ResumeData["skills"], valueStr: string) => {
    const arr = valueStr.split(",").map(s => s.trim()).filter(Boolean);
    setFormData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: arr
      }
    }));
  };

  const handleExperienceBulletChange = (expIndex: number, bulletIndex: number, text: string) => {
    const updatedExp = [...formData.experience];
    updatedExp[expIndex].bullets[bulletIndex] = text;
    setFormData(prev => ({ ...prev, experience: updatedExp }));
  };

  const handleAddExperienceBullet = (expIndex: number) => {
    const updatedExp = [...formData.experience];
    updatedExp[expIndex].bullets.push("Engineered new high-efficiency software module, improving workflow latency by 25%.");
    setFormData(prev => ({ ...prev, experience: updatedExp }));
  };

  const handleDeleteExperienceBullet = (expIndex: number, bulletIndex: number) => {
    const updatedExp = [...formData.experience];
    updatedExp[expIndex].bullets.splice(bulletIndex, 1);
    setFormData(prev => ({ ...prev, experience: updatedExp }));
  };

  const handleProjectBulletChange = (projIndex: number, bulletIndex: number, text: string) => {
    const updatedProj = [...formData.projects];
    updatedProj[projIndex].bullets[bulletIndex] = text;
    setFormData(prev => ({ ...prev, projects: updatedProj }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto no-print">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Live Editor</span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Customize Resume: {formData.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-2 p-3 bg-slate-100/80 border-b border-slate-200 overflow-x-auto">
          {[
            { id: "personal", label: "Contact Info", icon: User },
            { id: "summary", label: "Professional Summary", icon: Briefcase },
            { id: "skills", label: "Technical Skills", icon: Layers },
            { id: "experience", label: "Experience Bullets", icon: Briefcase },
            { id: "projects", label: "Projects", icon: Layers },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  isActive
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:bg-slate-200/60"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          
          {activeSection === "personal" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.personalInfo.name}
                  onChange={(e) => handlePersonalChange("name", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Header Title</label>
                <input
                  type="text"
                  value={formData.personalInfo.title}
                  onChange={(e) => handlePersonalChange("title", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.personalInfo.email}
                  onChange={(e) => handlePersonalChange("email", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={formData.personalInfo.phone}
                  onChange={(e) => handlePersonalChange("phone", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={formData.personalInfo.location}
                  onChange={(e) => handlePersonalChange("location", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={formData.personalInfo.github}
                  onChange={(e) => handlePersonalChange("github", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeSection === "summary" && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Professional Summary (ATS Targeted)</label>
              <textarea
                rows={6}
                value={formData.summary}
                onChange={(e) => handleTextChange("summary", e.target.value)}
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 leading-relaxed focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Tip: Keep between 300-450 characters. Include role title, key tech skills, and First-Division BCA credential.
              </p>
            </div>
          )}

          {activeSection === "skills" && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Programming Languages (Comma-separated)</label>
                <input
                  type="text"
                  value={formData.skills.languages.join(", ")}
                  onChange={(e) => handleSkillChange("languages", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Frameworks & Libraries (Comma-separated)</label>
                <input
                  type="text"
                  value={formData.skills.frameworks.join(", ")}
                  onChange={(e) => handleSkillChange("frameworks", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Databases & Storage (Comma-separated)</label>
                <input
                  type="text"
                  value={formData.skills.databases.join(", ")}
                  onChange={(e) => handleSkillChange("databases", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cloud & DevOps (Comma-separated)</label>
                <input
                  type="text"
                  value={formData.skills.cloudDevops.join(", ")}
                  onChange={(e) => handleSkillChange("cloudDevops", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Methodologies & Tools (Comma-separated)</label>
                <input
                  type="text"
                  value={formData.skills.toolsAndMethodologies.join(", ")}
                  onChange={(e) => handleSkillChange("toolsAndMethodologies", e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {activeSection === "experience" && (
            <div className="space-y-6">
              {formData.experience.map((exp, eIdx) => (
                <div key={exp.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{exp.role} — {exp.company}</span>
                    <span className="text-xs text-slate-500 font-mono">{exp.period}</span>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Bullet Points (Google XYZ format)
                    </label>
                    {exp.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          value={bullet}
                          onChange={(e) => handleExperienceBulletChange(eIdx, bIdx, e.target.value)}
                          className="flex-1 p-2 bg-white border border-slate-200 rounded-lg text-xs leading-relaxed focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                        <button
                          onClick={() => handleDeleteExperienceBullet(eIdx, bIdx)}
                          className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition"
                          title="Delete bullet"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}

                    <button
                      onClick={() => handleAddExperienceBullet(eIdx)}
                      className="text-xs text-indigo-600 font-bold hover:text-indigo-800 flex items-center gap-1 mt-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Metric Bullet</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "projects" && (
            <div className="space-y-6">
              {formData.projects.map((proj, pIdx) => (
                <div key={proj.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Project Title</label>
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => {
                        const updatedProj = [...formData.projects];
                        updatedProj[pIdx].title = e.target.value;
                        setFormData(prev => ({ ...prev, projects: updatedProj }));
                      }}
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Deliverable Bullets
                    </label>
                    {proj.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2">
                        <textarea
                          rows={2}
                          value={bullet}
                          onChange={(e) => handleProjectBulletChange(pIdx, bIdx, e.target.value)}
                          className="flex-1 p-2 bg-white border border-slate-200 rounded-lg text-xs leading-relaxed focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-slate-700 hover:bg-slate-200 text-xs font-semibold transition"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition"
          >
            <Save className="w-4 h-4" />
            <span>Save & Recalculate ATS Score</span>
          </button>
        </div>

      </div>
    </div>
  );
}
