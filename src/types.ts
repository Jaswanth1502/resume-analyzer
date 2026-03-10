export interface Analysis {
  id?: number;
  resumeText: string;
  jobDescription: string;
  matchedSkills: string[];
  missingSkills: string[];
  score: number;
  recommendations: string;
  createdAt?: string;
}

export interface SkillGapResult {
  matchedSkills: string[];
  missingSkills: string[];
  score: number;
  recommendations: string;
}
