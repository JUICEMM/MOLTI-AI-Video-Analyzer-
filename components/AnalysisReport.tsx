
import React from 'react';
import type { VideoAnalysisData } from '../types';
import StatCard from './StatCard';
import ChartCard from './ChartCard';

// Since Recharts is loaded from a CDN, we need to access it from the window object.
// We declare it here to satisfy TypeScript.
declare const window: { Recharts: any } & Window;

interface AnalysisReportProps {
  data: VideoAnalysisData;
  url: string;
}

const TRAFFIC_COLORS = ['#0ea5e9', '#38bdf8', '#7dd3fc', '#e0f2fe'];
const SENTIMENT_COLORS = { positive: '#38bdf8', neutral: '#94a3b8', negative: '#fb7185' };


const getEmbedUrl = (url: string): string | null => {
  // YouTube
  const youtubeRegex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const youtubeMatch = url.match(youtubeRegex);
  if (youtubeMatch && youtubeMatch[1]) {
    return `https://www.youtube.com/embed/${youtubeMatch[1]}`;
  }

  // Instagram
  const instagramRegex = /(?:https?:\/\/)?(?:www\.)?instagram\.com\/(?:p|reel)\/([a-zA-Z0-9_-]+)/;
  const instagramMatch = url.match(instagramRegex);
  if (instagramMatch && instagramMatch[1]) {
    return `https://www.instagram.com/p/${instagramMatch[1]}/embed`;
  }
  
  // TikTok
  const tiktokRegex = /(?:https?:\/\/)?(?:www\.)?tiktok\.com\/.*?\/video\/(\d+)/;
  const tiktokMatch = url.match(tiktokRegex);
  if (tiktokMatch && tiktokMatch[1]) {
      return `https://www.tiktok.com/embed/v2/${tiktokMatch[1]}`;
  }

  return null;
};


const AnalysisReport: React.FC<AnalysisReportProps> = ({ data, url }) => {
  // Access Recharts from the window object. If it hasn't loaded yet,
  // display a loading message to prevent a crash.
  const Recharts = window.Recharts;
  if (!Recharts) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-slate-400">Loading charts...</p>
      </div>
    );
  }
  const { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } = Recharts;

  const sentimentData = Object.entries(data.engagement.sentiment).map(([name, value]) => ({ name, value }));
  const embedUrl = getEmbedUrl(url);

  const shareUrl = window.location.href;
  const shareTitle = `Insights on "${data.title}" via MOLTI AI Video Analyzer`;
  
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareTitle)}&hashtags=AI,VideoAnalysis,MOLTI`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const linkedinShareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareTitle)}&summary=${encodeURIComponent("Check out this AI-powered video analysis report!")}`;
  
  return (
    <>
      <div className="bg-slate-800 p-8 rounded-3xl shadow-xl border border-slate-700 mb-10 md:flex md:items-center md:space-x-8">
        <div className="md:w-1/3">
          <img src={data.thumbnailUrl} alt="Video Thumbnail" className="w-full rounded-xl shadow-lg border-2 border-slate-700" />
        </div>
        <div className="mt-6 md:mt-0 md:w-2/3">
          <h2 className="text-3xl font-bold text-white mb-2">{data.title}</h2>
          <p className="text-slate-400">This is an AI-generated report analyzing the success factors of a viral video. Use these insights to enhance your own content.</p>
        
          <div className="mt-6 flex items-center gap-4">
            <span className="text-sm font-semibold text-slate-400">SHARE REPORT:</span>
            <a href={twitterShareUrl} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter" className="text-slate-400 hover:text-sky-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
            </a>
            <a href={facebookShareUrl} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook" className="text-slate-400 hover:text-sky-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7.02H7.9v-2.89h2.54V9.84c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.89h-2.33v7.02c4.77-.75 8.44-4.9 8.44-9.9C22 6.53 17.5 2.04 12 2.04z"></path></svg>
            </a>
            <a href={linkedinShareUrl} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn" className="text-slate-400 hover:text-sky-400 transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6.5 21.5h-5v-13h5v13zM4 6.5C2.5 6.5 1.5 5.3 1.5 4s1-2.5 2.5-2.5c1.6 0 2.5 1.2 2.5 2.5 0 1.3-1 2.5-2.5 2.5zm11.5 6c-1 0-2 1-2 2v7h-5v-13h5v2.5c.8-1.1 1.9-2.5 4.5-2.5 4.5 0 5.5 4 5.5 8.5v6.5h-5v-7c0-1.5-1-2.5-2.5-2.5z"></path></svg>
            </a>
          </div>
        </div>
      </div>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <ChartCard title="Reach & Traffic Analysis" className="md:col-span-1">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <StatCard title="Impressions" value={`${(data.reach.impressions / 10000).toFixed(1)}M+`} />
            <StatCard title="Views" value={`${(data.reach.views / 1000).toFixed(1)}K+`} />
            <StatCard title="CTR" value={`${data.reach.ctr}%`} />
            <StatCard title="Watch Time" value={`${(data.engagement.watchTime / 1000).toFixed(1)}K min`} />
          </div>
          <p className="text-center text-slate-400 mb-2">Traffic Source Distribution</p>
          <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data.reach.trafficSources} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {data.reach.trafficSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={TRAFFIC_COLORS[index % TRAFFIC_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Audience Engagement & Reaction" className="md:col-span-1">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <StatCard title="Avg. Duration" value={data.engagement.averageWatchDuration} />
            <StatCard title="Likes" value={data.engagement.likes.toLocaleString()} />
            <StatCard title="Comments" value={data.engagement.comments.toLocaleString()} />
            <StatCard title="Shares" value={data.engagement.shares.toLocaleString()} />
          </div>
          <p className="text-center text-slate-400 mb-2">Comment Sentiment Analysis</p>
          <div style={{ width: '100%', height: 200 }}>
             <ResponsiveContainer>
                <BarChart data={sentimentData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="name" width={60} stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                    <Tooltip cursor={{fill: 'rgba(255, 255, 255, 0.1)'}} contentStyle={{backgroundColor: '#1e293b', border: '1px solid #334155'}} />
                    <Bar dataKey="value" name="Percentage">
                        {sentimentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[entry.name as keyof typeof SENTIMENT_COLORS]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </main>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-4">Content & Structure Evaluation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-bold text-sky-400 mb-2">Golden 30s Hook</h3>
            <p className="text-slate-400">{data.content.golden30SecondsHook}</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-bold text-sky-400 mb-2">Title Analysis</h3>
            <p className="text-slate-400">{data.content.titleAnalysis}</p>
          </div>
          <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-bold text-sky-400 mb-2">Thumbnail Analysis</h3>
            <p className="text-slate-400">{data.content.thumbnailAnalysis}</p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white mb-4">Imitation & Creation Suggestions</h2>
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-sky-400 mb-2">Editing Suggestions</h3>
            <p className="text-slate-400">{data.imitationSuggestions.editingTips}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-sky-400 mb-2">Script & Narrative Template</h3>
            <p className="text-slate-400">{data.imitationSuggestions.scriptTemplate}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-sky-400 mb-2">Visual & Audio Imitation</h3>
            <p className="text-slate-400">{data.imitationSuggestions.audioVisuals}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-sky-400 mb-2">Title & Thumbnail Templates</h3>
            <ul className="list-disc list-inside text-slate-400 space-y-2">
              {data.imitationSuggestions.titleThumbnailTemplates.map((template, index) => (
                <li key={index}>{template}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-4">Analyzed Video</h2>
            {embedUrl ? (
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}> {/* 16:9 Aspect Ratio */}
                    <iframe
                        className="absolute top-0 left-0 w-full h-full rounded-lg"
                        src={embedUrl}
                        title="Analyzed Video Player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                    ></iframe>
                </div>
            ) : (
                <div className="text-center py-8 bg-slate-900 rounded-lg">
                    <p className="text-slate-400">A video preview could not be generated for this URL.</p>
                </div>
            )}
        </div>
      </section>
    </>
  );
};

export default AnalysisReport;
