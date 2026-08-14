import React, { useState, useMemo } from 'react';
import { Mentor, FilterState, ActiveTab } from '../types';
import {
  SlidersHorizontal,
  RotateCcw,
  CheckCircle2,
  Briefcase,
  Users,
  Award,
  Handshake,
  HelpCircle,
  Scale,
  ArrowUpDown,
  Search,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface FindMentorsViewProps {
  mentors: Mentor[];
  onRequestMentorship: (mentor: Mentor) => void;
  onViewProfile: (mentor: Mentor) => void;
  comparedMentorIds: string[];
  onToggleCompare: (mentorId: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery?: string;
}

export const FindMentorsView: React.FC<FindMentorsViewProps> = ({
  mentors,
  onRequestMentorship,
  onViewProfile,
  comparedMentorIds,
  onToggleCompare,
  setActiveTab,
  searchQuery = '',
}) => {
  const [sortBy, setSortBy] = useState<'match' | 'experience' | 'rating' | 'students'>('match');
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Filters State
  const [match90Plus, setMatch90Plus] = useState(true);
  const [match80to89, setMatch80to89] = useState(true);
  const [levelMaster, setLevelMaster] = useState(true);
  const [levelExpert, setLevelExpert] = useState(true);
  const [exp15Plus, setExp15Plus] = useState(false);
  const [exp5to15, setExp5to15] = useState(true);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [expandedSections, setExpandedSections] = useState({
    matchScore: true,
    expertiseLevel: true,
    experience: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleClearFilters = () => {
    setMatch90Plus(true);
    setMatch80to89(true);
    setLevelMaster(true);
    setLevelExpert(true);
    setExp15Plus(true);
    setExp5to15(true);
    setLocalSearch('');
  };

  // Filtered & Sorted Mentors
  const filteredMentors = useMemo(() => {
    return mentors
      .filter((m) => {
        // Search filter
        if (localSearch.trim()) {
          const q = localSearch.toLowerCase();
          const matchesName = m.name.toLowerCase().includes(q);
          const matchesOrg = m.organization.toLowerCase().includes(q);
          const matchesTitle = m.title.toLowerCase().includes(q);
          const matchesSkills = m.expertIn.some((s) => s.toLowerCase().includes(q));
          if (!matchesName && !matchesOrg && !matchesTitle && !matchesSkills) return false;
        }

        // Match Score filter
        const is90Plus = m.matchScore >= 90;
        const is80to89 = m.matchScore >= 80 && m.matchScore < 90;
        if (match90Plus && !match80to89 && !is90Plus) return false;
        if (!match90Plus && match80to89 && !is80to89) return false;
        if (!match90Plus && !match80to89) return false;

        // Expertise Level filter
        if (levelMaster && !levelExpert && !m.isMasterStatus) return false;
        if (!levelMaster && levelExpert && m.isMasterStatus) return false;
        if (!levelMaster && !levelExpert) return false;

        // Experience filter
        const isExp15 = m.experienceYears >= 15;
        const isExp5to15 = m.experienceYears >= 5 && m.experienceYears < 15;
        if (exp15Plus && !exp5to15 && !isExp15) return false;
        if (!exp15Plus && exp5to15 && !isExp5to15) return false;
        if (!exp15Plus && !exp5to15) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'match') return b.matchScore - a.matchScore;
        if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'students') return b.studentsMentored - a.studentsMentored;
        return 0;
      });
  }, [
    mentors,
    localSearch,
    match90Plus,
    match80to89,
    levelMaster,
    levelExpert,
    exp15Plus,
    exp5to15,
    sortBy,
  ]);

  return (
    <main className="flex-grow w-full px-4 sm:px-8 md:px-12 max-w-[1280px] mx-auto py-8 md:py-10">
      {/* Page Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C877D] block mb-1">
            Faculty & Fellow Directory
          </span>
          <h1 className="text-2xl sm:text-4xl font-serif font-normal tracking-tight text-[#1A1A1A] mb-2">
            {filteredMentors.length} expert mentors <span className="italic">match your dossier</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5850] font-sans">
            Based on your recent Skill Analysis profile and academic trajectory.
          </p>
        </div>

        {/* Sort & Filter Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden flex items-center gap-2 px-4 py-2 bg-[#FFFFFF] border border-[#E2DED4] rounded-md text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>

          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center gap-2 px-4 py-2 bg-[#FFFFFF] border border-[#E2DED4] rounded-md text-[#1A1A1A] hover:bg-[#FAF8F5] transition-colors text-xs uppercase tracking-wider font-semibold shadow-2xs"
              id="btn-sort-dropdown"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-[#737068]" />
              <span>
                Sort by:{' '}
                {sortBy === 'match'
                  ? 'Match Score'
                  : sortBy === 'experience'
                  ? 'Experience'
                  : sortBy === 'rating'
                  ? 'Rating'
                  : 'Students'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#737068]" />
            </button>

            {showSortDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-[#FFFFFF] border border-[#E2DED4] rounded-lg shadow-xl z-30 p-1.5 animate-in fade-in duration-100">
                <button
                  onClick={() => {
                    setSortBy('match');
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-sans rounded-md ${
                    sortBy === 'match'
                      ? 'bg-[#1A1A1A] text-white font-semibold'
                      : 'text-[#1A1A1A] hover:bg-[#FAF8F5]'
                  }`}
                >
                  Match Score (High to Low)
                </button>
                <button
                  onClick={() => {
                    setSortBy('experience');
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-sans rounded-md ${
                    sortBy === 'experience'
                      ? 'bg-[#1A1A1A] text-white font-semibold'
                      : 'text-[#1A1A1A] hover:bg-[#FAF8F5]'
                  }`}
                >
                  Years of Experience
                </button>
                <button
                  onClick={() => {
                    setSortBy('rating');
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-sans rounded-md ${
                    sortBy === 'rating'
                      ? 'bg-[#1A1A1A] text-white font-semibold'
                      : 'text-[#1A1A1A] hover:bg-[#FAF8F5]'
                  }`}
                >
                  Student Rating
                </button>
                <button
                  onClick={() => {
                    setSortBy('students');
                    setShowSortDropdown(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs font-sans rounded-md ${
                    sortBy === 'students'
                      ? 'bg-[#1A1A1A] text-white font-semibold'
                      : 'text-[#1A1A1A] hover:bg-[#FAF8F5]'
                  }`}
                >
                  Total Mentored Students
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
        {/* Sidebar: Filters (4 Columns on Desktop) */}
        <aside
          className={`md:col-span-4 ${
            mobileFilterOpen ? 'block' : 'hidden md:block'
          }`}
        >
          <div className="bg-[#FAF8F5] rounded-xl border border-[#E2DED4] p-6 sticky top-28 shadow-xs">
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-[#E2DED4]">
              <h2 className="text-base font-serif font-bold text-[#1A1A1A] flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#1A1A1A]" />
                Curated Filters
              </h2>
              <button
                onClick={handleClearFilters}
                className="text-[#B84A39] text-xs font-semibold hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Clear all
              </button>
            </div>

            {/* Keyword Search in filters */}
            <div className="mb-5">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8C877D] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter by keyword / faculty..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#FFFFFF] border border-[#E2DED4] rounded-md text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>

            {/* Filter Section: Match Score */}
            <div className="mb-6 border-b border-[#E2DED4] pb-5">
              <button
                onClick={() => toggleSection('matchScore')}
                className="w-full text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-3 flex items-center justify-between cursor-pointer"
              >
                <span>Match Score</span>
                {expandedSections.matchScore ? (
                  <ChevronUp className="w-4 h-4 text-[#737068]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#737068]" />
                )}
              </button>
              {expandedSections.matchScore && (
                <div className="flex flex-col gap-2.5">
                  <label className="flex items-center gap-3 cursor-pointer text-xs text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={match90Plus}
                      onChange={(e) => setMatch90Plus(e.target.checked)}
                      className="w-4 h-4 rounded border-[#D8D3C5] text-[#1A1A1A] focus:ring-[#1A1A1A]"
                    />
                    <span className="font-medium">90%+ Alignment</span>
                    <span className="ml-auto text-xs text-[#8C877D]">
                      ({mentors.filter((m) => m.matchScore >= 90).length})
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer text-xs text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={match80to89}
                      onChange={(e) => setMatch80to89(e.target.checked)}
                      className="w-4 h-4 rounded border-[#D8D3C5] text-[#1A1A1A] focus:ring-[#1A1A1A]"
                    />
                    <span className="font-medium">80% - 89% Alignment</span>
                    <span className="ml-auto text-xs text-[#8C877D]">
                      ({mentors.filter((m) => m.matchScore >= 80 && m.matchScore < 90).length})
                    </span>
                  </label>
                </div>
              )}
            </div>

            {/* Filter Section: Expertise Level */}
            <div className="mb-6 border-b border-[#E2DED4] pb-5">
              <button
                onClick={() => toggleSection('expertiseLevel')}
                className="w-full text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-3 flex items-center justify-between cursor-pointer"
              >
                <span>Expertise Level</span>
                {expandedSections.expertiseLevel ? (
                  <ChevronUp className="w-4 h-4 text-[#737068]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#737068]" />
                )}
              </button>
              {expandedSections.expertiseLevel && (
                <div className="flex flex-col gap-2.5">
                  <label className="flex items-center gap-3 cursor-pointer text-xs text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={levelMaster}
                      onChange={(e) => setLevelMaster(e.target.checked)}
                      className="w-4 h-4 rounded border-[#D8D3C5] text-[#1A1A1A] focus:ring-[#1A1A1A]"
                    />
                    <span className="font-medium flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-[#C29B38]" />
                      Master Match
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer text-xs text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={levelExpert}
                      onChange={(e) => setLevelExpert(e.target.checked)}
                      className="w-4 h-4 rounded border-[#D8D3C5] text-[#1A1A1A] focus:ring-[#1A1A1A]"
                    />
                    <span className="font-medium">Fellow / Expert</span>
                  </label>
                </div>
              )}
            </div>

            {/* Filter Section: Experience */}
            <div className="mb-6 border-b border-[#E2DED4] pb-5">
              <button
                onClick={() => toggleSection('experience')}
                className="w-full text-[11px] font-bold uppercase tracking-widest text-[#5C5850] mb-3 flex items-center justify-between cursor-pointer"
              >
                <span>Academic Experience</span>
                {expandedSections.experience ? (
                  <ChevronUp className="w-4 h-4 text-[#737068]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#737068]" />
                )}
              </button>
              {expandedSections.experience && (
                <div className="flex flex-col gap-2.5">
                  <label className="flex items-center gap-3 cursor-pointer text-xs text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={exp15Plus}
                      onChange={(e) => setExp15Plus(e.target.checked)}
                      className="w-4 h-4 rounded border-[#D8D3C5] text-[#1A1A1A] focus:ring-[#1A1A1A]"
                    />
                    <span className="font-medium">15+ Years</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer text-xs text-[#1A1A1A]">
                    <input
                      type="checkbox"
                      checked={exp5to15}
                      onChange={(e) => setExp5to15(e.target.checked)}
                      className="w-4 h-4 rounded border-[#D8D3C5] text-[#1A1A1A] focus:ring-[#1A1A1A]"
                    />
                    <span className="font-medium">5 - 15 Years</span>
                  </label>
                </div>
              )}
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-2.5 bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] rounded-md text-xs uppercase tracking-wider font-semibold transition-colors shadow-xs"
              id="btn-apply-filters"
            >
              Apply Filters ({filteredMentors.length})
            </button>
          </div>
        </aside>

        {/* Main Feed: Mentor Cards (8 Columns on Desktop) */}
        <section className="md:col-span-8 flex flex-col gap-6">
          {filteredMentors.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-xl border border-[#E2DED4] p-12 text-center">
              <p className="text-base font-serif font-bold text-[#1A1A1A]">
                No mentors found matching your filter criteria.
              </p>
              <p className="text-xs text-[#737068] mt-1 mb-4 font-sans">
                Try loosening your filters or clearing search keywords.
              </p>
              <button
                onClick={handleClearFilters}
                className="px-4 py-2 bg-[#1A1A1A] text-[#F4F1EA] rounded-md text-xs font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredMentors.map((mentor, index) => {
              const isSelectedForCompare = comparedMentorIds.includes(mentor.id);
              const isHeroMatch = mentor.id === 'dr-rahul-sharma' || index === 0;

              return (
                <article
                  key={mentor.id}
                  className="bg-[#FFFFFF] rounded-xl border border-[#E2DED4] shadow-xs overflow-hidden hover:border-[#A8A295] transition-all duration-200 relative group"
                  id={`mentor-card-${mentor.id}`}
                >
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Left: Profile Info & Image */}
                      <div className="shrink-0 flex flex-col items-center md:items-start gap-4">
                        <div className="relative">
                          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#E2DED4] shadow-xs z-10 relative">
                            <img
                              src={mentor.avatarUrl}
                              alt={mentor.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Verified Badge */}
                          {mentor.isVerified && (
                            <div
                              className="absolute bottom-0 right-0 bg-[#203A2B] text-[#F4F1EA] rounded-full w-6 h-6 flex items-center justify-center border-2 border-white z-20 shadow-2xs"
                              title="Verified Academic / Industry Mentor"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </div>

                        <div className="text-center md:text-left">
                          <div className="flex items-center justify-center md:justify-start gap-1.5">
                            <h3 className="text-lg font-serif font-bold text-[#1A1A1A]">
                              {mentor.name}
                            </h3>
                            {mentor.isMasterStatus && (
                              <span
                                className="inline-flex items-center text-[#C29B38]"
                                title="Master Match Mentor"
                              >
                                <Award className="w-4 h-4 fill-[#C29B38]" />
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-[#5C5850] font-sans mt-0.5">
                            {mentor.title} | <span className="italic">{mentor.organization}</span>
                          </p>
                          <div className="flex items-center justify-center md:justify-start gap-2 mt-2 text-xs text-[#8C877D]">
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-3.5 h-3.5" /> {mentor.experienceYears}+ yrs
                            </span>
                            <span className="text-[#D8D3C5]">•</span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3.5 h-3.5" /> {mentor.studentsMentored} Scholars
                            </span>
                          </div>

                          {/* Compare Checkbox */}
                          <div className="mt-3 flex items-center justify-center md:justify-start">
                            <label className="flex items-center gap-2 cursor-pointer text-xs text-[#5C5850] hover:text-[#1A1A1A]">
                              <input
                                type="checkbox"
                                checked={isSelectedForCompare}
                                onChange={() => onToggleCompare(mentor.id)}
                                className="w-3.5 h-3.5 rounded border-[#D8D3C5] text-[#1A1A1A] focus:ring-[#1A1A1A]"
                              />
                              <span className="font-semibold flex items-center gap-1">
                                <Scale className="w-3 h-3" />
                                {isSelectedForCompare ? 'Selected for Compare' : 'Add to Compare'}
                              </span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Right: Skills, Alignment, & Match Score */}
                      <div className="flex-grow flex flex-col gap-4">
                        <div className="flex justify-between items-start">
                          {/* Expert In Tags */}
                          <div>
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#8C877D] mb-2">
                              Core Academic Focus
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {mentor.expertIn.map((skill, sIdx) => {
                                const isHighlighted = sIdx < 2;
                                return (
                                  <span
                                    key={sIdx}
                                    className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-sans font-medium border ${
                                      isHighlighted
                                        ? 'bg-[#EFECE4] text-[#1A1A1A] border-[#D8D3C5]'
                                        : 'bg-[#FAF8F5] text-[#5C5850] border-[#E2DED4]'
                                    }`}
                                  >
                                    {skill}
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                          {/* Match Score Ring */}
                          <div className="shrink-0 flex flex-col items-center ml-4">
                            <div className="relative w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center">
                              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                <path
                                  className="text-[#E2DED4]"
                                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                />
                                <path
                                  className={
                                    mentor.matchScore >= 95
                                      ? 'text-[#B84A39]'
                                      : 'text-[#1A1A1A]'
                                  }
                                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeDasharray={`${mentor.matchScore}, 100`}
                                  strokeLinecap="round"
                                  strokeWidth="2.5"
                                />
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-xl sm:text-2xl font-serif font-bold text-[#1A1A1A] leading-none">
                                  {mentor.matchScore}
                                  <span className="text-xs font-normal font-sans">%</span>
                                </span>
                              </div>
                            </div>
                            <span
                              className={`text-[10px] uppercase tracking-widest font-bold mt-1 ${
                                mentor.matchScore >= 95
                                  ? 'text-[#B84A39]'
                                  : 'text-[#1A1A1A]'
                              }`}
                            >
                              Match
                            </span>
                          </div>
                        </div>

                        {/* Skill Mapping Visualization Bento Sub-section */}
                        {mentor.skillsAlignment && mentor.skillsAlignment.length > 0 && (
                          <div className="bg-[#FAF8F5] rounded-lg p-4 border border-[#E2DED4] relative overflow-hidden">
                            <div className="flex items-center justify-between mb-3">
                              <h5 className="text-xs font-serif font-bold text-[#1A1A1A] flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[16px] text-[#B84A39]">
                                  insights
                                </span>
                                Your Dossier → Faculty Alignment
                              </h5>
                              <div className="group relative">
                                <button className="text-[#8C877D] hover:text-[#1A1A1A]">
                                  <HelpCircle className="w-4 h-4" />
                                </button>
                                <div className="absolute right-0 top-full mt-1.5 w-64 bg-[#1A1A1A] text-[#F4F1EA] p-3 rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 text-xs font-normal text-left leading-relaxed font-sans">
                                  {mentor.matchExplanation ||
                                    'AI compatibility metric calculated based on overlapping publications and research capabilities.'}
                                </div>
                              </div>
                            </div>

                            <div className="space-y-2.5">
                              {mentor.skillsAlignment.map((align, aIdx) => (
                                <div key={aIdx} className="flex items-center gap-3">
                                  <span className="w-24 text-xs font-medium text-[#1A1A1A] truncate font-sans">
                                    {align.name}
                                  </span>
                                  <div className="flex-grow h-1.5 bg-[#E2DED4] rounded-full overflow-hidden">
                                    <div
                                      className={`h-full rounded-full ${
                                        align.matchScore === 100
                                          ? 'bg-[#1A1A1A]'
                                          : 'bg-[#B84A39]'
                                      }`}
                                      style={{ width: `${align.matchScore}%` }}
                                    ></div>
                                  </div>
                                  <span
                                    className={`w-10 text-right text-xs font-serif font-bold ${
                                      align.matchScore >= 98
                                        ? 'text-[#B84A39]'
                                        : 'text-[#1A1A1A]'
                                    }`}
                                  >
                                    {align.matchScore}%
                                  </span>
                                  <div className="w-18 flex justify-end">
                                    {align.isMaster && (
                                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#FAF8F5] border border-[#C29B38] text-[#856404] text-[10px] font-bold">
                                        <Award className="w-3 h-3 text-[#C29B38]" />
                                        Master
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-3 mt-1 pt-1">
                          <button
                            onClick={() => onRequestMentorship(mentor)}
                            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-md text-xs uppercase tracking-wider font-semibold shadow-xs transition-colors flex items-center justify-center gap-2 ${
                              isHeroMatch
                                ? 'bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA]'
                                : 'bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA]'
                            }`}
                          >
                            <Handshake className="w-4 h-4" />
                            Request Mentorship
                          </button>
                          <button
                            onClick={() => onViewProfile(mentor)}
                            className="flex-1 sm:flex-none px-5 py-2.5 rounded-md text-xs uppercase tracking-wider font-semibold transition-colors bg-transparent border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#FAF8F5]"
                          >
                            View Profile
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>

      {/* Floating Compare Bar (if 1 or more selected) */}
      {comparedMentorIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#1A1A1A] text-[#F4F1EA] px-6 py-3.5 rounded-xl shadow-2xl border border-[#3D3A34] flex items-center gap-4 animate-in slide-in-from-bottom-4">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#EAE6DC]" />
            <span className="text-xs sm:text-sm font-serif">
              {comparedMentorIds.length} Faculty Selected
            </span>
          </div>
          <button
            onClick={() => setActiveTab('compare')}
            className="px-4 py-1.5 bg-[#B84A39] hover:bg-[#9E382A] text-white text-xs uppercase tracking-wider font-bold rounded transition-colors shadow-xs flex items-center gap-1"
          >
            <span>Compare Matrix</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </main>
  );
};
