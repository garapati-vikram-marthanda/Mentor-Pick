import React, { useState } from 'react';
import { ActiveTab, ExtractedSkill, Mentor, MentorshipRequest } from './types';
import {
  INITIAL_EXTRACTED_SKILLS,
  MENTORS_DATA,
  INITIAL_REQUESTS,
} from './data/mentors';
import { TopNavBar } from './components/TopNavBar';
import { LandingView } from './components/LandingView';
import { SkillAnalysisView } from './components/SkillAnalysisView';
import { FindMentorsView } from './components/FindMentorsView';
import { CompareView } from './components/CompareView';
import { DashboardView } from './components/DashboardView';
import { MyProfileView } from './components/MyProfileView';
import { RequestMentorshipModal } from './components/RequestMentorshipModal';
import { MentorProfileModal } from './components/MentorProfileModal';
import { Footer } from './components/Footer';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('find-mentors');
  const [extractedSkills, setExtractedSkills] = useState<ExtractedSkill[]>(INITIAL_EXTRACTED_SKILLS);
  const [profileMatchScore, setProfileMatchScore] = useState<number>(85);
  const [comparedMentorIds, setComparedMentorIds] = useState<string[]>([
    'dr-rahul-sharma',
    'dr-ananya-rao',
    'arjun-mehta',
  ]);
  const [requests, setRequests] = useState<MentorshipRequest[]>(INITIAL_REQUESTS);
  const [selectedMentorForRequest, setSelectedMentorForRequest] = useState<Mentor | null>(null);
  const [selectedMentorForProfile, setSelectedMentorForProfile] = useState<Mentor | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleToggleCompare = (mentorId: string) => {
    if (comparedMentorIds.includes(mentorId)) {
      setComparedMentorIds(comparedMentorIds.filter((id) => id !== mentorId));
      showToast('Removed mentor from comparison matrix');
    } else {
      if (comparedMentorIds.length >= 4) {
        showToast('You can compare up to 4 mentors at a time');
        return;
      }
      setComparedMentorIds([...comparedMentorIds, mentorId]);
      showToast('Mentor added to comparison matrix');
    }
  };

  const handleRemoveFromCompare = (mentorId: string) => {
    setComparedMentorIds(comparedMentorIds.filter((id) => id !== mentorId));
    showToast('Removed mentor from comparison matrix');
  };

  const handleAddMoreMentors = () => {
    setActiveTab('find-mentors');
  };

  const handleRequestMentorship = (mentor: Mentor) => {
    setSelectedMentorForRequest(mentor);
  };

  const handleViewProfile = (mentor: Mentor) => {
    setSelectedMentorForProfile(mentor);
  };

  const handleSubmitMentorshipRequest = (newRequest: MentorshipRequest) => {
    setRequests([newRequest, ...requests]);
    showToast(`Mentorship request sent to ${newRequest.mentorName}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setActiveTab('find-mentors');
  };

  const handleViewMentorDetailById = (mentorId: string) => {
    const found = MENTORS_DATA.find((m) => m.id === mentorId);
    if (found) {
      setSelectedMentorForProfile(found);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#1A1A1A] antialiased selection:bg-[#E2DED4] selection:text-[#1A1A1A]">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-[#1A1A1A] text-[#F4F1EA] px-5 py-3 rounded-lg shadow-xl border border-[#3D3A34] text-xs font-semibold flex items-center gap-2.5 animate-in slide-in-from-top-3">
          <span className="w-2 h-2 rounded-full bg-[#34D399]"></span>
          <span className="font-sans">{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <TopNavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        comparedMentorIds={comparedMentorIds}
        requestsCount={requests.length}
        onSearch={handleSearch}
      />

      {/* Views */}
      {activeTab === 'landing' && (
        <LandingView
          setActiveTab={setActiveTab}
          onManualEntryClick={() => setActiveTab('skill-analysis')}
        />
      )}

      {activeTab === 'skill-analysis' && (
        <SkillAnalysisView
          setActiveTab={setActiveTab}
          extractedSkills={extractedSkills}
          setExtractedSkills={setExtractedSkills}
          profileMatchScore={profileMatchScore}
          setProfileMatchScore={setProfileMatchScore}
        />
      )}

      {activeTab === 'find-mentors' && (
        <FindMentorsView
          mentors={MENTORS_DATA}
          onRequestMentorship={handleRequestMentorship}
          onViewProfile={handleViewProfile}
          comparedMentorIds={comparedMentorIds}
          onToggleCompare={handleToggleCompare}
          setActiveTab={setActiveTab}
          searchQuery={searchQuery}
        />
      )}

      {activeTab === 'compare' && (
        <CompareView
          allMentors={MENTORS_DATA}
          comparedMentorIds={comparedMentorIds}
          onRemoveFromCompare={handleRemoveFromCompare}
          onAddMoreMentors={handleAddMoreMentors}
          onRequestMentorship={handleRequestMentorship}
          setActiveTab={setActiveTab}
        />
      )}

      {activeTab === 'dashboard' && (
        <DashboardView
          requests={requests}
          setActiveTab={setActiveTab}
          onViewMentorDetail={handleViewMentorDetailById}
        />
      )}

      {activeTab === 'my-profile' && (
        <MyProfileView
          extractedSkills={extractedSkills}
          setActiveTab={setActiveTab}
        />
      )}

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Mentorship Request Modal */}
      {selectedMentorForRequest && (
        <RequestMentorshipModal
          mentor={selectedMentorForRequest}
          onClose={() => setSelectedMentorForRequest(null)}
          onSubmitRequest={handleSubmitMentorshipRequest}
        />
      )}

      {/* Mentor Profile Dossier Modal */}
      {selectedMentorForProfile && (
        <MentorProfileModal
          mentor={selectedMentorForProfile}
          onClose={() => setSelectedMentorForProfile(null)}
          onRequestMentorship={handleRequestMentorship}
        />
      )}
    </div>
  );
}

export default App;
