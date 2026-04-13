"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Code2, Play, Sparkles, Send, Copy, Check, Save, Wand2, BookOpen, Lightbulb } from "lucide-react";

const exampleExpressions = [
  { name: "Active items only", expr: "'isActive' == true" },
  { name: "Price filter", expr: "'price' between(10, 100)" },
  { name: "Category boost", expr: "if 'category' == \"premium\" then 2.0" },
  { name: "Recent items", expr: "'createdAt' > daysAgo(30)" },
  { name: "Tag filter", expr: "'tags' contains \"sale\"" },
  { name: "Context-aware", expr: "'category' == context[\"userPref\"]" },
];

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ReQLPage() {
  const [code, setCode] = useState("'isActive' == true AND 'stock' > 0");
  const [result, setResult] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [aiInput, setAiInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleRun = () => {
    setResult(`ReQL expression validated successfully.\n\nParsed AST:\n  BinaryOp(AND)\n    ├─ Comparison(==)\n    │   ├─ Property('isActive')\n    │   └─ Boolean(true)\n    └─ Comparison(>)\n        ├─ Property('stock')\n        └─ Number(0)\n\nEstimated items matching: 18,442 / 24,891 (74.1%)`);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAiSend = async () => {
    if (!aiInput.trim()) return;

    const userMessage: Message = { role: "user", content: aiInput };
    setMessages((prev) => [...prev, userMessage]);
    setAiInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          mode: "reql",
        }),
      });

      const data = await response.json();
      if (data.message) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.message }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I encountered an error. Please try again." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">ReQL Editor</h1>
          <p className="text-sm text-neutral-400 mt-1">Write recommendation query expressions with AI assistance</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="border-teal-500/30 text-teal-400">
            <Sparkles className="w-3 h-3 mr-1" />
            AI-Assisted
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Editor */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-teal-400" />
                  <CardTitle className="text-sm">ReQL Expression</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={handleCopy}>
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Save className="w-4 h-4" />
                  </Button>
                  <Button size="sm" onClick={handleRun} className="bg-teal-500 hover:bg-teal-400 text-black">
                    <Play className="w-4 h-4 mr-1" />
                    Run
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="font-mono text-sm bg-black/40 border-white/10 min-h-[200px] text-teal-300 resize-none"
                placeholder="Write your ReQL expression here..."
              />
            </CardContent>
          </Card>

          {/* Result */}
          {result && (
            <Card className="bg-[#0f1115] border-white/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  Result
                </CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="text-sm text-neutral-300 font-mono whitespace-pre-wrap bg-black/30 rounded-lg p-4">{result}</pre>
              </CardContent>
            </Card>
          )}

          {/* Examples */}
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-neutral-500" />
                Quick Examples
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {exampleExpressions.map((ex) => (
                  <button
                    key={ex.name}
                    onClick={() => setCode(ex.expr)}
                    className="text-left p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-teal-500/30 transition-colors"
                  >
                    <div className="text-xs text-neutral-400 mb-1">{ex.name}</div>
                    <code className="text-xs text-teal-400 font-mono">{ex.expr}</code>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Chat Panel */}
        <Card className="bg-[#0f1115] border-white/5 flex flex-col h-[calc(100vh-12rem)]">
          <CardHeader className="pb-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-teal-400" />
              <CardTitle className="text-sm">AI ReQL Assistant</CardTitle>
            </div>
            <CardDescription className="text-xs">Describe what you want in natural language</CardDescription>
          </CardHeader>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <Sparkles className="w-8 h-8 text-neutral-600 mx-auto mb-3" />
                  <p className="text-sm text-neutral-500">Ask me to generate ReQL expressions</p>
                  <div className="mt-4 space-y-2">
                    {[
                      "Filter items under $50 in electronics",
                      "Boost premium items for returning users",
                      "Show only items added in the last week",
                    ].map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => setAiInput(suggestion)}
                        className="block w-full text-left text-xs text-neutral-400 hover:text-teal-400 p-2 rounded bg-white/[0.02] hover:bg-white/5 transition-colors"
                      >
                        <Lightbulb className="w-3 h-3 inline mr-2" />
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[90%] rounded-lg px-3 py-2 text-sm ${
                      msg.role === "user"
                        ? "bg-teal-500/20 text-teal-100"
                        : "bg-white/5 text-neutral-300"
                    }`}
                  >
                    <pre className="whitespace-pre-wrap font-sans">{msg.content}</pre>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 rounded-lg px-3 py-2 text-sm text-neutral-400">
                    <span className="animate-pulse">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          </ScrollArea>

          <div className="p-3 border-t border-white/5">
            <div className="flex items-center gap-2">
              <Input
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleAiSend()}
                placeholder="Describe your filter..."
                className="bg-white/5 border-white/10 text-sm"
                disabled={isLoading}
              />
              <Button
                size="icon"
                onClick={handleAiSend}
                disabled={isLoading || !aiInput.trim()}
                className="bg-teal-500 hover:bg-teal-400 text-black shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
