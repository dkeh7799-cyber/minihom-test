
import React, { useState } from 'react';
import { PhotoEntry } from '../types';
import { generateNostalgicCaption } from '../services/geminiService';

interface PhotoTabProps {
  photos: PhotoEntry[];
  setPhotos: React.Dispatch<React.SetStateAction<PhotoEntry[]>>;
}

const PhotoTab: React.FC<PhotoTabProps> = ({ photos, setPhotos }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadStatus('이미지를 불러오는 중...');

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      
      setUploadStatus('AI가 감성 캡션을 작성하고 있습니다...');
      const aiCaption = await generateNostalgicCaption(base64);

      const newPhoto: PhotoEntry = {
        id: Date.now().toString(),
        url: base64,
        caption: file.name,
        date: new Date().toLocaleDateString(),
        aiCaption: aiCaption
      };

      setPhotos(prev => [newPhoto, ...prev]);
      setIsUploading(false);
      setUploadStatus('');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Upload Button */}
      <div className="flex items-center gap-4 border-b border-gray-200 pb-4">
        <label className="bg-orange-500 text-white px-4 py-2 rounded text-sm cursor-pointer hover:bg-orange-600 transition-colors">
          사진 올리기
          <input 
            type="file" 
            className="hidden" 
            accept="image/*" 
            onChange={handleFileUpload}
            disabled={isUploading}
          />
        </label>
        {isUploading && (
          <span className="text-xs text-orange-600 animate-pulse font-bold">{uploadStatus}</span>
        )}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 gap-8">
        {photos.map((photo) => (
          <div key={photo.id} className="border border-gray-300 p-4 bg-white shadow-sm flex flex-col gap-3">
            <div className="flex justify-between items-center text-[10px] text-gray-400">
              <span className="font-bold text-gray-600 uppercase">NO. {photo.id.slice(-4)}</span>
              <span>{photo.date}</span>
            </div>
            
            <div className="border border-gray-100 p-1">
              <img src={photo.url} alt={photo.caption} className="w-full max-h-96 object-contain bg-gray-50" />
            </div>

            <div className="p-3 bg-blue-50/50 rounded border border-blue-100 min-h-[60px] flex items-center">
               <p className="text-sm text-gray-800 italic leading-relaxed whitespace-pre-wrap">
                 {photo.aiCaption || photo.caption}
               </p>
            </div>

            <div className="flex justify-end gap-2 text-[10px] text-gray-500">
                <button className="hover:text-blue-500">댓글 달기</button>
                <span>|</span>
                <button className="hover:text-blue-500">스크랩</button>
            </div>
          </div>
        ))}

        {photos.length === 0 && (
          <div className="text-center py-20 text-gray-400 italic">
            사진첩이 비어있어요. 추억을 채워보세요.
          </div>
        )}
      </div>
    </div>
  );
};

export default PhotoTab;
