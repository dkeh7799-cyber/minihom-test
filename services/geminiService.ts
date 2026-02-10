
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateNostalgicCaption = async (imageUrl: string): Promise<string> => {
  try {
    // Strip the data:image/...;base64, prefix
    const base64Data = imageUrl.split(',')[1];
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Data,
            },
          },
          {
            text: "이 사진을 보고 2000년대 싸이월드 감성으로 오글거리지만 향수를 불러일으키는 짧은 일기나 캡션을 한글로 작성해줘. 말투는 '~했다...', '~인가보다' 같은 느낌으로. 이모티콘도 적절히 섞어줘 (예: ㄴr는 ㄱr끔 눈물을 흘린ㄷr...)"
          }
        ]
      }
    });

    return response.text || "오늘도 참 맑은 하늘이다... ☁️";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "그 시절 우리가 좋아했던 풍경... ☆";
  }
};

export const getAIGuestbookResponse = async (userMessage: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `미니홈피 일촌이 방명록을 남겼어: "${userMessage}". 이 친구에게 아주 다정하고 장난기 가득한 2000년대 감성 말투로 답변을 짧게 달아줘.`,
    });
    return response.text || "들렀다 가요~ 퍼가요~♡";
  } catch (error) {
    return "퍼가요~♡";
  }
};
