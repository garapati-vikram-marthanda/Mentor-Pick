import React from 'react';
import { MentorshipRequest, ActiveTab, Mentor } from '../types';
import { USER_PROFILE } from '../data/mentors';
import {
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  Video,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

interface DashboardViewProps {
  requests: MentorshipRequest[];
  setActiveTab: (tab: ActiveTab) => void;
  onViewMentorDetail: (mentorId: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  requests,
  setActiveTab,
  onViewMentorDetail,
}) => {
  return (
    <main className="flex-grow w-full px-4 sm:px-8 md:px-12 max-w-[1280px] mx-auto py-10 md:py-12 bg-[#F4F1EA]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5] text-[#1A1A1A] text-[11px] uppercase tracking-widest font-semibold mb-2 border border-[#E2DED4]">
            <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
            Mentee Academic Portal
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-[#1A1A1A]">
            Welcome back, {USER_PROFILE.name}
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5850] mt-1 font-sans">
            {USER_PROFILE.role} • <span className="font-serif italic">{USER_PROFILE.university}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('skill-analysis')}
            className="px-4 py-2 bg-[#FAF8F5] border border-[#E2DED4] hover:border-[#1A1A1A] text-[#1A1A1A] text-xs uppercase tracking-wider font-semibold rounded-md flex items-center gap-1.5 shadow-2xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
            Re-run Skill Analysis
          </button>
          <button
            onClick={() => setActiveTab('find-mentors')}
            className="px-5 py-2 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] text-xs uppercase tracking-wider font-semibold rounded-md shadow-xs transition-colors flex items-center gap-1.5"
          >
            Explore Faculty
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Grid: Active Meetings & Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10">
        {/* Next Scheduled Meeting Banner (8 cols) */}
        <div className="md:col-span-8 bg-[#1A1A1A] rounded-xl p-6 sm:p-8 text-[#F4F1EA] shadow-md relative overflow-hidden flex flex-col justify-between border border-[#3D3A34]">
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="px-3 py-1 bg-[#203A2B] text-[#D8D3C5] border border-[#325540] rounded-full text-[10px] uppercase tracking-wider font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#86EFAC]" />
                Confirmed Upcoming Session
              </span>
              <span className="text-xs text-[#C5BFB2] font-serif">Starts in 6 Days</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F4F1EA] mb-2">
              Research & Thesis Guidance with Dr. Rahul Sharma
            </h3>
            <p className="text-xs sm:text-sm text-[#D8D3C5] leading-relaxed max-w-xl mb-6 font-sans">
              Reviewing multi-modal vision-language transformers, sparse autoencoders, and experimental baselines for doctoral submission.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#F4F1EA]">
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-md backdrop-blur-xs font-sans">
                <Calendar className="w-4 h-4 text-[#D8D3C5]" />
                <span>Thursday, Aug 20, 2026</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-md backdrop-blur-xs font-sans">
                <Clock className="w-4 h-4 text-[#D8D3C5]" />
                <span>2:00 PM - 2:45 PM EST</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-6 border-t border-[#3D3A34] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWf0zQZ_gwWFfIM7Ia1zAceZeHk3Zn1PUlAJjlX4tPaWN4WWM3Zz7Pd7pjYWJif6KUiw9Z5MEyjx_2uS9GiFyv7-0d6f_89XqGhadrN7RKGoPrEtmQOuLwOti09F3k9aQR3reUn9B2NRmNX8UMdRGorcgclN3AfvEXNMbf1zM3v8VS9mPm_Fv1D7DtApX5LXwWtbgi2XuiA4WiWyUId-B8JPtnFxRD4OFw2fT36uMbidqT1M-kVs9U"
                alt="Dr. Rahul Sharma"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-[#E2DED4]"
              />
              <div>
                <p className="text-xs font-serif font-bold text-[#F4F1EA]">Dr. Rahul Sharma</p>
                <p className="text-[11px] text-[#C5BFB2] font-sans">AI Research Scientist | Google</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Video room will open 5 minutes prior to the scheduled session.')}
                className="px-5 py-2 bg-[#FAF8F5] text-[#1A1A1A] hover:bg-[#FFFFFF] font-semibold text-xs sm:text-sm rounded-md transition-colors flex items-center gap-2 shadow-xs uppercase tracking-wider"
              >
                <Video className="w-4 h-4 text-[#1A1A1A]" />
                Join Meeting Room
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats & Competency Snapshot (4 cols) */}
        <div className="md:col-span-4 bg-[#FFFFFF] rounded-xl p-6 border border-[#E2DED4] shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-4 border-b border-[#E2DED4] pb-2">
              Academic Alignment Status
            </h3>

            <div className="space-y-3 font-sans">
              <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-md border border-[#E2DED4]">
                <span className="text-xs font-medium text-[#5C5850]">Active Mentorships</span>
                <span className="text-sm font-serif font-bold text-[#1A1A1A]">1 Confirmed</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-md border border-[#E2DED4]">
                <span className="text-xs font-medium text-[#5C5850]">Extracted Competencies</span>
                <span className="text-sm font-serif font-bold text-[#1A1A1A]">7 Verified</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-md border border-[#E2DED4]">
                <span className="text-xs font-medium text-[#5C5850]">Top Compatibility</span>
                <span className="text-sm font-serif font-bold text-[#203A2B]">98% (Dr. Sharma)</span>
              </div>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-[#E2DED4]">
            <button
              onClick={() => setActiveTab('compare')}
              className="w-full py-2.5 bg-[#FAF8F5] hover:bg-[#EFECE4] text-[#1A1A1A] text-xs uppercase tracking-wider font-semibold rounded-md transition-colors flex items-center justify-center gap-2 border border-[#E2DED4]"
            >
              <span>Compare Top Matches</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Requests History List */}
      <section className="bg-[#FFFFFF] rounded-xl p-6 sm:p-8 border border-[#E2DED4] shadow-xs">
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E2DED4]">
          <h2 className="text-lg font-serif font-bold text-[#1A1A1A] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#1A1A1A]" />
            Your Mentorship Requests & Applications ({requests.length})
          </h2>
          <button
            onClick={() => setActiveTab('find-mentors')}
            className="text-xs text-[#1A1A1A] font-serif font-semibold hover:underline"
          >
            + Request Another Faculty Mentor
          </button>
        </div>

        <div className="divide-y divide-[#E2DED4]">
          {requests.map((req) => (
            <div
              key={req.id}
              className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <img
                  src={req.mentorAvatar}
                  alt={req.mentorName}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#E2DED4] shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-serif font-bold text-[#1A1A1A]">{req.mentorName}</h4>
                    <span
                      className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full ${
                        req.status === 'Accepted'
                          ? 'bg-[#203A2B] text-[#F4F1EA]'
                          : 'bg-[#FAF8F5] text-[#7D5A18] border border-[#E2DED4]'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#5C5850] mt-0.5 font-sans">{req.mentorTitle}</p>
                  <p className="text-xs text-[#1A1A1A] font-serif font-medium mt-2 bg-[#FAF8F5] p-2.5 rounded-md border border-[#E2DED4] max-w-xl">
                    "{req.proposalNote}"
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {req.skillsFocus.map((s, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-sans font-medium px-2 py-0.5 bg-[#FAF8F5] rounded border border-[#E2DED4] text-[#5C5850]"
                      >
                        #{s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:items-end gap-2 shrink-0">
                <div className="text-xs text-[#8C877D] flex items-center gap-1.5 font-sans">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{req.timeSlot}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => onViewMentorDetail(req.mentorId)}
                    className="px-3 py-1.5 bg-[#FAF8F5] hover:bg-[#EFECE4] text-[#1A1A1A] text-xs uppercase tracking-wider font-semibold rounded-md border border-[#E2DED4] transition-colors"
                  >
                    View Dossier
                  </button>
                  {req.status === 'Accepted' && (
                    <button
                      onClick={() => alert('Opening encrypted research channel with mentor...')}
                      className="px-3 py-1.5 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] text-xs uppercase tracking-wider font-semibold rounded-md flex items-center gap-1 transition-colors"
                    >
                      <MessageSquare className="w-3 h-3" />
                      Chat Channel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
