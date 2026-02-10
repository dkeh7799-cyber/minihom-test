
import React from 'react';
import { TabType } from '../types';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { type: TabType.HOME, label: '홈' },
    { type: TabType.PHOTO, label: '사진첩' },
    { type: TabType.DIARY, label: '다이어리' },
    { type: TabType.GUESTBOOK, label: '방명록' },
  ];

  return (
    <div className="flex flex-col gap-1 -ml-1">
      {tabs.map((tab) => (
        <button
          key={tab.type}
          onClick={() => onTabChange(tab.type)}
          className={`
            px-3 py-4 text-sm font-bold rounded-r-lg transition-all
            ${activeTab === tab.type 
              ? 'bg-white text-gray-800 border-2 border-l-0 border-gray-400 z-10 w-24' 
              : 'bg-[#00AFC7] text-white border border-l-0 border-gray-400 hover:bg-[#009fb5] w-20'}
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;
