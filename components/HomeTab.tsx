
import React from 'react';
import { ProfileData, PhotoEntry, DiaryEntry } from '../types';

interface HomeTabProps {
  profile: ProfileData;
  photos: PhotoEntry[];
  diaries: DiaryEntry[];
}

const HomeTab: React.FC<HomeTabProps> = ({ profile, photos, diaries }) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Miniroom Area */}
      <div className="relative h-64 bg-[#f8f9fa] border border-gray-200 rounded-lg overflow-hidden dotted-bg flex items-end justify-center">
        <div className="absolute top-2 left-2 px-2 py-1 bg-white/80 rounded text-[10px] text-gray-500 border border-gray-200">
          Mini-room
        </div>
        
        {/* Isometric Room Mockup */}
        <div className="relative w-full h-full flex items-center justify-center">
             <div className="text-center">
                <div className="text-4xl mb-2">🏠</div>
                <div className="text-xs text-gray-400">당신의 방을 꾸며보세요</div>
                <img 
                  src="https://picsum.photos/seed/minimi/100/100" 
                  alt="Minimi" 
                  className="w-16 h-16 rounded-full mx-auto border-2 border-white shadow-md"
                />
             </div>
        </div>
      </div>

      {/* Updates Section */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-bold text-blue-800 border-b border-gray-200 pb-1">Updated News</h3>
          <ul className="text-xs space-y-1">
            {diaries.slice(0, 3).map(d => (
              <li key={d.id} className="flex justify-between items-center group cursor-pointer hover:bg-gray-50">
                <span className="truncate text-gray-600"><span className="text-orange-500 mr-1">[다이어리]</span> {d.title}</span>
                <span className="text-[9px] text-gray-400">{d.date.slice(-5)}</span>
              </li>
            ))}
            {photos.slice(0, 2).map(p => (
              <li key={p.id} className="flex justify-between items-center group cursor-pointer hover:bg-gray-50">
                <span className="truncate text-gray-600"><span className="text-blue-500 mr-1">[사진첩]</span> {p.caption}</span>
                <span className="text-[9px] text-gray-400">{p.date.slice(-5)}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="bg-gray-50 border border-gray-100 rounded p-3 flex flex-col justify-center items-center">
            <div className="text-[10px] text-gray-400 mb-1">Feeling Status</div>
            <div className="text-2xl">😊</div>
            <div className="text-sm font-bold text-orange-600">{profile.feeling}</div>
        </div>
      </div>
    </div>
  );
};

export default HomeTab;
