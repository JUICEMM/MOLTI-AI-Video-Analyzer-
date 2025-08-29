
import React, { useState, useCallback } from 'react';
import type { VideoAnalysisData } from './types';
import { analyzeVideoWithGemini } from './services/geminiService';
import LoadingSpinner from './components/LoadingSpinner';
import SubscriptionModal from './components/SubscriptionModal';
import AnalysisReport from './components/AnalysisReport';

const FREE_ANALYSIS_LIMIT = 3;

const App: React.FC = () => {
  const [video, setVideo] = useState<VideoAnalysisData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [url, setUrl] = useState<string>('');
  const [analysisCount, setAnalysisCount] = useState<number>(0);
  const [isPremiumUser] = useState<boolean>(false); // Simulating user status
  const [showSubscriptionModal, setShowSubscriptionModal] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleAnalyze = useCallback(async () => {
    try {
      new URL(url);
    } catch (_) {
      setErrorMessage('Please enter a valid video URL.');
      return;
    }
    setErrorMessage('');
    setVideo(null);

    if (analysisCount >= FREE_ANALYSIS_LIMIT && !isPremiumUser) {
      setShowSubscriptionModal(true);
      return;
    }

    setLoading(true);
    try {
      const analysisData = await analyzeVideoWithGemini(url);
      setVideo(analysisData);
      setAnalysisCount(prevCount => prevCount + 1);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, [url, analysisCount, isPremiumUser]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-sky-400 leading-tight tracking-tight">MOLTI AI Video Analyzer</h1>
          <p className="text-lg text-slate-400 mt-2 max-w-2xl mx-auto">
            Unlock the secrets of viral videos with data-driven insights and actionable creation advice.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste a YouTube, TikTok, or IG video URL..."
              className="w-full sm:w-2/3 px-5 py-3 rounded-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all"
            />
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3 bg-sky-500 hover:bg-sky-600 rounded-full font-bold text-lg text-white transition-all duration-300 transform hover:scale-105 shadow-lg disabled:bg-slate-600 disabled:cursor-not-allowed disabled:scale-100"
            >
              Analyze Video
            </button>
          </div>
          {errorMessage && (
            <p className="text-red-500 mt-2 text-sm">{errorMessage}</p>
          )}
          {!isPremiumUser && (
             <p className="text-slate-500 mt-2 text-sm">
                Free analyses remaining today: {Math.max(0, FREE_ANALYSIS_LIMIT - analysisCount)} / {FREE_ANALYSIS_LIMIT}
             </p>
          )}
        </header>

        {video && <AnalysisReport data={video} url={url} />}
      </div>
      
      {showSubscriptionModal && (
        <SubscriptionModal onClose={() => setShowSubscriptionModal(false)} />
      )}
    </div>
  );
};

export default App;
