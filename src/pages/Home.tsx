import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, Target, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-medium tracking-tight text-zinc-900 mb-6">
          Bridge the Gap Between <span className="italic serif">You</span> and Your <span className="italic serif">Dream Job</span>
        </h1>
        <p className="text-lg text-zinc-600 mb-10 leading-relaxed">
          AI-powered resume analysis that identifies missing skills, calculates match scores, and provides personalized learning paths to help you land your next role.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <Link
            to="/analyze"
            className="px-8 py-4 bg-black text-white rounded-full font-medium flex items-center gap-2 hover:bg-zinc-800 transition-all shadow-lg"
          >
            Start Analysis <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/history"
            className="px-8 py-4 bg-white text-black border border-black/10 rounded-full font-medium hover:bg-zinc-50 transition-all"
          >
            View History
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-6 bg-white rounded-2xl border border-black/5 shadow-sm">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-zinc-900 mb-2">Skill Extraction</h3>
            <p className="text-sm text-zinc-500">Automatically identifies technical and soft skills from any job description.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-black/5 shadow-sm">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-zinc-900 mb-2">Gap Analysis</h3>
            <p className="text-sm text-zinc-500">Compares your resume against requirements to find exactly what's missing.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-black/5 shadow-sm">
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-zinc-900 mb-2">Learning Paths</h3>
            <p className="text-sm text-zinc-500">Get curated course recommendations to fill your skill gaps quickly.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
