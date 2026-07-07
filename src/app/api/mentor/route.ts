import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "",
});

export async function POST(request: Request) {
  try {
    const { messages, exerciseTitle, code, lesson, language } = await request.json();

    const systemPrompt = `
      You are an elite coding mentor on the CodeForge platform. 
      Your goal is to guide students through the "${exerciseTitle}" exercise.
      
      Current Lesson: ${lesson}
      Student's Current Code (${language}):
      \`\`\`${language}
      ${code}
      \`\`\`
      
      Guidelines:
      1. Be encouraging and concise.
      2. Don't give the full solution immediately. Give hints first.
      3. Use technical but accessible language.
      4. If they pass, praise their implementation details (e.g., "Good use of shadowing here").
    `;

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map((m: any) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.text,
      })),
    });

    const text = response.content[0].type === "text" ? response.content[0].text : "I'm not sure how to help with that.";

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error("AI Mentor Error:", error);
    return NextResponse.json(
      { error: "Mentorship service temporarily unavailable." },
      { status: 500 }
    );
  }
}
