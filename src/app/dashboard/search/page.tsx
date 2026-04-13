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
import { Search, Sparkles, Zap, Settings, Brain, ArrowRight } from "lucide-react";

const searchResults = [
  { id: "SKU-9281", title: "Wireless Noise-Cancelling Headphones", category: "Electronics", score: 0.98, method: "semantic" },
  { id: "SKU-4421", title: "Bluetooth Over-Ear Headphones", category: "Electronics", score: 0.94, method: "semantic" },
  { id: "SKU-1182", title: "Portable Wireless Speaker", category: "Electronics", score: 0.87, method: "hybrid" },
  { id: "SKU-7832", title: "USB-C Audio Adapter", category: "Accessories", score: 0.82, method: "keyword" },
  { id: "SKU-2244", title: "Music Journal Notebook", category: "Stationery", score: 0.71, method: "semantic" },
];

export default function SearchPage() {
  const [query, setQuery] = useState("wireless headphones for running");
  const [searched, setSearched] = useState(true);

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
                onKeyDown={(e) => e.key === "Enter" && setSearched(true)}
                placeholder="Search with natural language: 'eco-friendly jackets for extreme cold'"
                className="pl-12 h-12 bg-white/5 border-white/10 text-base"
              />
            </div>
            <Button onClick={() => setSearched(true)} className="h-12 bg-teal-500 hover:bg-teal-400 text-black px-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          {searched && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-400">
                  Found <span className="text-white font-medium">5</span> results for &quot;{query}&quot;
                </span>
                <Badge variant="outline" className="border-white/10 text-xs">
                  <Zap className="w-3 h-3 mr-1" />
                  8.2ms
                </Badge>
              </div>

              {searchResults.map((result, i) => (
                <Card key={result.id} className="bg-[#0f1115] border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
                  <CardContent className="p-4 flex items-start gap-4">
                    <div className="text-2xl font-light text-neutral-600 w-8">{i + 1}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{result.title}</span>
                        <Badge variant="outline" className="border-white/10 text-[10px]">{result.category}</Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-neutral-500">
                        <span className="font-mono">{result.id}</span>
                        <span>Score: <span className="text-teal-400">{result.score.toFixed(2)}</span></span>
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
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-teal-400 group-hover:translate-x-1 transition-all" />
                  </CardContent>
                </Card>
              ))}
            </>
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

          <Card className="bg-gradient-to-br from-teal-500/10 to-transparent border-teal-500/20">
            <CardContent className="p-4">
              <Sparkles className="w-5 h-5 text-teal-400 mb-2" />
              <div className="text-sm font-medium mb-1">Query Understanding</div>
              <div className="text-xs text-neutral-400 leading-relaxed">
                The AI interprets &quot;{query}&quot; as a search for <span className="text-teal-400">wireless audio devices</span> suitable for <span className="text-teal-400">active/sports use</span>.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
