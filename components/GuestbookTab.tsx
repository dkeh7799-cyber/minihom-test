
import React, { useState } from 'react';
import { GuestbookEntry } from '../types';
import { getAIGuestbookResponse } from '../services/geminiService';

interface GuestbookTabProps {
  guestbook: GuestbookEntry[];
  setGuestbook: React.Dispatch<React.SetStateAction<GuestbookEntry[]>>;
}

const GuestbookTab: React.FC<GuestbookTabProps> = ({ guestbook, setGuestbook }) => {
  const [newMessage, setNewMessage] = useState('');
  const [isAiReplying, setIsAiReplying] = useState(false);

  const handleAddMessage = async () => {
    if (!newMessage.trim()) return;

    const userEntry: GuestbookEntry = {
      id: Date.now().toString(),
      author: '방문객',
      content: newMessage,
      date: new Date().toLocaleDateString(),
      avatar: `https://picsum.photos/seed/${Date.now()}/50/50`
    };

    setGuestbook(prev => [userEntry, ...prev]);
    setNewMessage('');
    setIsAiReplying(true);

    // AI logic simulation
    const aiResponseText = await getAIGuestbookResponse(newMessage);
    const aiEntry: GuestbookEntry = {
      id: (Date.now() + 1).toString(),
      author: 'Gemini Master (주인장)',
      content: aiResponseText,
      date: new Date().toLocaleDateString(),
      avatar: 'https://picsum.photos/seed/avatar/200/200'
    };

    setTimeout(() => {
      setGuestbook(prev => [aiEntry, ...prev]);
      setIsAiReplying(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Input Area */}
      <div className="bg-[#f2f2f2] p-4 rounded-lg border border-gray-300 flex flex-col gap-2">
        <textarea 
          placeholder="방명록을 남겨주세요... (주인장이 AI의 도움을 받아 답장을 해줄지도?)"
          className="w-full border p-2 text-sm h-20 rounded resize-none focus:outline-blue-400"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        ></textarea>
        <div className="flex justify-between items-center">
            <span className="text-[10px] text-gray-400 italic">비방/욕설은 금지입니다 :)</span>
            <button 
              onClick={handleAddMessage}
              disabled={isAiReplying}
              className="bg-orange-500 text-white px-6 py-2 rounded text-sm font-bold hover:bg-orange-600 disabled:opacity-50"
            >
              확인
            </button>
        </div>
      </div>

      {/* Messages List */}
      <div className="flex flex-col gap-4">
        {isAiReplying && (
          <div className="text-center text-xs text-blue-500 animate-bounce">
            주인장이 답변을 작성하고 있어요... ✍️
          </div>
        )}
        
        {guestbook.map(msg => (
          <div key={msg.id} className="border-b border-dashed border-gray-200 pb-4 flex gap-4">
            <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden shrink-0 border border-gray-200">
              <img src={msg.avatar} alt="avatar" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-blue-800">{msg.author}</span>
                <span className="text-[10px] text-gray-400">{msg.date}</span>
              </div>
              <p className="text-sm text-gray-700 bg-gray-50/50 p-2 rounded border border-dotted border-gray-200">
                {msg.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuestbookTab;
