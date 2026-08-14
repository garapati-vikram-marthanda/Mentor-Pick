import React, { useState, useRef } from 'react';
import { ActiveTab, ExtractedSkill } from '../types';
import { SAMPLE_RESUME_PRESETS } from '../data/mentors';
import {
  UploadCloud,
  FileText,
  Sparkles,
  RotateCcw,
  Plus,
  X,
  CheckCircle2,
  ArrowRight,
  Cpu,
  FileCode2,
} from 'lucide-react';

interface SkillAnalysisViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  extractedSkills: ExtractedSkill[];
  setExtractedSkills: React.Dispatch<React.SetStateAction<ExtractedSkill[]>>;
  profileMatchScore: number;
  setProfileMatchScore: (score: number) => void;
  initialOpenManual?: boolean;
}

export const SkillAnalysisView: React.FC<SkillAnalysisViewProps> = ({
  setActiveTab,
  extractedSkills,
  setExtractedSkills,
  profileMatchScore,
  setProfileMatchScore,
  initialOpenManual = false,
}) => {
  // 'upload' | 'processing' | 'results'
  const [analysisState, setAnalysisState] = useState<'upload' | 'processing' | 'results'>('upload');
  const [progress, setProgress] = useState(0);
  const [newSkillText, setNewSkillText] = useState('');
  const [rawTextMode, setRawTextMode] = useState(initialOpenManual);
  const [rawTextValue, setRawTextValue] = useState(SAMPLE_RESUME_PRESETS[0].text);
  const [activeFileName, setActiveFileName] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startAnalysis = (customSkills?: ExtractedSkill[], customScore?: number, fileName?: string) => {
    setActiveFileName(fileName || 'resume_sophia_patel_stanford.pdf');
    setAnalysisState('processing');
    setProgress(0);

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 18) + 12;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          if (customSkills) setExtractedSkills(customSkills);
          if (customScore) setProfileMatchScore(customScore);
          setAnalysisState('results');
        }, 500);
      } else {
        setProgress(current);
      }
    }, 180);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      startAnalysis(undefined, undefined, file.name);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      startAnalysis(undefined, undefined, file.name);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillText.trim()) return;

    const newSkill: ExtractedSkill = {
      id: Date.now().toString(),
      name: newSkillText.trim(),
      category: 'Machine Learning',
      verified: true,
      confidence: 90,
    };

    setExtractedSkills((prev) => [...prev, newSkill]);
    setNewSkillText('');
    setProfileMatchScore(Math.min(99, profileMatchScore + 2));
  };

  const handleRemoveSkill = (id: string) => {
    setExtractedSkills((prev) => prev.filter((s) => s.id !== id));
  };

  const handleReset = () => {
    if (fileInputRef.current) fileInputRef.current.value = '';
    setAnalysisState('upload');
    setProgress(0);
  };

  return (
    <main className="flex-grow flex flex-col items-center justify-center px-4 sm:px-8 md:px-12 py-12 max-w-[1280px] mx-auto w-full">
      {/* Header */}
      <div className="text-center mb-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5] text-[#1A1A1A] text-[11px] uppercase tracking-widest font-semibold mb-3 border border-[#E2DED4]">
          <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
          Semantic Competency Extractor
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-normal tracking-tight text-[#1A1A1A] mb-3">
          Analyze Your <span className="italic">Expertise</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#5C5850] leading-relaxed font-sans">
          Upload your resume, portfolio, or curriculum vitae. Our semantic engine parses your core competencies to match you with elite academic mentors.
        </p>
      </div>

      {/* Main Interactive Card */}
      <div className="w-full max-w-4xl relative bg-[#FFFFFF] rounded-xl shadow-xs border border-[#E2DED4] overflow-hidden transition-all duration-300 min-h-[480px]">
        
        {/* STATE 1: UPLOAD */}
        {analysisState === 'upload' && (
          <div className="p-6 sm:p-10 flex flex-col">
            {/* Mode Switcher */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <button
                onClick={() => setRawTextMode(false)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-md transition-colors flex items-center gap-2 ${
                  !rawTextMode
                    ? 'bg-[#1A1A1A] text-[#F4F1EA] shadow-xs'
                    : 'bg-[#FAF8F5] text-[#5C5850] border border-[#E2DED4] hover:bg-[#EFECE4]'
                }`}
              >
                <FileText className="w-4 h-4" />
                Upload Document
              </button>
              <button
                onClick={() => setRawTextMode(true)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-md transition-colors flex items-center gap-2 ${
                  rawTextMode
                    ? 'bg-[#1A1A1A] text-[#F4F1EA] shadow-xs'
                    : 'bg-[#FAF8F5] text-[#5C5850] border border-[#E2DED4] hover:bg-[#EFECE4]'
                }`}
              >
                <FileCode2 className="w-4 h-4" />
                Paste Text / SOP
              </button>
            </div>

            {!rawTextMode ? (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`flex flex-col items-center justify-center min-h-[280px] sm:min-h-[320px] border-2 border-dashed rounded-xl transition-all cursor-pointer group p-8 text-center ${
                  dragOver
                    ? 'border-[#1A1A1A] bg-[#FAF8F5] scale-[0.99]'
                    : 'border-[#D8D3C5] bg-[#FAF8F5] hover:border-[#1A1A1A] hover:bg-[#FFFFFF]'
                }`}
                id="state-upload-dropzone"
              >
                <div className="w-16 h-16 sm:w-18 sm:h-18 bg-[#FFFFFF] border border-[#E2DED4] text-[#1A1A1A] rounded-full flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-2xs">
                  <UploadCloud className="w-8 h-8 sm:w-9 sm:h-9 text-[#1A1A1A]" />
                </div>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-[#1A1A1A] mb-1">
                  Drag & Drop your dossier or thesis here
                </h3>
                <p className="text-xs text-[#5C5850] mb-4 font-sans">
                  or <span className="text-[#B84A39] font-semibold underline underline-offset-2">Browse Files</span>
                </p>
                <p className="text-[11px] text-[#8C877D] uppercase tracking-wider font-medium">
                  Supports PDF, DOCX, TXT, CSV (Max 10MB)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt,.csv"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-input-element"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5C5850]">
                  Paste Resume Content, Research Summary, or Learning Goals:
                </label>
                <textarea
                  rows={7}
                  value={rawTextValue}
                  onChange={(e) => setRawTextValue(e.target.value)}
                  placeholder="Paste your resume text, coursework, GitHub repos, or thesis abstract..."
                  className="w-full p-4 bg-[#FAF8F5] border border-[#E2DED4] rounded-lg text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] resize-none font-mono"
                />
                <div className="flex justify-end">
                  <button
                    onClick={() => startAnalysis(undefined, 96, 'custom_text_profile.txt')}
                    className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] rounded-md font-medium text-xs uppercase tracking-wider flex items-center gap-2 shadow-xs transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-[#EAE6DC]" />
                    Extract Competencies
                  </button>
                </div>
              </div>
            )}

            {/* Quick Presets for Easy Evaluation */}
            <div className="mt-8 pt-6 border-t border-[#E2DED4]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C877D]">
                  Or instant test with sample academic dossiers:
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SAMPLE_RESUME_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => startAnalysis(preset.extracted, preset.matchScore, `${preset.title.toLowerCase().replace(/\s+/g, '_')}.pdf`)}
                    className="p-3 bg-[#FAF8F5] hover:bg-[#FFFFFF] border border-[#E2DED4] hover:border-[#1A1A1A] rounded-lg text-left transition-colors flex items-start gap-3 group"
                  >
                    <div className="p-2 bg-white rounded border border-[#E2DED4] group-hover:border-[#1A1A1A] shrink-0 mt-0.5">
                      <FileText className="w-4 h-4 text-[#1A1A1A]" />
                    </div>
                    <div>
                      <p className="text-xs font-serif font-bold text-[#1A1A1A] group-hover:text-[#B84A39]">
                        {preset.title}
                      </p>
                      <p className="text-[11px] text-[#5C5850] mt-0.5 line-clamp-1 font-sans">
                        {preset.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STATE 2: PROCESSING */}
        {analysisState === 'processing' && (
          <div className="p-12 flex flex-col items-center justify-center min-h-[460px] relative bg-[#FAF8F5]">
            <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
              {/* Spinner */}
              <svg className="animate-spin text-[#1A1A1A] w-20 h-20 relative z-10" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"></circle>
                <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <Cpu className="w-8 h-8 text-[#1A1A1A] absolute z-20" />
            </div>

            <h3 className="text-2xl font-serif font-normal text-[#1A1A1A] mb-2">
              Analyzing your academic profile...
            </h3>
            <p className="text-xs text-[#5C5850] text-center max-w-md font-sans">
              Parsing {activeFileName || 'document'} for ML architectures, frameworks, and publications...
            </p>

            {/* Progress Bar */}
            <div className="w-full max-w-md h-1.5 bg-[#E2DED4] rounded-full mt-8 overflow-hidden">
              <div
                className="h-full bg-[#1A1A1A] rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="text-xs font-serif font-bold text-[#1A1A1A] mt-2">{progress}%</span>
          </div>
        )}

        {/* STATE 3: RESULTS */}
        {analysisState === 'results' && (
          <div className="p-6 sm:p-10 flex flex-col min-h-[460px]">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-[#E2DED4] pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A] flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#B84A39]" />
                  Extracted Expertise & Dossier
                </h2>
                <p className="text-xs text-[#5C5850] mt-0.5 font-sans">
                  Review and refine your skills before proceeding to matched academic mentors.
                </p>
              </div>
              <button
                onClick={handleReset}
                className="text-xs uppercase tracking-wider font-semibold text-[#5C5850] hover:text-black flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2DED4] hover:bg-[#FAF8F5] w-fit"
                id="btn-reupload"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Re-upload
              </button>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
              {/* Left 2 Cols: Competencies */}
              <div className="md:col-span-2 bg-[#FAF8F5] rounded-lg p-5 sm:p-6 border border-[#E2DED4] relative overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-[#E2DED4] pb-2">
                    <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#5C5850]">
                      Technical Competencies ({extractedSkills.length})
                    </h3>
                    <span className="text-[11px] text-[#203A2B] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#203A2B]" /> Verified Matchable
                    </span>
                  </div>

                  {/* Skill Chips */}
                  <div className="flex flex-wrap gap-2.5" id="skill-chips-container">
                    {extractedSkills.map((skill) => (
                      <div
                        key={skill.id}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans font-medium border transition-all ${
                          skill.verified
                            ? 'bg-[#EFECE4] text-[#1A1A1A] border-[#D8D3C5]'
                            : 'bg-[#FFFFFF] text-[#5C5850] border-[#E2DED4]'
                        }`}
                      >
                        <span>{skill.name}</span>
                        {skill.verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#203A2B]" />
                        )}
                        <button
                          onClick={() => handleRemoveSkill(skill.id)}
                          className="opacity-50 hover:opacity-100 hover:text-[#B84A39] transition-opacity ml-1"
                          title="Remove skill"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Manual Skill Input */}
                <form onSubmit={handleAddSkill} className="mt-6 pt-4 border-t border-[#E2DED4] border-dashed">
                  <div className="flex gap-2">
                    <div className="relative flex-grow">
                      <Plus className="w-4 h-4 text-[#8C877D] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Add a missing research skill (e.g., JAX, RLHF, Diffusion)..."
                        value={newSkillText}
                        onChange={(e) => setNewSkillText(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-[#FFFFFF] border border-[#E2DED4] rounded-md text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#1A1A1A] text-[#F4F1EA] hover:bg-[#333333] text-xs uppercase tracking-wider font-semibold rounded-md transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </form>
              </div>

              {/* Right Col: Match Profile Score */}
              <div className="bg-[#FAF8F5] rounded-lg p-5 sm:p-6 border border-[#E2DED4] flex flex-col items-center justify-between text-center">
                <div className="w-full">
                  <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#5C5850] border-b border-[#E2DED4] pb-2 text-left">
                    Dossier Alignment
                  </h3>

                  <div className="flex items-center justify-center py-6">
                    <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-[#E2DED4]"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        />
                        <path
                          className="text-[#1A1A1A]"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          fill="none"
                          stroke="currentColor"
                          strokeDasharray={`${profileMatchScore}, 100`}
                          strokeLinecap="round"
                          strokeWidth="2.5"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-serif font-bold text-[#1A1A1A] tracking-tight">
                          {profileMatchScore}
                          <span className="text-base font-normal font-sans">%</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#5C5850] leading-relaxed font-sans">
                    Extracted competencies align strongly with verified faculty archives.
                  </p>
                </div>

                <div className="w-full pt-4 mt-2 border-t border-[#E2DED4]">
                  <span className="text-[11px] font-serif font-bold uppercase tracking-wider text-[#1A1A1A] block">
                    12 Faculty Members Available
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Footer Action */}
            <div className="mt-8 pt-4 border-t border-[#E2DED4] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#737068]">
                Indexing Research Labs at Stanford, MIT, Berkeley, and Google DeepMind
              </span>
              <button
                onClick={() => setActiveTab('find-mentors')}
                className="w-full sm:w-auto bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] px-8 py-3.5 rounded-md font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs transition-all group"
                id="btn-find-my-mentors"
              >
                <span>Find My Mentors</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
