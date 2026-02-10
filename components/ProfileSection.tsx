
import React from 'react';
import { ProfileData } from '../types';

interface ProfileSectionProps {
  profile: ProfileData;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ profile }) => {
  return (
    <div className="flex flex-col h-full bg-white border border-gray-300 rounded-lg p-4 gap-4">
      {/* Visit Count */}
      <div className="text-[10px] text-center border-b border-dashed border-gray-300 pb-2">
        <span className="text-red-500 font-bold">TODAY {profile.todayCount}</span>
        <span className="mx-1">|</span>
        <span>TOTAL {profile.totalCount}</span>
      </div>

      {/* Profile Image */}
      <div className="aspect-square border border-gray-200 p-1 bg-white">
        <img 
          src={profile.avatarUrl} 
          alt="Profile" 
          className="w-full h-full object-cover grayscale-[0.2]"
        />
      </div>

      {/* Status Message */}
      <div className="text-xs text-gray-700 leading-relaxed italic bg-gray-50 p-2 rounded border border-dotted border-gray-300 min-h-[80px]">
        {profile.status}
      </div>

      {/* Name and Feeling */}
      <div className="mt-auto pt-4 border-t border-dashed border-gray-300 flex flex-col items-center">
        <div className="text-sm font-bold text-blue-900 mb-1">{profile.name}</div>
        <div className="text-[10px] text-gray-500 uppercase flex items-center gap-1">
          <span>Feeling:</span>
          <span className="text-orange-500 font-bold">{profile.feeling}</span>
        </div>
      </div>

      {/* BGM Mockup */}
      <div className="mt-2 p-2 bg-gray-100 rounded text-[9px] text-gray-600 flex items-center justify-between">
        <span className="truncate">🎵 그 시절 우리가 좋아했던 (Inst.)</span>
        <div className="flex gap-1">
          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSection;
