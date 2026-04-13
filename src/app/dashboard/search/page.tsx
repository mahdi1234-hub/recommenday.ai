"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Search, Sparkles, Zap, Settings, Brain, ArrowRight, Loader2 } from "lucide-react";

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  score: number;
  method: string;
  tags: string[];
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchMeta, setSearchMeta] = useState<{ query: string; latencyMs: number; totalResults: number } | null>(null);
  const [aiExplanation, setAiExplanation] = useState("");

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsSearching(true);
    setResults([]);
    setAiExplanation("");

    const startTime = Date.now();

    try {
      // Use AI to generate semantic search results
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{
            role: "user",
            content: `You are a semantic search engine for an e-commerce recommendation platform. The user searched for: "${query}"

Generate exactly 6 relevant product search results as a JSON array. Each result should have:
- id: a unique SKU like "SKU-XXXX" 
- title: product name that matches the search intent
- description: 1-2 sentence product description
- category: product category
- score: relevance score between 0.60 and 0.99
- method: one of "semantic", "hybrid", or "keyword"
- tags: array of 2-3 relevant tags

Sort by score descending. Make the results diverse but relevant to "${query}".
Return ONLY the JSON array, no other text.`
          }],
          mode: "general",
        }),
      });

      const data = await response.json();
      const latencyMs = Date.now() - startTime;

      if (data.message) {
        // Parse the JSON results from the AI response
        try {
          // Extract JSON array from the response (handle markdown code blocks)
          let jsonStr = data.message;
          const jsonMatch = jsonStr.match(/\[[\s\S]*\]/);
          if (jsonMatch) {
            jsonStr = jsonMatch[0];
          }
          const parsed = JSON.parse(jsonStr) as SearchResult[];
          setResults(parsed);
          setSearchMeta({ query, latencyMs, totalResults: parsed.length });
        } catch {
          // If JSON parsing fails, show the raw response as explanation
          setAiExplanation(data.message);
          setResults([]);
          setSearchMeta({ query, latencyMs, totalResults: 0 });
        }
      }

      // Also get AI explanation of the search
      const explainResponse = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{
            role: "user",
            content: `In 1-2 short sentences, explain how you interpreted the search query "${query}" for a product recommendation engine. What intent did you detect? What categories are relevant?`
          }],
          mode: "general",
        }),
      });

      const explainData = await explainResponse.json();
      if (explainData.message) {
        setAiExplanation(explainData.message);
      }
    } catch (error) {
      console.error("Search error:", error);
      setSearchMeta({ query, latencyMs: Date.now() - startTime, totalResults: 0 });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">Semantic Search</h1>
          <p className="text-sm text-neutral-400 mt-1">AI-powered search with intent understanding and personalized ranking</p>
        </div>
        <Badge variant="outline" className="border-teal-500/30 text-teal-400">
          <Brain className="w-3 h-3 mr-1" />
          LLM-Enhanced
        </Badge>
      </div>

      {/* Search Bar */}
      <Card className="bg-[#0f1115] border-white/5">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Search with natural language: 'eco-friendly jackets for extreme cold' or anything you want..."
                className="pl-12 h-12 bg-white/5 border-white/10 text-base"
              />
            </div>
            <Button
              onClick={handleSearch}
              disabled={isSearching || !query.trim()}
              className="h-12 bg-teal-500 hover:bg-teal-400 text-black px-6"
            >
              {isSearching ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 mr-2" />
              )}
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          {isSearching && (
            <div className="flex items-center justify-center py-16">
              <div className="flex items-center gap-3">
                <Loader2 className="w-5 h-5 text-teal-400 animate-spin" />
                <span className="text-neutral-400">AI is analyzing your query...</span>
              </div>
            </div>
          )}

          {searchMeta && !isSearching && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-400">
                  Found <span className="text-white font-medium">{searchMeta.totalResults}</span> results for &quot;{searchMeta.query}&quot;
                </span>
                <Badge variant="outline" className="border-white/10 text-xs">
                  <Zap className="w-3 h-3 mr-1" />
                  {searchMeta.latencyMs}ms
                </Badge>
              </div>

              {results.map((result, i) => (
                <Card key={result.id || i} className="bg-[#0f1115] border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
                  <CardContent className="p-4 flex items-start gap-4">
                    <div className="text-2xl font-light text-neutral-600 w-8">{i + 1}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{result.title}</span>
                        <Badge variant="outline" className="border-white/10 text-[10px]">{result.category}</Badge>
                      </div>
                      <p className="text-xs text-neutral-400 mb-2">{result.description}</p>
                      <div className="flex items-center gap-3 text-xs text-neutral-500">
                        <span className="font-mono">{result.id}</span>
                        <span>Score: <span className="text-teal-400">{typeof result.score === "number" ? result.score.toFixed(2) : result.score}</span></span>
                        <Badge
                          variant="outline"
                          className={
                            result.method === "semantic" ? "border-teal-500/20 text-teal-400 text-[10px]" :
                            result.method === "hybrid" ? "border-purple-500/20 text-purple-400 text-[10px]" :
                            "border-orange-500/20 text-orange-400 text-[10px]"
                          }
                        >
                          {result.method}
                        </Badge>
                      </div>
                      {result.tags && result.tags.length > 0 && (
                        <div className="flex gap-1 mt-2">
                          {result.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="border-teal-500/20 text-teal-400 text-[10px]">{tag}</Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-teal-400 group-hover:translate-x-1 transition-all" />
                  </CardContent>
                </Card>
              ))}

              {results.length === 0 && !isSearching && searchMeta && (
                <Card className="bg-[#0f1115] border-white/5">
                  <CardContent className="p-8 text-center">
                    <Search className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
                    <p className="text-neutral-400">No results found. Try a different search query.</p>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {!searchMeta && !isSearching && (
            <Card className="bg-[#0f1115] border-white/5">
              <CardContent className="p-12 text-center">
                <Search className="w-12 h-12 text-neutral-700 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Search Anything</h3>
                <p className="text-sm text-neutral-400 mb-6">Type any query in natural language. The AI will understand your intent and find relevant products.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {[
                    "wireless headphones for running",
                    "eco-friendly kitchen essentials",
                    "premium gifts under $100",
                    "gaming accessories",
                    "winter jackets for hiking",
                    "smart home devices",
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => { setQuery(suggestion); }}
                      className="text-xs text-neutral-400 hover:text-teal-400 px-3 py-1.5 rounded-full bg-white/5 hover:bg-teal-500/10 border border-white/5 hover:border-teal-500/30 transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Config Sidebar */}
        <div className="space-y-4">
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-neutral-500" />
                <CardTitle className="text-sm">Search Configuration</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Semantic Search</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Fuzzy Matching</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Personalized Ranking</Label>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-white/5" />
              <div className="space-y-2">
                <Label className="text-sm">Semantic Weight</Label>
                <Slider defaultValue={[70]} max={100} step={5} />
                <div className="flex justify-between text-[10px] text-neutral-500">
                  <span>Keyword</span>
                  <span>Semantic</span>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Result Diversity</Label>
                <Slider defaultValue={[30]} max={100} step={5} />
                <div className="flex justify-between text-[10px] text-neutral-500">
                  <span>Relevant</span>
                  <span>Diverse</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {aiExplanation && (
            <Card className="bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20">
              <CardContent className="p-4">
                <Sparkles className="w-5 h-5 text-teal-400 mb-2" />
                <div className="text-sm font-medium mb-1">Query Understanding</div>
                <div className="text-xs text-neutral-400 leading-relaxed">
                  {aiExplanation}
                </div>
              </CardContent>
            </Card>
          )}

          {!aiExplanation && (
            <Card className="bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20">
              <CardContent className="p-4">
                <Brain className="w-5 h-5 text-teal-400 mb-2" />
                <div className="text-sm font-medium mb-1">AI-Powered Search</div>
                <div className="text-xs text-neutral-400 leading-relaxed">
                  Our semantic search uses Cerebras LLM to understand the intent behind your queries. Try searching for anything - the AI will find relevant results.
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
