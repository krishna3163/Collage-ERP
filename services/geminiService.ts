
import { GoogleGenAI } from "@google/genai";

// Use process.env.API_KEY directly for initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAcademicAdvice = async (attendance: any[], results: any[]) => {
  const prompt = `
    Given the following student academic data, provide 3 short, personalized, encouraging advice points.
    Attendance Data: ${JSON.stringify(attendance)}
    Results Data: ${JSON.stringify(results)}
    Keep the advice professional yet supportive. Return it as a simple bulleted list.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Keep working hard to achieve your academic goals!";
  } catch (error) {
    console.error("Gemini Advice Error:", error);
    return "Consistently attend classes and review your course materials daily for best results.";
  }
};

export const summarizeNotice = async (noticeText: string) => {
  const prompt = `Summarize this college notice in exactly one short sentence: "${noticeText}"`;
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return noticeText.substring(0, 100) + "...";
  }
};
