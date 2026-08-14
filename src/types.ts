export interface SkillAlignment {
  name: string;
  matchScore: number;
  isMaster?: boolean;
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  organization: string;
  avatarUrl: string;
  experienceYears: number;
  studentsMentored: number;
  rating: number;
  matchScore: number;
  isVerified: boolean;
  isMasterStatus?: boolean;
  availability: 'High' | 'Medium' | 'Low';
  expertIn: string[];
  skillsAlignment: SkillAlignment[];
  bio: string;
  academicBackground: string;
  researchFocus: string[];
  recentPublications?: string[];
  availableSlots: string[];
  hourlyRate?: string;
  matchExplanation?: string;
  dataStructuresLevel: 'Master' | 'Expert' | 'Advanced' | 'Intermediate';
  machineLearningLevel: 'Master' | 'Expert' | 'Advanced' | 'Intermediate';
}

export interface FilterState {
  matchScores: string[]; // e.g. ['90+', '80-89']
  expertiseLevels: string[]; // e.g. ['master', 'expert']
  experienceRanges: string[]; // e.g. ['15+', '5-15', '<5']
  topics: string[];
  searchQuery: string;
}

export interface MentorshipRequest {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorTitle: string;
  mentorAvatar: string;
  sessionType: '1-on-1 Mentorship (45m)' | 'Research & Thesis Guidance' | 'Resume & Portfolio Review' | 'Code Architecture Audit';
  date: string;
  timeSlot: string;
  proposalNote: string;
  userEmail: string;
  skillsFocus: string[];
  status: 'Pending Review' | 'Accepted' | 'Completed';
  createdAt: string;
}

export interface ExtractedSkill {
  id: string;
  name: string;
  category: 'Machine Learning' | 'Languages' | 'Systems & DB' | 'Methodology' | 'Other';
  verified: boolean;
  confidence: number;
}

export type ActiveTab = 'landing' | 'find-mentors' | 'skill-analysis' | 'compare' | 'my-profile' | 'dashboard';
