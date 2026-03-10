import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { History as HistoryIcon, ArrowRight, Calendar, Target, Loader2 } from 'lucide-react';
import { getHistory } from '../services/api';
import { Analysis } from '../types';

export default function HistoryPage() {
  const [history, setHistory] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getHistory();
        setHistory(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const handleView = (analysis: Analysis) => {
    navigate('/results', { state: { result: analysis } });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-medium text-zinc-900">Analysis History</h1>
        <p className="text-zinc-500">Review your past resume comparisons and progress.</p>
      </div>

      {history.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-black/5 shadow-sm text-center">
          <div className="w-16 h-16 bg-zinc-50 text-zinc-300 rounded-full flex items-center justify-center mx-auto mb-4">
            <HistoryIcon className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-medium text-zinc-900 mb-2">No history yet</h3>
          <p className="text-zinc-500 mb-6">Run your first analysis to see it here.</p>
          <button
            onClick={() => navigate('/analyze')}
            className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-zinc-800 transition-all"
          >
            Start New Analysis
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => handleView(item)}
              className="group bg-white p-6 rounded-2xl border border-black/5 shadow-sm hover:border-black/20 transition-all cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-zinc-50 rounded-xl flex flex-col items-center justify-center text-zinc-400">
                  <span className="text-lg font-bold text-zinc-900">{Math.round(item.score)}%</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm text-zinc-400 mb-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(item.createdAt!).toLocaleDateString()}
                  </div>
                  <h3 className="font-semibold text-zinc-900 line-clamp-1 max-w-md">
                    {item.jobDescription.substring(0, 80)}...
                  </h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs flex items-center gap-1 text-emerald-600 font-medium">
                      <Target className="w-3 h-3" /> {item.matchedSkills.length} Matched
                    </span>
                    <span className="text-xs text-zinc-400">
                      {item.missingSkills.length} Missing
                    </span>
                  </div>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 group-hover:bg-black group-hover:text-white transition-all">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
