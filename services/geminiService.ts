
import { GoogleGenAI, Type } from "@google/genai";
import type { VideoAnalysisData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING, description: "A unique identifier for the video analysis." },
    title: { type: Type.STRING, description: "A compelling, SEO-friendly title for the video." },
    thumbnailUrl: { type: Type.STRING, description: "A placeholder image URL from placehold.co that reflects the video's theme." },
    reach: {
      type: Type.OBJECT,
      properties: {
        impressions: { type: Type.NUMBER, description: "Estimated total impressions for a viral video in this category." },
        ctr: { type: Type.NUMBER, description: "A realistic click-through-rate (CTR) percentage." },
        views: { type: Type.NUMBER, description: "Estimated total views based on impressions and CTR." },
        trafficSources: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              value: { type: Type.NUMBER, description: "Percentage for this source." },
            },
            required: ['name', 'value']
          }
        },
      },
      required: ['impressions', 'ctr', 'views', 'trafficSources']
    },
    engagement: {
        type: Type.OBJECT,
        properties: {
            watchTime: { type: Type.NUMBER, description: "Total watch time in thousands of minutes." },
            averageWatchDuration: { type: Type.STRING, description: "Average view duration in MM:SS format." },
            likes: { type: Type.NUMBER },
            comments: { type: Type.NUMBER },
            shares: { type: Type.NUMBER },
            sentiment: {
                type: Type.OBJECT,
                properties: {
                    positive: { type: Type.NUMBER, description: "Percentage of positive comments." },
                    neutral: { type: Type.NUMBER, description: "Percentage of neutral comments." },
                    negative: { type: Type.NUMBER, description: "Percentage of negative comments." },
                },
                required: ['positive', 'neutral', 'negative']
            },
        },
        required: ['watchTime', 'averageWatchDuration', 'likes', 'comments', 'shares', 'sentiment']
    },
    content: {
        type: Type.OBJECT,
        properties: {
            golden30SecondsHook: { type: Type.STRING, description: "Analysis of the first 30 seconds." },
            titleAnalysis: { type: Type.STRING, description: "Analysis of the video title." },
            thumbnailAnalysis: { type: Type.STRING, description: "Analysis of the video thumbnail." },
        },
        required: ['golden30SecondsHook', 'titleAnalysis', 'thumbnailAnalysis']
    },
    imitationSuggestions: {
        type: Type.OBJECT,
        properties: {
            editingTips: { type: Type.STRING, description: "Actionable editing advice." },
            scriptTemplate: { type: Type.STRING, description: "A template for a video script." },
            audioVisuals: { type: Type.STRING, description: "Suggestions for audio and visual elements." },
            titleThumbnailTemplates: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
            },
        },
        required: ['editingTips', 'scriptTemplate', 'audioVisuals', 'titleThumbnailTemplates']
    },
  },
  required: ['id', 'title', 'thumbnailUrl', 'reach', 'engagement', 'content', 'imitationSuggestions']
};

export const analyzeVideoWithGemini = async (videoUrl: string): Promise<VideoAnalysisData> => {
  const prompt = `
    You are MOLTI AI, a world-class video analyst for platforms like YouTube, TikTok, and Instagram. 
    A user has submitted the following video URL for analysis: "${videoUrl}".

    Although you cannot access the URL directly, analyze the potential topic, audience, and style based on the URL's text. 
    Generate a fictional but realistic and insightful performance report for a viral video on this topic. 
    Provide concrete, actionable advice for creators.

    Your response MUST be a single JSON object that conforms to the provided schema. 
    Do not include any text, markdown, or code block syntax outside the JSON object itself. 
    For 'thumbnailUrl', generate a relevant placeholder URL from 'https://placehold.co/600x400/{color}/{bgColor}?text={text}'.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const data = JSON.parse(jsonText);
    return data as VideoAnalysisData;
  } catch (error) {
    console.error("Error analyzing video with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to analyze video. Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred during video analysis.");
  }
};
