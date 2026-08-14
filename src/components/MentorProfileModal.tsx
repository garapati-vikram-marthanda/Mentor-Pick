import React from 'react';
import { Mentor } from '../types';
import {
  X,
  Award,
  BookOpen,
  Briefcase,
  Users,
  Star,
  Clock,
  CheckCircle2,
  Handshake,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

interface MentorProfileModalProps {
  mentor: Mentor | null;
  onClose: () => void;
  onRequestMentorship: (mentor: Mentor) => void;
}

export const MentorProfileModal: React.FC<MentorProfileModalProps> = ({
  mentor,
  onClose,
  onRequestMentorship,
}) => {
  if (!mentor) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFFFF] rounded-xl border border-[#E2DED4] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Header Cover & Profile */}
        <div className="relative bg-[#1A1A1A] p-6 text-[#F4F1EA] shrink-0 border-b border-[#3D3A34]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pt-2">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#E2DED4] shadow-md relative shrink-0">
              <img
                src={mentor.avatarUrl}
                alt={mentor.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center sm:text-left flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#F4F1EA] tracking-tight">
                  {mentor.name}
                </h2>
                {mentor.isMasterStatus && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C29B38] text-white text-[10px] uppercase tracking-wider font-bold shadow-xs">
                    <Award className="w-3 h-3 fill-white" />
                    Master Match
                  </span>
                )}
                {mentor.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#203A2B] text-[#F4F1EA] text-[10px] uppercase tracking-wider font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-[#D8D3C5] font-sans mt-1">
                {mentor.title} — <span className="italic">{mentor.organization}</span>
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 text-xs text-[#C5BFB2]">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-[#EAE6DC]" />
                  {mentor.experienceYears}+ Yrs Faculty Exp.
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#EAE6DC]" />
                  {mentor.studentsMentored} Scholars Mentored
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-[#C29B38] fill-[#C29B38]" />
                  {mentor.rating} Rating
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="p-6 overflow-y-auto custom-scrollbar space-y-6 flex-1 text-[#1A1A1A] bg-[#FFFFFF]">
          {/* Match compatibility Banner */}
          <div className="bg-[#FAF8F5] border border-[#E2DED4] rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-[#F4F1EA] flex items-center justify-center font-serif font-bold text-sm shrink-0">
                {mentor.matchScore}%
              </div>
              <div>
                <p className="text-xs font-serif font-bold text-[#1A1A1A]">Curated Dossier Alignment</p>
                <p className="text-[11px] text-[#5C5850] font-sans">
                  {mentor.matchExplanation ||
                    'Matches your focus in machine learning architectures and faculty research programs.'}
                </p>
              </div>
            </div>
          </div>

          {/* Academic Background & Bio */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-2 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-[#1A1A1A]" />
              Academic Background & Biography
            </h4>
            <p className="text-xs sm:text-sm text-[#1A1A1A] leading-relaxed mb-2 font-serif font-medium">
              {mentor.academicBackground}
            </p>
            <p className="text-xs sm:text-sm text-[#5C5850] leading-relaxed font-sans">
              {mentor.bio}
            </p>
          </div>

          {/* Research Focus */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#B84A39]" />
              Current Research Focus
            </h4>
            <div className="flex flex-wrap gap-2">
              {mentor.researchFocus?.map((focus, fIdx) => (
                <span
                  key={fIdx}
                  className="px-3 py-1 bg-[#FAF8F5] text-[#1A1A1A] font-medium text-xs rounded border border-[#E2DED4] font-sans"
                >
                  {focus}
                </span>
              ))}
            </div>
          </div>

          {/* Recent Publications */}
          {mentor.recentPublications && mentor.recentPublications.length > 0 && (
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#1A1A1A]" />
                Selected Publications & Papers
              </h4>
              <div className="space-y-2">
                {mentor.recentPublications.map((pub, pIdx) => (
                  <div
                    key={pIdx}
                    className="p-3 bg-[#FAF8F5] border border-[#E2DED4] rounded-md text-xs text-[#1A1A1A] font-sans leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-[#8C877D] mt-0.5">§</span>
                    <span>{pub}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Available Office Hours */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#203A2B]" />
              Weekly Office Hours Availability
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {mentor.availableSlots.map((slot, sIdx) => (
                <div
                  key={sIdx}
                  className="p-2.5 bg-[#FAF8F5] border border-[#E2DED4] rounded-md text-xs font-medium text-[#1A1A1A] flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-[#203A2B]"></span>
                  <span>{slot}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#FAF8F5] border-t border-[#E2DED4] flex items-center justify-between shrink-0">
          <span className="text-xs text-[#8C877D] font-serif">
            Academic University Partnership Program
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs uppercase tracking-wider font-semibold text-[#5C5850] hover:text-[#1A1A1A]"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onRequestMentorship(mentor);
              }}
              className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] text-xs uppercase tracking-wider font-semibold rounded-md shadow-xs flex items-center gap-2 transition-colors"
            >
              <Handshake className="w-4 h-4" />
              Request Mentorship
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
