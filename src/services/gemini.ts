import { GoogleGenAI, Type } from "@google/genai";
import { SkillGapResult } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeResume(resume: string, jobDescription: string): Promise<SkillGapResult> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert HR and Technical Recruiter. 
    Analyze the following Resume against the Job Description.
    
    Resume:
    ${resume}
    
    Job Description:
    ${jobDescription}
    
    Tasks:
    1. Extract a list of technical and soft skills from the Job Description.
    2. Identify which of those skills are present in the Resume (matchedSkills).
    3. Identify which of those skills are missing from the Resume (missingSkills).
    4. Provide a match score from 0 to 100 based on the overlap.
    5. Provide specific course or learning resource recommendations for the missing skills.
    
    Return the result in JSON format.
  `;

  const response = await genAI.models.generateContent({
    model,
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          matchedSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Skills found in both resume and job description"
          },
          missingSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Skills required by job description but missing from resume"
          },
          score: {
            type: Type.NUMBER,
            description: "A score from 0 to 100"
          },
          recommendations: {
            type: Type.STRING,
            description: "Markdown formatted course and resource recommendations"
          }
        },
        required: ["matchedSkills", "missingSkills", "score", "recommendations"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text);
}
