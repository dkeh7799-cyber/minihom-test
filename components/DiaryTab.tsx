
import React, { useState } from 'react';
import { DiaryEntry } from '../types';

interface DiaryTabProps {
  diaries: DiaryEntry[];
  setDiaries: React.Dispatch<React.SetStateAction<DiaryEntry[]>>;
}

const DiaryTab: React.FC<DiaryTabProps> = ({ diaries, setDiaries }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [mood, setMood] = useState('Good');

  const handleAddDiary = () => {
    if (!newContent) return;
    
    const diary: DiaryEntry = {
      id: Date.now().toString(),
      title: newTitle || '제목 없음',
      content: newContent,
      date: new Date().toLocaleDateString(),
      mood: mood
    };

    setDiaries(prev => [diary, ...prev]);
    setNewTitle('');
    setNewContent('');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Diary Input */}
      <div className="bg-gray-50 p-4 border border-gray-200 rounded-lg flex flex-col gap-3">
        <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="제목"
              className="flex-1 border p-2 text-sm rounded"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <select 
              className="border p-2 text-sm rounded bg-white"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
            >
              <option>Good</option>
              <option>Happy</option>
              <option>Sad</option>
              <option>Lonely</option>
              <option>Cool</option>
            </select>
        </div>
        <textarea 
          placeholder="오늘의 생각은..."
          className="w-full border p-2 text-sm h-24 rounded resize-none"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
        ></textarea>
        <button 
          onClick={handleAddDiary}
          className="bg-blue-600 text-white py-2 rounded text-sm font-bold hover:bg-blue-700 transition-colors"
        >
          기록하기
        </button>
      </div>

      {/* Diary List */}
      <div className="flex flex-col gap-4">
        {diaries.map(diary => (
          <div key={diary.id} className="border-l-4 border-blue-500 pl-4 py-2 bg-white flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-gray-400">{diary.date}</span>
              <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">{diary.mood}</span>
            </div>
            <h4 className="font-bold text-gray-800 text-sm">{diary.title}</h4>
            <p className="text-sm text-gray-600 leading-relaxed mt-1">
              {diary.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiaryTab;
