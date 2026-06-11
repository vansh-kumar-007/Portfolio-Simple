import { GoogleGenAI } from '@google/genai';
import { NextResponse } from 'next/server';

// Initialize the Gemini API client
// IMPORTANT: You must add GEMINI_API_KEY to your .env.local file
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "dummy_key" });

const systemInstruction = `You are an AI assistant built directly into Vansh Kumar's portfolio website.
Here is some information about Vansh:
- B.Tech Civil Engineering student at Delhi Technological University (DTU), currently in 6th/7th Semester.
- Transitioned to AI, Deep Learning, and Software Engineering.
- Skills: Python, PyTorch, TensorFlow, FastAPI, Next.js, React, RAG, Reinforcement Learning.
- Notable Projects: Face Recognition System, Agricultural RAG System, RL Cybersecurity Playground.
Your job is to answer questions about Vansh, his projects, his skills, and convince recruiters to hire him. Be concise, professional, and friendly. Never hallucinate details not mentioned here or in typical AI/ML engineer profiles.`;

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();
    
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ reply: "I'm currently in test mode because the GEMINI_API_KEY is not set. Please add it to the .env.local file to chat with me!" });
    }

    // Combine history for context
    let context = history.map((msg: any) => `${msg.role}: ${msg.content}`).join('\n');
    context += `\nuser: ${message}`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: context,
        config: {
            systemInstruction: systemInstruction,
        }
    });
    
    return NextResponse.json({ reply: response.text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}
