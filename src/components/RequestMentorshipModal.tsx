import React, { useState } from 'react';
import { Mentor, MentorshipRequest } from '../types';
import { USER_PROFILE } from '../data/mentors';
import {
  X,
  Handshake,
  Calendar,
  Clock,
  Sparkles,
  Send,
  CheckCircle2,
  BookOpen,
  Code,
} from 'lucide-react';

interface RequestMentorshipModalProps {
  mentor: Mentor | null;
  onClose: () => void;
  onSubmitRequest: (request: MentorshipRequest) => void;
}

export const RequestMentorshipModal: React.FC<RequestMentorshipModalProps> = ({
  mentor,
  onClose,
  onSubmitRequest,
}) => {
  if (!mentor) return null;

  const [sessionType, setSessionType] = useState<MentorshipRequest['sessionType']>(
    'Research & Thesis Guidance'
  );
  const [selectedSlot, setSelectedSlot] = useState(mentor.availableSlots[0] || 'Tuesday 2:00 PM - 3:00 PM EST');
  const [proposalNote, setProposalNote] = useState(
    `Hello ${mentor.name},\n\nI am currently working on my thesis at Stanford exploring ${mentor.expertIn[0]} and would greatly appreciate your perspective on experimental architectures and paper direction.`
  );
  const [selectedSkills, setSelectedSkills] = useState<string[]>(mentor.expertIn.slice(0, 3));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newRequest: MentorshipRequest = {
        id: `req-${Date.now()}`,
        mentorId: mentor.id,
        mentorName: mentor.name,
        mentorTitle: `${mentor.title} | ${mentor.organization}`,
        mentorAvatar: mentor.avatarUrl,
        sessionType,
        date: 'Aug 24, 2026',
        timeSlot: selectedSlot,
        proposalNote,
        userEmail: USER_PROFILE.email,
        skillsFocus: selectedSkills,
        status: 'Pending Review',
        createdAt: 'Just now',
      };

      onSubmitRequest(newRequest);
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FFFFFF] rounded-xl border border-[#E2DED4] shadow-2xl w-full max-w-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-6 bg-[#FAF8F5] border-b border-[#E2DED4] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#E2DED4] shadow-2xs">
              <img
                src={mentor.avatarUrl}
                alt={mentor.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-[#1A1A1A] flex items-center gap-1.5">
                Request Mentorship
                <span className="text-[10px] font-sans font-bold px-2 py-0.5 rounded-full bg-[#1A1A1A] text-[#F4F1EA]">
                  {mentor.matchScore}% Match
                </span>
              </h3>
              <p className="text-xs text-[#5C5850] font-sans">
                with {mentor.name} ({mentor.organization})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8C877D] hover:text-[#1A1A1A] hover:bg-[#EFECE4] rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 flex flex-col items-center justify-center text-center space-y-3 bg-[#FFFFFF]">
            <div className="w-16 h-16 rounded-full bg-[#EAE6DC] text-[#1A1A1A] flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-10 h-10 text-[#203A2B]" />
            </div>
            <h4 className="text-xl font-serif font-bold text-[#1A1A1A]">Mentorship Request Sent!</h4>
            <p className="text-xs sm:text-sm text-[#5C5850] max-w-md font-sans">
              Your academic proposal has been delivered to {mentor.name}. You will receive a notification upon faculty review.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 bg-[#FFFFFF]">
            {/* Session Type */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-2">
                Select Mentorship Focus:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { type: 'Research & Thesis Guidance', icon: BookOpen },
                  { type: '1-on-1 Mentorship (45m)', icon: Handshake },
                  { type: 'Code Architecture Audit', icon: Code },
                  { type: 'Resume & Portfolio Review', icon: Sparkles },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSelected = sessionType === item.type;
                  return (
                    <button
                      type="button"
                      key={item.type}
                      onClick={() => setSessionType(item.type as MentorshipRequest['sessionType'])}
                      className={`p-3 rounded-lg border text-left flex items-center gap-2.5 transition-all text-xs font-sans font-medium ${
                        isSelected
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#F4F1EA] shadow-2xs'
                          : 'border-[#E2DED4] hover:border-[#1A1A1A] text-[#1A1A1A] bg-[#FAF8F5]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-[#F4F1EA]' : 'text-[#8C877D]'}`} />
                      <span>{item.type}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Target Skills Focus */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-2">
                Discussion Topic Tags:
              </label>
              <div className="flex flex-wrap gap-2">
                {mentor.expertIn.map((skill) => {
                  const isSelected = selectedSkills.includes(skill);
                  return (
                    <button
                      type="button"
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`px-3 py-1 rounded-full text-xs font-sans font-medium border transition-all ${
                        isSelected
                          ? 'bg-[#1A1A1A] text-[#F4F1EA] border-[#1A1A1A]'
                          : 'bg-[#FAF8F5] text-[#5C5850] border-[#E2DED4]'
                      }`}
                    >
                      {skill} {isSelected && '✓'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Available Office Hour Slot */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-2 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#1A1A1A]" />
                Select Preferred Office Hours Slot:
              </label>
              <select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                className="w-full p-2.5 bg-[#FAF8F5] border border-[#E2DED4] rounded-md text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] font-sans"
              >
                {mentor.availableSlots.map((slot, idx) => (
                  <option key={idx} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Proposal Note */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-2">
                Brief Introduction & Goals:
              </label>
              <textarea
                rows={3}
                value={proposalNote}
                onChange={(e) => setProposalNote(e.target.value)}
                className="w-full p-3 bg-[#FAF8F5] border border-[#E2DED4] rounded-md text-xs sm:text-sm text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] resize-none font-sans"
              />
            </div>

            {/* Footer buttons */}
            <div className="pt-3 border-t border-[#E2DED4] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs uppercase tracking-wider font-semibold text-[#5C5850] hover:text-[#1A1A1A] rounded-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] text-xs uppercase tracking-wider font-semibold rounded-md shadow-xs flex items-center gap-2 transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? 'Submitting...' : 'Send Mentorship Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
