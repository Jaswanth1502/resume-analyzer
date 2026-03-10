import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { FileText, Briefcase, Loader2, AlertCircle } from 'lucide-react';
import { analyzeResume } from '../services/gemini';
import { saveAnalysis } from '../services/api';

export default function AnalysisPage() {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!resume.trim() || !jobDescription.trim()) {
      setError('Please provide both your resume and the job description.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await analyzeResume(resume, jobDescription);
      
      const analysisData = {
        resumeText: resume,
        jobDescription: jobDescription,
        ...result
      };

      await saveAnalysis(analysisData);
      
      // Navigate to results with the data
      navigate('/results', { state: { result: analysisData } });
    } catch (err) {
      console.error(err);
      setError('An error occurred during analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-medium text-zinc-900">New Analysis</h1>
        <p className="text-zinc-500">Paste your resume and the job description to get started.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm">
          <AlertCircle className="w-5 h-5" />
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Resume Input */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-zinc-700 font-medium">
            <FileText className="w-5 h-5" />
            Your Resume
          </div>
          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Paste your resume text here..."
            className="flex-1 min-h-[400px] p-6 bg-white border border-black/5 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-black/5 resize-none text-zinc-800 leading-relaxed"
          />
        </div>

        {/* JD Input */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-zinc-700 font-medium">
            <Briefcase className="w-5 h-5" />
            Job Description
          </div>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            className="flex-1 min-h-[400px] p-6 bg-white border border-black/5 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-black/5 resize-none text-zinc-800 leading-relaxed"
          />
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="px-12 py-4 bg-black text-white rounded-full font-medium flex items-center gap-2 hover:bg-zinc-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            'Run AI Analysis'
          )}
        </button>
      </div>
    </motion.div>
  );
}
