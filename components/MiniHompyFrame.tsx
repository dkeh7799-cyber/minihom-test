
import React from 'react';

interface Props {
  children: React.ReactNode;
}

const MiniHompyFrame: React.FC<Props> = ({ children }) => {
  return (
    <div className="bg-[#00AFC7] p-8 rounded-2xl minihompy-border shadow-2xl relative w-full h-[700px]">
      <div className="bg-white/10 absolute inset-4 border border-white/20 rounded-xl pointer-events-none"></div>
      <div className="bg-[#f0f0f0] border-2 border-white rounded-xl h-full p-6 shadow-inner relative overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default MiniHompyFrame;
