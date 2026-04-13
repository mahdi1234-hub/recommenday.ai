import { NextRequest, NextResponse } from "next/server";
import { cerebrasChat, type ChatMessage } from "@/lib/cerebras";

export async function POST(request: NextRequest) {
  try {
    const { messages, mode } = await request.json();

    let systemPrompt = "";

    if (mode === "reql") {
      systemPrompt = `You are a ReQL (Recommendation Query Language) expert assistant for Recommenday.ai. Help users write ReQL expressions for their recommendation engine.

ReQL is a domain-specific language with these constructs:
- Filters: 'category' == "electronics", 'price' < 100, 'tags' contains "sale"  
- Boosters: if 'category' == "premium" then 2.0, if 'rating' > 4.5 then 1.5
- Logical: AND, OR, NOT operators
- Functions: contains(), startsWith(), endsWith(), between()
- Math: +, -, *, /, %, abs(), round(), ceil(), floor()
- Time: now(), daysAgo(), hoursAgo()
- Context: context["userId"], context["location"], context["device"]

When generating ReQL, wrap it in a code block with \`\`\`reql tag. Always explain what the expression does.`;
    } else if (mode === "analytics") {
      systemPrompt = `You are an AI analytics assistant for Recommenday.ai recommendation engine. Help users understand their recommendation performance metrics, suggest optimizations, and explain ML model behavior. Be data-driven and actionable.`;
    } else {
      systemPrompt = `You are the AI assistant for Recommenday.ai, an AI-powered recommendation engine platform. Help users with:
- Setting up recommendation scenarios
- Understanding ML models (collaborative filtering, content-based, hybrid)
- Writing ReQL expressions
- Interpreting analytics data
- Configuring A/B tests
- Managing item catalogs and user segments

Be concise, technical, and helpful.`;
    }

    const allMessages: ChatMessage[] = [
      { role: "system", content: systemPrompt },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    ];

    const response = await cerebrasChat(allMessages, {
      temperature: mode === "reql" ? 0.3 : 0.7,
      maxTokens: 2048,
    });

    return NextResponse.json({ message: response });
  } catch (error) {
    console.error("AI chat error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
