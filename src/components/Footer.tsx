import React from 'react';
import { ActiveTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#FAF8F5] border-t border-[#E2DED4] py-10 px-4 sm:px-8 md:px-12 mt-auto">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#1A1A1A] text-[#F4F1EA] flex items-center justify-center shadow-xs">
            <span className="material-symbols-outlined text-[16px]">school</span>
          </div>
          <span className="text-base font-serif font-bold tracking-tight text-[#1A1A1A]">
            MentorMatch
          </span>
          <span className="text-xs text-[#8C877D] ml-2 border-l border-[#E2DED4] pl-3 font-sans">
            Academic & Faculty Mentorship Archive
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-wider font-semibold text-[#5C5850]">
          <button
            onClick={() => setActiveTab('landing')}
            className="hover:text-[#1A1A1A] transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab('find-mentors')}
            className="hover:text-[#1A1A1A] transition-colors"
          >
            Faculty Directory
          </button>
          <button
            onClick={() => setActiveTab('skill-analysis')}
            className="hover:text-[#1A1A1A] transition-colors"
          >
            Skill Extraction
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className="hover:text-[#1A1A1A] transition-colors"
          >
            Compare Matrix
          </button>
          <button
            onClick={() => setActiveTab('my-profile')}
            className="hover:text-[#1A1A1A] transition-colors"
          >
            Academic Profile
          </button>
        </div>

        <p className="text-xs text-[#8C877D] text-center md:text-right font-serif">
          © {new Date().getFullYear()} MentorMatch. All academic rights reserved.
        </p>
      </div>
    </footer>
  );
};
