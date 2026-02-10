
import React, { useState, useEffect } from 'react';
import { TabType, ProfileData, PhotoEntry, DiaryEntry, GuestbookEntry } from './types';
import MiniHompyFrame from './components/MiniHompyFrame';
import Sidebar from './components/Sidebar';
import ProfileSection from './components/ProfileSection';
import HomeTab from './components/HomeTab';
import PhotoTab from './components/PhotoTab';
import DiaryTab from './components/DiaryTab';
import GuestbookTab from './components/GuestbookTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.HOME);
  const [profile, setProfile] = useState<ProfileData>({
    name: 'Gemini Master',
    todayCount: 124,
    totalCount: 5231,
    status: 'Feelings represent who I am.',
    feeling: 'Happy',
    avatarUrl: 'https://picsum.photos/seed/avatar/200/200'
  });

  const [photos, setPhotos] = useState<PhotoEntry[]>([
    {
      id: '1',
      url: 'https://picsum.photos/seed/photo1/600/400',
      caption: 'The sunny afternoon...',
      date: '2024.05.20',
      aiCaption: '햇살이 너무 눈부셔... ㄴr는 오늘두 빛을 본ㄷr... ✨'
    }
  ]);

  const [diaries, setDiaries] = useState<DiaryEntry[]>([
    {
      id: '1',
      title: '비오는 날엔 역시...',
      content: '창밖을 보며 커피 한 잔... 그 시절 노래가 생각나네.',
      date: '2024.05.22',
      mood: 'Rainy'
    }
  ]);

  const [guestbook, setGuestbook] = useState<GuestbookEntry[]>([
    {
      id: '1',
      author: '일촌A',
      content: '홈피 예쁘게 잘 꾸몄네! 퍼가요~♡',
      date: '2024.05.23',
      avatar: 'https://picsum.photos/seed/guest1/50/50'
    }
  ]);

  const renderContent = () => {
    switch (activeTab) {
      case TabType.HOME:
        return <HomeTab profile={profile} photos={photos} diaries={diaries} />;
      case TabType.PHOTO:
        return <PhotoTab photos={photos} setPhotos={setPhotos} />;
      case TabType.DIARY:
        return <DiaryTab diaries={diaries} setDiaries={setDiaries} />;
      case TabType.GUESTBOOK:
        return <GuestbookTab guestbook={guestbook} setGuestbook={setGuestbook} />;
      default:
        return <HomeTab profile={profile} photos={photos} diaries={diaries} />;
    }
  };

  return (
    <div className="flex flex-row relative max-w-6xl w-full">
      <MiniHompyFrame>
        <div className="flex h-full gap-4">
          {/* Left Column: Profile */}
          <div className="w-1/4 h-full">
            <ProfileSection profile={profile} />
          </div>
          
          {/* Center Column: Main Content Area */}
          <div className="flex-1 bg-white border border-gray-300 rounded-lg p-6 relative overflow-y-auto min-h-[500px]">
            <div className="flex justify-between items-center mb-4 border-b pb-2 border-dashed border-gray-300">
              <h2 className="text-xl font-bold text-blue-800 dot-font">
                {activeTab.toUpperCase()}
              </h2>
              <span className="text-sm text-gray-500">http://cyworld.com/gemini_master</span>
            </div>
            {renderContent()}
          </div>
        </div>
      </MiniHompyFrame>

      {/* Tabs Column (Right side, floating) */}
      <div className="flex flex-col gap-1 pt-12">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
};

export default App;
