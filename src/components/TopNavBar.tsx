import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { USER_PROFILE } from '../data/mentors';
import { Search, Bell, X, CheckCircle, Award, Sparkles, Scale } from 'lucide-react';

interface TopNavBarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  comparedMentorIds: string[];
  requestsCount: number;
  onSearch?: (query: string) => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  activeTab,
  setActiveTab,
  comparedMentorIds,
  requestsCount,
  onSearch,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const notifications = [
    {
      id: '1',
      title: 'Mentorship Accepted',
      desc: 'Dr. Rahul Sharma accepted your Research Guidance session for Aug 20.',
      time: '2 hours ago',
      unread: true,
    },
    {
      id: '2',
      title: 'New Mentor Match Available',
      desc: 'Prof. David Chen matched 96% with your updated PyTorch skills.',
      time: '1 day ago',
      unread: false,
    },
    {
      id: '3',
      title: 'Skill Analysis Synced',
      desc: '7 core competencies extracted successfully.',
      time: '2 days ago',
      unread: false,
    },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchVal);
      setActiveTab('find-mentors');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F4F1EA]/95 backdrop-blur-md border-b border-[#E2DED4]">
      <div className="flex justify-between items-center w-full px-4 md:px-12 max-w-[1280px] mx-auto h-20">
        {/* Brand */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-3 text-left group focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="w-9 h-9 rounded-md bg-[#1A1A1A] text-[#F4F1EA] flex items-center justify-center shadow-xs group-hover:bg-[#B84A39] transition-colors">
              <span className="material-symbols-outlined text-[20px]">school</span>
            </div>
            <span className="text-xl md:text-2xl font-serif font-bold tracking-tight text-[#1A1A1A]">
              Mentor<span className="italic font-normal">Match</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 h-20">
            <button
              onClick={() => setActiveTab('find-mentors')}
              className={`h-full flex items-center gap-1.5 text-xs uppercase tracking-widest transition-all ${
                activeTab === 'find-mentors'
                  ? 'text-[#1A1A1A] font-bold border-b-2 border-[#1A1A1A]'
                  : 'text-[#666259] hover:text-[#1A1A1A] font-medium'
              }`}
              id="nav-find-mentors"
            >
              Find Mentors
            </button>

            <button
              onClick={() => setActiveTab('skill-analysis')}
              className={`h-full flex items-center gap-1.5 text-xs uppercase tracking-widest transition-all ${
                activeTab === 'skill-analysis'
                  ? 'text-[#1A1A1A] font-bold border-b-2 border-[#1A1A1A]'
                  : 'text-[#666259] hover:text-[#1A1A1A] font-medium'
              }`}
              id="nav-skill-analysis"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
              Skill Analysis
            </button>

            <button
              onClick={() => setActiveTab('compare')}
              className={`h-full flex items-center gap-1.5 text-xs uppercase tracking-widest transition-all ${
                activeTab === 'compare'
                  ? 'text-[#1A1A1A] font-bold border-b-2 border-[#1A1A1A]'
                  : 'text-[#666259] hover:text-[#1A1A1A] font-medium'
              }`}
              id="nav-compare"
            >
              <Scale className="w-3.5 h-3.5" />
              Compare
              {comparedMentorIds.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 text-[10px] bg-[#E2DED4] text-[#1A1A1A] font-bold rounded-full">
                  {comparedMentorIds.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('my-profile')}
              className={`h-full flex items-center gap-1.5 text-xs uppercase tracking-widest transition-all ${
                activeTab === 'my-profile'
                  ? 'text-[#1A1A1A] font-bold border-b-2 border-[#1A1A1A]'
                  : 'text-[#666259] hover:text-[#1A1A1A] font-medium'
              }`}
              id="nav-my-profile"
            >
              My Profile
            </button>

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`h-full flex items-center gap-1.5 text-xs uppercase tracking-widest transition-all ${
                activeTab === 'dashboard'
                  ? 'text-[#1A1A1A] font-bold border-b-2 border-[#1A1A1A]'
                  : 'text-[#666259] hover:text-[#1A1A1A] font-medium'
              }`}
              id="nav-dashboard"
            >
              Dashboard
              {requestsCount > 0 && (
                <span className="ml-1 w-2 h-2 rounded-full bg-[#B84A39]"></span>
              )}
            </button>
          </nav>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <div className="relative">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <input
                  type="text"
                  placeholder="Search skills, research, mentor..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  autoFocus
                  className="w-48 sm:w-64 pl-3 pr-8 py-1.5 bg-[#FAF8F5] border border-[#E2DED4] rounded-lg text-xs font-sans text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-2 text-[#737068] hover:text-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search mentors"
                className="p-2 text-[#1A1A1A] hover:bg-[#EAE6DC] rounded-full transition-colors"
                id="btn-search-toggle"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileMenu(false);
              }}
              aria-label="Notifications"
              className="relative p-2 text-[#1A1A1A] hover:bg-[#EAE6DC] rounded-full transition-colors"
              id="btn-notifications-toggle"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B84A39] rounded-full"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#FFFFFF] border border-[#E2DED4] rounded-xl shadow-xl z-50 p-4 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-[#E2DED4]">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-sm text-[#1A1A1A]">Notifications</span>
                    <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-[#FAF8F5] border border-[#E2DED4] text-[#B84A39] font-bold rounded-full">
                      1 New
                    </span>
                  </div>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-xs text-[#737068] hover:text-black"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="divide-y divide-[#EFECE4] max-h-72 overflow-y-auto custom-scrollbar mt-1">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`py-3 px-1 text-left ${item.unread ? 'bg-[#FAF8F5]' : ''}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#B84A39] shrink-0"></div>
                        <div className="flex-1">
                          <p className="text-xs font-semibold text-[#1A1A1A]">{item.title}</p>
                          <p className="text-xs text-[#5C5850] mt-0.5 leading-relaxed">{item.desc}</p>
                          <span className="text-[10px] uppercase tracking-wider text-[#8C877D] mt-1 block">{item.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-[#E2DED4] text-center">
                  <button
                    onClick={() => {
                      setShowNotifications(false);
                      setActiveTab('dashboard');
                    }}
                    className="text-xs text-[#1A1A1A] font-semibold hover:underline"
                  >
                    View All in Dashboard
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="w-9 h-9 rounded-full overflow-hidden border border-[#D8D3C5] hover:border-[#1A1A1A] transition-colors focus:ring-1 focus:ring-[#1A1A1A]"
              id="user-profile-avatar-btn"
            >
              <img
                src={USER_PROFILE.avatarUrl}
                alt={USER_PROFILE.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-64 bg-[#FFFFFF] border border-[#E2DED4] rounded-xl shadow-xl z-50 p-4 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center gap-3 pb-3 border-b border-[#E2DED4]">
                  <img
                    src={USER_PROFILE.avatarUrl}
                    alt={USER_PROFILE.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-[#E2DED4]"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">{USER_PROFILE.name}</h4>
                    <p className="text-xs text-[#5C5850] truncate max-w-[140px]">
                      {USER_PROFILE.university}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-1 text-[10px] uppercase tracking-wider font-semibold text-[#203A2B]">
                      <CheckCircle className="w-3 h-3 text-[#203A2B]" /> Profile Active
                    </span>
                  </div>
                </div>
                <div className="py-2 space-y-1">
                  <button
                    onClick={() => {
                      setActiveTab('my-profile');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 py-2 text-xs font-medium text-[#1A1A1A] hover:bg-[#FAF8F5] rounded-lg transition-colors flex items-center justify-between"
                  >
                    <span>My Academic Profile</span>
                    <Award className="w-3.5 h-3.5 text-[#737068]" />
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('dashboard');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 py-2 text-xs font-medium text-[#1A1A1A] hover:bg-[#FAF8F5] rounded-lg transition-colors flex items-center justify-between"
                  >
                    <span>Mentorship Requests</span>
                    <span className="text-[10px] bg-[#EFECE4] px-2 py-0.5 rounded-full font-bold">
                      {requestsCount}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('skill-analysis');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-2 py-2 text-xs font-medium text-[#1A1A1A] hover:bg-[#FAF8F5] rounded-lg transition-colors flex items-center justify-between"
                  >
                    <span>Re-analyze Skills</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#B84A39]" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1A1A1A] hover:bg-[#EAE6DC] rounded-lg"
            id="mobile-menu-btn"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2DED4] bg-[#FAF8F5] px-4 py-4 space-y-2">
          <button
            onClick={() => {
              setActiveTab('landing');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold ${
              activeTab === 'landing' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => {
              setActiveTab('find-mentors');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold ${
              activeTab === 'find-mentors' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A]'
            }`}
          >
            Find Mentors (12 Matches)
          </button>
          <button
            onClick={() => {
              setActiveTab('skill-analysis');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold ${
              activeTab === 'skill-analysis' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A]'
            }`}
          >
            Skill Analysis AI
          </button>
          <button
            onClick={() => {
              setActiveTab('compare');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold ${
              activeTab === 'compare' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A]'
            }`}
          >
            Compare Mentors ({comparedMentorIds.length})
          </button>
          <button
            onClick={() => {
              setActiveTab('my-profile');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold ${
              activeTab === 'my-profile' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A]'
            }`}
          >
            My Profile
          </button>
          <button
            onClick={() => {
              setActiveTab('dashboard');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold ${
              activeTab === 'dashboard' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A]'
            }`}
          >
            Dashboard
          </button>
        </div>
      )}
    </header>
  );
};
