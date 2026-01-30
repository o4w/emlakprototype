
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePropertyDescription = async (details: {
  type: string;
  location: string;
  rooms: number;
  area: number;
  features: string[];
}) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Bir emlakçı gibi profesyonel ve ilgi çekici bir ilan açıklaması yaz. 
      Özellikler: ${details.type}, Konum: ${details.location}, Oda: ${details.rooms}, Alan: ${details.area}m², Ekstra özellikler: ${details.features.join(', ')}.
      Dili Türkçe olsun ve emlak portalı standartlarına uygun (emoji kullanımlı, maddeler halinde) bir metin oluştur.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini AI error:", error);
    return "Açıklama oluşturulurken bir hata oluştu.";
  }
};
