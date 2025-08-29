
export interface TrafficSource {
  name: string;
  value: number;
}

export interface Sentiment {
  positive: number;
  neutral: number;
  negative: number;
}

export interface Reach {
  impressions: number;
  ctr: number;
  views: number;
  trafficSources: TrafficSource[];
}

export interface Engagement {
  watchTime: number; // in minutes
  averageWatchDuration: string;
  likes: number;
  comments: number;
  shares: number;
  sentiment: Sentiment;
}

export interface ContentEvaluation {
  golden30SecondsHook: string;
  titleAnalysis: string;
  thumbnailAnalysis: string;
}

export interface ImitationSuggestions {
  editingTips: string;
  scriptTemplate: string;
  audioVisuals: string;
  titleThumbnailTemplates: string[];
}

export interface VideoAnalysisData {
  id: string;
  title: string;
  thumbnailUrl: string;
  reach: Reach;
  engagement: Engagement;
  content: ContentEvaluation;
  imitationSuggestions: ImitationSuggestions;
}
