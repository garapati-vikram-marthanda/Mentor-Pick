import React from 'react';
import { ExtractedSkill, ActiveTab } from '../types';
import { USER_PROFILE } from '../data/mentors';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Github,
  Linkedin,
} from 'lucide-react';

interface MyProfileViewProps {
  extractedSkills: ExtractedSkill[];
  setActiveTab: (tab: ActiveTab) => void;
}

export const MyProfileView: React.FC<MyProfileViewProps> = ({
  extractedSkills,
  setActiveTab,
}) => {
  return (
    <main className="flex-grow w-full px-4 sm:px-8 md:px-12 max-w-[1280px] mx-auto py-10 md:py-12 bg-[#F4F1EA]">
      {/* Header Profile Card */}
      <div className="bg-[#FFFFFF] rounded-xl border border-[#E2DED4] shadow-xs p-6 sm:p-8 mb-8 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#E2DED4] shrink-0 shadow-xs">
            <img
              src={USER_PROFILE.avatarUrl}
              alt={USER_PROFILE.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1A1A]">
                {USER_PROFILE.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#1A1A1A] text-[#F4F1EA] text-[10px] uppercase tracking-wider font-bold">
                Graduate Mentee Dossier
              </span>
            </div>
            <p className="text-xs sm:text-sm font-sans text-[#5C5850] mt-1">
              {USER_PROFILE.role} • <span className="font-serif italic">{USER_PROFILE.university}</span>
            </p>
            <p className="text-xs text-[#8C877D] mt-1 font-sans">{USER_PROFILE.location}</p>

            <p className="text-xs sm:text-sm text-[#1A1A1A] font-serif leading-relaxed mt-4 max-w-2xl">
              {USER_PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-4">
              <button
                onClick={() => setActiveTab('skill-analysis')}
                className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] text-xs uppercase tracking-wider font-semibold rounded-md shadow-xs transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
                Update Skills & Resume
              </button>
              <button
                onClick={() => setActiveTab('find-mentors')}
                className="px-4 py-2 bg-[#FAF8F5] border border-[#E2DED4] text-[#1A1A1A] hover:bg-[#EFECE4] text-xs uppercase tracking-wider font-semibold rounded-md transition-colors"
              >
                View Matches (12)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Skills & Academic Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Extracted Verified Competencies (7 cols) */}
        <div className="md:col-span-7 space-y-6">
          <div className="bg-[#FFFFFF] rounded-xl border border-[#E2DED4] p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#E2DED4]">
              <h2 className="text-base font-serif font-bold text-[#1A1A1A] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#B84A39]" />
                Verified Competency Profile ({extractedSkills.length})
              </h2>
              <button
                onClick={() => setActiveTab('skill-analysis')}
                className="text-xs text-[#1A1A1A] font-serif font-semibold hover:underline"
              >
                Edit
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {extractedSkills.map((skill) => (
                <div
                  key={skill.id}
                  className="p-3 bg-[#FAF8F5] border border-[#E2DED4] rounded-md flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-serif font-bold text-[#1A1A1A]">{skill.name}</p>
                    <p className="text-[10px] text-[#8C877D] font-sans">{skill.category}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-sans font-medium text-[#203A2B]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{skill.confidence}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Projects */}
          <div className="bg-[#FFFFFF] rounded-xl border border-[#E2DED4] p-6 shadow-xs">
            <h2 className="text-base font-serif font-bold text-[#1A1A1A] mb-4 pb-2 border-b border-[#E2DED4] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#1A1A1A]" />
              Active Research & Coursework Projects
            </h2>

            <div className="space-y-4 font-sans">
              <div className="p-3.5 bg-[#FAF8F5] border border-[#E2DED4] rounded-md">
                <h4 className="text-xs font-serif font-bold text-[#1A1A1A]">
                  Sparse Autoencoder Representations for Vision Transformers
                </h4>
                <p className="text-xs text-[#5C5850] mt-1 leading-relaxed">
                  Evaluating dictionary learning and feature disentanglement across multi-modal vision encoders (CLIP / SigLIP).
                </p>
                <div className="flex gap-2 mt-2">
                  <span className="text-[10px] bg-[#FFFFFF] border border-[#E2DED4] px-2 py-0.5 rounded font-mono text-[#1A1A1A]">
                    PyTorch
                  </span>
                  <span className="text-[10px] bg-[#FFFFFF] border border-[#E2DED4] px-2 py-0.5 rounded font-mono text-[#1A1A1A]">
                    HuggingFace
                  </span>
                  <span className="text-[10px] bg-[#FFFFFF] border border-[#E2DED4] px-2 py-0.5 rounded font-mono text-[#1A1A1A]">
                    CUDA
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-[#FAF8F5] border border-[#E2DED4] rounded-md">
                <h4 className="text-xs font-serif font-bold text-[#1A1A1A]">
                  Distributed LLM Fine-Tuning Pipeline
                </h4>
                <p className="text-xs text-[#5C5850] mt-1 leading-relaxed">
                  Architecting low-latency LoRA adapters and quantized model inference across cluster nodes.
                </p>
                <div className="flex gap-2 mt-2">
                  <span className="text-[10px] bg-[#FFFFFF] border border-[#E2DED4] px-2 py-0.5 rounded font-mono text-[#1A1A1A]">
                    DeepSpeed
                  </span>
                  <span className="text-[10px] bg-[#FFFFFF] border border-[#E2DED4] px-2 py-0.5 rounded font-mono text-[#1A1A1A]">
                    FastAPI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Goals & Institution Info (5 cols) */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-[#FFFFFF] rounded-xl border border-[#E2DED4] p-6 shadow-xs">
            <h2 className="text-base font-serif font-bold text-[#1A1A1A] mb-4 pb-2 border-b border-[#E2DED4] flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#1A1A1A]" />
              Academic Trajectory
            </h2>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <span className="text-[#8C877D] uppercase font-bold text-[10px] tracking-widest block">
                  Degree Program
                </span>
                <span className="text-sm font-serif font-semibold text-[#1A1A1A]">
                  M.S. in Computer Science (AI Track)
                </span>
                <span className="text-[#5C5850] block mt-0.5">
                  Stanford University, Expected June 2027
                </span>
              </div>

              <div>
                <span className="text-[#8C877D] uppercase font-bold text-[10px] tracking-widest block">
                  Primary Mentor Target
                </span>
                <span className="text-sm font-serif font-semibold text-[#1A1A1A]">
                  Dr. Rahul Sharma (Google AI Research)
                </span>
              </div>

              <div>
                <span className="text-[#8C877D] uppercase font-bold text-[10px] tracking-widest block">
                  Target Career Outcome
                </span>
                <span className="text-sm font-serif font-semibold text-[#1A1A1A]">
                  AI Research Scientist / Ph.D. Fellow
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#FAF8F5] rounded-xl border border-[#E2DED4] p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#EAE6DC] text-[#1A1A1A] flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-[#C29B38]" />
            </div>
            <h3 className="text-sm font-serif font-bold text-[#1A1A1A]">Need Guidance on Your Thesis?</h3>
            <p className="text-xs text-[#5C5850] mt-1 mb-4 leading-relaxed font-sans">
              MentorMatch partners with leading industry labs to provide 1:1 faculty review.
            </p>
            <button
              onClick={() => setActiveTab('find-mentors')}
              className="w-full py-2.5 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] text-xs uppercase tracking-wider font-semibold rounded-md transition-colors"
            >
              Browse Faculty Mentors
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
