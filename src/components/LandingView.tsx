import React from 'react';
import { ActiveTab } from '../types';
import { Upload, Cpu, Network, Handshake, ArrowRight, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

interface LandingViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  onManualEntryClick?: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  setActiveTab,
  onManualEntryClick,
}) => {
  const steps = [
    {
      step: '01',
      title: 'Upload Profile',
      desc: 'Provide your academic curriculum vitae, thesis proposal, or skill dossier.',
      icon: Upload,
      actionTab: 'skill-analysis' as ActiveTab,
    },
    {
      step: '02',
      title: 'Extract Competencies',
      desc: 'Our semantic model parses and structures your unique research capabilities.',
      icon: Cpu,
      actionTab: 'skill-analysis' as ActiveTab,
    },
    {
      step: '03',
      title: 'Match Experts',
      desc: 'Algorithms identify overlapping expertise with world-renowned faculty.',
      icon: Network,
      actionTab: 'find-mentors' as ActiveTab,
    },
    {
      step: '04',
      title: 'Initiate Mentorship',
      desc: 'Connect directly for 1-on-1 guidance, paper reviews, and laboratory insights.',
      icon: Handshake,
      actionTab: 'find-mentors' as ActiveTab,
    },
  ];

  return (
    <div className="w-full flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-8 md:px-12 max-w-[1280px] mx-auto py-16 md:py-24 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Text Content */}
          <div className="md:col-span-7 flex flex-col space-y-6 lg:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5] text-[#1A1A1A] text-[11px] uppercase tracking-widest font-semibold w-fit border border-[#E2DED4]">
              <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
              Academic Research & Mentorship Directory
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-[#1A1A1A] leading-[1.1]">
              Find the right mentor for your <span className="italic font-normal text-[#B84A39]">intellectual journey.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5C5850] max-w-2xl leading-relaxed font-sans">
              Connect your skills, projects, and academic trajectories with leading university professors, research scientists, and industry pioneers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => setActiveTab('skill-analysis')}
                className="bg-[#1A1A1A] hover:bg-[#333333] text-[#F4F1EA] font-medium text-xs sm:text-sm uppercase tracking-wider py-4 px-8 rounded-lg shadow-sm transition-all flex items-center justify-center space-x-2.5 group"
                id="hero-upload-btn"
              >
                <Upload className="w-4 h-4 text-[#F4F1EA]" />
                <span>Upload Skills / Resume</span>
                <ArrowRight className="w-4 h-4 text-[#F4F1EA] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  if (onManualEntryClick) onManualEntryClick();
                  setActiveTab('skill-analysis');
                }}
                className="bg-[#FAF8F5] border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#EAE6DC] font-medium text-xs sm:text-sm uppercase tracking-wider py-4 px-8 rounded-lg transition-colors flex items-center justify-center space-x-2"
                id="hero-manual-skills-btn"
              >
                <span className="material-symbols-outlined text-[18px]">edit_note</span>
                <span>Enter Skills Manually</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-[#737068]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#203A2B]" />
                <span className="font-medium">Verified Academic Faculty & Staff</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1A1A1A]" />
                <span className="font-medium">Direct Peer-Reviewed Matching</span>
              </div>
            </div>
          </div>

          {/* Editorial Visual / AI Representation */}
          <div className="md:col-span-5 relative h-[360px] sm:h-[420px] w-full flex items-center justify-center">
            <div className="w-full h-full bg-[#FFFFFF] rounded-xl border border-[#E2DED4] p-3 shadow-sm flex flex-col justify-between overflow-hidden group">
              <div className="relative w-full h-[280px] sm:h-[320px] rounded-lg overflow-hidden border border-[#E2DED4] bg-[#FAF8F5]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_0suF0P0X90kIXrSTF4ZHFRVfp3NaCan5IiGVXia1k5aYeca65MjFEQJcW4pZFOxXKEMPAGVCxyXtJNr1VNmQ3o8s2HKIIBwPTwxiZTl5UW3-s5cg952dLc16kZ1vEZHFKqU0oxAjFEOkW2fRFP0J_8LyCI9PZy3Utvj4HcedEh9erOC4baYrp8G0RjACLj8SMDYlbsrq96UTZqrR3kaHsXTyr5pmwOAL4yUIqKH1xcsapoGwZS9p"
                  alt="AI Skill Network Graph"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-125 opacity-85 group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
                />
                <div className="absolute top-3 left-3 bg-[#1A1A1A] text-[#F4F1EA] px-2.5 py-1 rounded text-[10px] uppercase tracking-widest font-semibold">
                  Archival Index • Vol. XXIV
                </div>
              </div>

              <div className="pt-3 px-2 flex items-center justify-between">
                <div>
                  <p className="text-xs font-serif font-bold text-[#1A1A1A]">Neural Faculty Graph</p>
                  <p className="text-[11px] text-[#737068]">1,200+ matched professors and lab directors</p>
                </div>
                <button
                  onClick={() => setActiveTab('find-mentors')}
                  className="px-3.5 py-1.5 bg-[#1A1A1A] text-[#F4F1EA] text-[11px] uppercase tracking-wider font-semibold rounded hover:bg-[#B84A39] transition-colors"
                >
                  Explore (12)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intelligent Matching Process Timeline */}
      <section className="bg-[#EFECE4] py-16 md:py-20 border-t border-[#E2DED4]">
        <div className="px-4 sm:px-8 md:px-12 max-w-[1280px] mx-auto">
          <div className="text-center mb-14">
            <span className="text-[11px] uppercase tracking-widest font-bold text-[#8C877D] block mb-1">
              Methodology & Workflow
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-normal text-[#1A1A1A] tracking-tight">
              Intelligent Matching Process
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5850] mt-2 max-w-xl mx-auto font-sans">
              Four curated steps to connect with academic and industry leaders aligned with your trajectory.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative">
            {steps.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.step}
                  onClick={() => setActiveTab(item.actionTab)}
                  className="flex flex-col items-start text-left p-6 bg-[#FAF8F5] hover:bg-[#FFFFFF] rounded-xl border border-[#E2DED4] hover:border-[#1A1A1A] transition-all cursor-pointer group shadow-xs"
                >
                  <div className="flex items-center justify-between w-full mb-6">
                    <span className="font-serif italic text-2xl font-bold text-[#8C877D] group-hover:text-[#B84A39] transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-md bg-[#FFFFFF] border border-[#E2DED4] flex items-center justify-center text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-[#F4F1EA] transition-colors shadow-2xs">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-base font-serif font-bold text-[#1A1A1A] group-hover:text-[#B84A39] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5C5850] leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
