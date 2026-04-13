const CEREBRAS_API_KEY = process.env.CEREBRAS_API_KEY;
const CEREBRAS_BASE_URL = "https://api.cerebras.ai/v1";

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function cerebrasChat(messages: ChatMessage[], options?: {
  temperature?: number;
  maxTokens?: number;
  model?: string;
}) {
  const model = options?.model || "llama-4-scout-17b-16e-instruct";
  
  const response = await fetch(`${CEREBRAS_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${CEREBRAS_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: options?.temperature ?? 0.7,
      max_completion_tokens: options?.maxTokens ?? 2048,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Cerebras API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content as string;
}

export async function generateReQLFromNaturalLanguage(description: string): Promise<string> {
  const systemPrompt = `You are a ReQL (Recommendation Query Language) expert. Convert natural language descriptions into ReQL filter/booster expressions. 

ReQL is a domain-specific language for recommendation engines with these constructs:
- Filters: 'category' == "electronics", 'price' < 100, 'tags' contains "sale"
- Boosters: if 'category' == "premium" then 2.0, if 'rating' > 4.5 then 1.5
- Logical: AND, OR, NOT operators
- Functions: contains(), startsWith(), endsWith(), between()
- Math: +, -, *, /, %, abs(), round(), ceil(), floor()
- Time: now(), daysAgo(), hoursAgo()
- Context: context["userId"], context["location"], context["device"]

Return ONLY the ReQL expression, no explanation.`;

  return cerebrasChat([
    { role: "system", content: systemPrompt },
    { role: "user", content: description },
  ], { temperature: 0.3 });
}

export async function generateSegmentNames(clusterDescriptions: string[]): Promise<string[]> {
  const systemPrompt = `You are a marketing expert. Given descriptions of item/user clusters, generate clear, meaningful segment names. Return a JSON array of names.`;

  const result = await cerebrasChat([
    { role: "system", content: systemPrompt },
    { role: "user", content: `Generate segment names for these clusters:\n${clusterDescriptions.map((d, i) => `${i + 1}. ${d}`).join("\n")}` },
  ], { temperature: 0.5 });

  try {
    return JSON.parse(result);
  } catch {
    return clusterDescriptions.map((_, i) => `Segment ${i + 1}`);
  }
}

export async function analyzeRecommendationPerformance(metrics: Record<string, number>): Promise<string> {
  const systemPrompt = `You are a recommendation engine analytics expert. Analyze the given performance metrics and provide actionable insights. Be concise and data-driven.`;

  return cerebrasChat([
    { role: "system", content: systemPrompt },
    { role: "user", content: `Analyze these recommendation metrics:\n${JSON.stringify(metrics, null, 2)}` },
  ], { temperature: 0.6 });
}

export const CEREBRAS_MODELS = [
  { id: "llama-4-scout-17b-16e-instruct", name: "Llama 4 Scout 17B", description: "Best for complex reasoning and code generation" },
  { id: "llama-3.3-70b", name: "Llama 3.3 70B", description: "High-quality general purpose model" },
  { id: "llama3.1-8b", name: "Llama 3.1 8B", description: "Fast, efficient for simple tasks" },
] as const;
