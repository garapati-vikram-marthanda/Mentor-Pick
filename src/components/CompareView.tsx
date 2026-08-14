import React from 'react';
import { Mentor, ActiveTab } from '../types';
import {
  Award,
  Star,
  ArrowRight,
  Handshake,
  Plus,
  X,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface CompareViewProps {
  allMentors: Mentor[];
  comparedMentorIds: string[];
  onRemoveFromCompare: (mentorId: string) => void;
  onAddMoreMentors: () => void;
  onRequestMentorship: (mentor: Mentor) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  allMentors,
  comparedMentorIds,
  onRemoveFromCompare,
  onAddMoreMentors,
  onRequestMentorship,
  setActiveTab,
}) => {
  // If no mentors or custom selected, use selected ones or fallback to default top 3 (Rahul, Ananya, Arjun)
  const defaultCompareIds = ['dr-rahul-sharma', 'dr-ananya-rao', 'arjun-mehta'];
  const activeIds = comparedMentorIds.length > 0 ? comparedMentorIds : defaultCompareIds;
  const mentorsToCompare = activeIds
    .map((id) => allMentors.find((m) => m.id === id))
    .filter((m): m is Mentor => !!m);

  return (
    <main className="flex-grow w-full px-4 sm:px-8 md:px-12 max-w-[1280px] mx-auto py-10 md:py-12 bg-[#F4F1EA]">
      {/* Header */}
      <header className="mb-10 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5] text-[#1A1A1A] text-[11px] uppercase tracking-widest font-semibold mb-3 border border-[#E2DED4]">
          <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
          Side-by-Side Evaluation Matrix
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-[#1A1A1A] mb-3">
          Compare Faculty & Mentors
        </h1>
        <p className="text-sm sm:text-base text-[#5C5850] max-w-3xl leading-relaxed font-sans">
          Analyze scholarly domain expertise, faculty appointments, and research compatibility to find the ideal match for your academic trajectory.
        </p>

        <div className="mt-4 flex items-center justify-center md:justify-start gap-3">
          <button
            onClick={onAddMoreMentors}
            className="px-4 py-2 bg-[#FFFFFF] border border-[#E2DED4] hover:border-[#1A1A1A] text-[#1A1A1A] text-xs uppercase tracking-wider font-semibold rounded-md flex items-center gap-1.5 shadow-2xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add / Change Faculty
          </button>
          <span className="text-xs text-[#8C877D] font-serif">
            Comparing {mentorsToCompare.length} faculty member{mentorsToCompare.length > 1 ? 's' : ''}
          </span>
        </div>
      </header>

      {/* Comparison Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 overflow-x-auto pb-6">
        {/* Row Headers (Hidden on Mobile, First column on Desktop) */}
        <div className="hidden md:flex flex-col space-y-4 pt-[285px]">
          <div className="h-16 flex items-center text-[11px] font-bold uppercase tracking-widest text-[#5C5850] border-b border-[#E2DED4]">
            Overall Alignment
          </div>
          <div className="h-16 flex items-center text-[11px] font-bold uppercase tracking-widest text-[#5C5850] border-b border-[#E2DED4]">
            Faculty Experience
          </div>
          <div className="h-16 flex items-center text-[11px] font-bold uppercase tracking-widest text-[#5C5850] border-b border-[#E2DED4]">
            Machine Learning
          </div>
          <div className="h-16 flex items-center text-[11px] font-bold uppercase tracking-widest text-[#5C5850] border-b border-[#E2DED4]">
            Data Structures
          </div>
          <div className="h-16 flex items-center text-[11px] font-bold uppercase tracking-widest text-[#5C5850] border-b border-[#E2DED4]">
            Scholars Mentored
          </div>
          <div className="h-16 flex items-center text-[11px] font-bold uppercase tracking-widest text-[#5C5850] border-b border-[#E2DED4]">
            Peer Rating
          </div>
          <div className="h-16 flex items-center text-[11px] font-bold uppercase tracking-widest text-[#5C5850] border-b border-[#E2DED4]">
            Office Availability
          </div>
        </div>

        {/* Mentor Columns */}
        {mentorsToCompare.map((mentor, index) => {
          const isMasterMatch = mentor.id === 'dr-rahul-sharma' || (mentor.isMasterStatus && index === 0);

          return (
            <div
              key={mentor.id}
              className={`flex flex-col bg-[#FFFFFF] border ${
                isMasterMatch ? 'border-[#1A1A1A] ring-1 ring-[#1A1A1A]' : 'border-[#E2DED4]'
              } rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 relative group`}
            >
              {/* Master Status Indicator */}
              {isMasterMatch && (
                <div className="absolute top-4 left-4 bg-[#1A1A1A] text-[#F4F1EA] px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold flex items-center gap-1 z-10 shadow-xs">
                  <Award className="w-3.5 h-3.5 fill-[#C29B38] text-[#C29B38]" />
                  <span>Master Match</span>
                </div>
              )}

              {/* Remove button if custom comparing */}
              {comparedMentorIds.length > 0 && (
                <button
                  onClick={() => onRemoveFromCompare(mentor.id)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-[#FAF8F5] hover:bg-[#EFECE4] text-[#8C877D] hover:text-[#B84A39] z-20 transition-colors shadow-2xs border border-[#E2DED4]"
                  title="Remove from comparison"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Profile Header */}
              <div className="p-6 flex flex-col items-center bg-[#FAF8F5] relative border-b border-[#E2DED4]">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-[#E2DED4] mb-4 relative shadow-xs">
                  <img
                    src={mentor.avatarUrl}
                    alt={mentor.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {/* Match Score Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-xs">
                    <span className="text-2xl font-serif font-bold text-[#F4F1EA]">
                      {mentor.matchScore}%
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-serif font-bold text-[#1A1A1A] text-center">
                  {mentor.name}
                </h3>
                <p className="text-xs text-[#5C5850] text-center mt-1 font-sans">
                  {mentor.title}
                </p>
                <p className="text-[11px] text-[#8C877D] text-center font-serif italic">
                  {mentor.organization}
                </p>
              </div>

              {/* Metrics Rows */}
              <div className="flex flex-col px-6 pb-6 space-y-4 flex-grow bg-[#FFFFFF]">
                {/* Overall Match */}
                <div className="h-auto md:h-16 flex flex-col md:flex-row md:items-center justify-between border-b border-[#E2DED4] py-3 md:py-0">
                  <span className="md:hidden text-[#8C877D] text-xs uppercase font-semibold mb-1">
                    Overall Match
                  </span>
                  <div className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A]">
                    {mentor.matchScore}%
                  </div>
                </div>

                {/* Experience */}
                <div className="h-auto md:h-16 flex flex-col md:flex-row md:items-center justify-between border-b border-[#E2DED4] py-3 md:py-0">
                  <span className="md:hidden text-[#8C877D] text-xs uppercase font-semibold mb-1">
                    Experience
                  </span>
                  <div className="text-xs sm:text-sm font-sans font-medium text-[#1A1A1A]">
                    {mentor.experienceYears} Years
                  </div>
                </div>

                {/* Machine Learning */}
                <div className="h-auto md:h-16 flex flex-col md:flex-row md:items-center justify-between border-b border-[#E2DED4] py-3 md:py-0">
                  <span className="md:hidden text-[#8C877D] text-xs uppercase font-semibold mb-1">
                    Machine Learning
                  </span>
                  <div>
                    {mentor.machineLearningLevel === 'Master' ? (
                      <div className="flex items-center gap-1.5 bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E2DED4]">
                        <Award className="w-3.5 h-3.5 text-[#C29B38] fill-[#C29B38]" />
                        <span className="text-xs font-serif font-bold text-[#1A1A1A]">Master</span>
                      </div>
                    ) : (
                      <span className="text-xs font-sans font-medium text-[#1A1A1A]">
                        {mentor.machineLearningLevel}
                      </span>
                    )}
                  </div>
                </div>

                {/* Data Structures */}
                <div className="h-auto md:h-16 flex flex-col md:flex-row md:items-center justify-between border-b border-[#E2DED4] py-3 md:py-0">
                  <span className="md:hidden text-[#8C877D] text-xs uppercase font-semibold mb-1">
                    Data Structures
                  </span>
                  <div>
                    {mentor.dataStructuresLevel === 'Master' ? (
                      <div className="flex items-center gap-1.5 bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E2DED4]">
                        <Award className="w-3.5 h-3.5 text-[#C29B38] fill-[#C29B38]" />
                        <span className="text-xs font-serif font-bold text-[#1A1A1A]">Master</span>
                      </div>
                    ) : (
                      <span className="text-xs font-sans font-medium text-[#1A1A1A]">
                        {mentor.dataStructuresLevel}
                      </span>
                    )}
                  </div>
                </div>

                {/* Mentored Students */}
                <div className="h-auto md:h-16 flex flex-col md:flex-row md:items-center justify-between border-b border-[#E2DED4] py-3 md:py-0">
                  <span className="md:hidden text-[#8C877D] text-xs uppercase font-semibold mb-1">
                    Mentored Students
                  </span>
                  <div className="text-xs sm:text-sm font-sans font-medium text-[#1A1A1A]">
                    {mentor.studentsMentored} Scholars
                  </div>
                </div>

                {/* Rating */}
                <div className="h-auto md:h-16 flex flex-col md:flex-row md:items-center justify-between border-b border-[#E2DED4] py-3 md:py-0">
                  <span className="md:hidden text-[#8C877D] text-xs uppercase font-semibold mb-1">
                    Rating
                  </span>
                  <div className="flex items-center gap-1 text-[#1A1A1A]">
                    <Star className="w-4 h-4 text-[#C29B38] fill-[#C29B38]" />
                    <span className="text-xs sm:text-sm font-sans font-bold">{mentor.rating}</span>
                  </div>
                </div>

                {/* Availability */}
                <div className="h-auto md:h-16 flex flex-col md:flex-row md:items-center justify-between py-3 md:py-0">
                  <span className="md:hidden text-[#8C877D] text-xs uppercase font-semibold mb-1">
                    Availability
                  </span>
                  <div
                    className={`flex items-center gap-1.5 text-xs font-sans font-medium ${
                      mentor.availability === 'High'
                        ? 'text-[#203A2B]'
                        : mentor.availability === 'Medium'
                        ? 'text-[#7D5A18]'
                        : 'text-[#B84A39]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        mentor.availability === 'High'
                          ? 'bg-[#203A2B]'
                          : mentor.availability === 'Medium'
                          ? 'bg-[#C29B38]'
                          : 'bg-[#B84A39]'
                      }`}
                    ></span>
                    <span>{mentor.availability}</span>
                  </div>
                </div>
              </div>

              {/* Action Button Footer */}
              <div className="p-6 mt-auto bg-[#FAF8F5] border-t border-[#E2DED4]">
                <button
                  onClick={() => onRequestMentorship(mentor)}
                  className="w-full py-2.5 rounded-md text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] shadow-xs"
                >
                  <span>Request Mentorship</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};
