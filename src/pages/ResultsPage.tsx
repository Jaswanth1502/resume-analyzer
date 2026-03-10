import { useLocation, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { CheckCircle2, XCircle, BookOpen, ArrowLeft, Download } from 'lucide-react';
import Markdown from 'react-markdown';
import { Analysis } from '../types';

export default function ResultsPage() {
  const location = useLocation();
  const result = location.state?.result as Analysis;

  if (!result) {
    return <Navigate to="/analyze" />;
  }

  const chartData = [
    { name: 'Matched', value: result.matchedSkills.length, fill: '#10b981' },
    { name: 'Missing', value: result.missingSkills.length, fill: '#ef4444' },
  ];

  const barData = [
    {
      name: 'Skills',
      Matched: result.matchedSkills.length,
      Missing: result.missingSkills.length,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <Link to="/analyze" className="text-sm text-zinc-500 hover:text-black flex items-center gap-1 mb-2">
            <ArrowLeft className="w-4 h-4" /> Back to Analysis
          </Link>
          <h1 className="text-3xl font-medium text-zinc-900">Analysis Results</h1>
        </div>
        <button className="px-6 py-2 bg-white border border-black/10 rounded-full text-sm font-medium hover:bg-zinc-50 transition-all flex items-center gap-2">
          <Download className="w-4 h-4" /> Export PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Score Card */}
        <div className="lg:col-span-1 bg-white p-8 rounded-3xl border border-black/5 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="relative w-48 h-48 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-zinc-900">{Math.round(result.score)}%</span>
              <span className="text-xs text-zinc-400 uppercase tracking-widest font-medium">Match Score</span>
            </div>
          </div>
          <p className="text-zinc-600 text-sm">
            Your resume matches <span className="font-semibold text-emerald-600">{result.matchedSkills.length}</span> skills 
            and is missing <span className="font-semibold text-red-500">{result.missingSkills.length}</span> required skills.
          </p>
        </div>

        {/* Skills Lists */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-600 font-semibold mb-4">
              <CheckCircle2 className="w-5 h-5" />
              Matched Skills
            </div>
            <div className="flex flex-wrap gap-2">
              {result.matchedSkills.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full border border-emerald-100">
                  {skill}
                </span>
              ))}
              {result.matchedSkills.length === 0 && <span className="text-zinc-400 text-sm italic">No matches found.</span>}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
            <div className="flex items-center gap-2 text-red-500 font-semibold mb-4">
              <XCircle className="w-5 h-5" />
              Missing Skills
            </div>
            <div className="flex flex-wrap gap-2">
              {result.missingSkills.map((skill, i) => (
                <span key={i} className="px-3 py-1 bg-red-50 text-red-700 text-xs font-medium rounded-full border border-red-100">
                  {skill}
                </span>
              ))}
              {result.missingSkills.length === 0 && <span className="text-zinc-400 text-sm italic">Perfect match! No missing skills.</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm mb-8">
        <div className="flex items-center gap-2 text-zinc-900 font-semibold mb-6">
          <BookOpen className="w-6 h-6 text-amber-500" />
          Personalized Recommendations
        </div>
        <div className="prose prose-zinc max-w-none prose-sm">
          <Markdown>{result.recommendations}</Markdown>
        </div>
      </div>

      {/* Comparison Chart */}
      <div className="bg-white p-8 rounded-3xl border border-black/5 shadow-sm">
        <h3 className="text-lg font-semibold text-zinc-900 mb-6">Skill Distribution</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} layout="vertical" margin={{ left: 20, right: 20 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" hide />
              <Tooltip cursor={{ fill: 'transparent' }} />
              <Legend />
              <Bar dataKey="Matched" stackId="a" fill="#10b981" radius={[4, 0, 0, 4]} />
              <Bar dataKey="Missing" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
