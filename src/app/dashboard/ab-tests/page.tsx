"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { GitBranch, Plus, Play, Pause, CheckCircle, Trophy, TrendingUp, Users } from "lucide-react";

const abTests = [
  {
    id: "1", name: "Hybrid vs Pure CF", status: "RUNNING",
    description: "Compare hybrid ensemble against pure collaborative filtering",
    variants: [
      { name: "Control (Hybrid)", traffic: 50, impressions: 24500, ctr: 5.2, conversions: 1274 },
      { name: "Variant A (Pure CF)", traffic: 50, impressions: 24200, ctr: 4.1, conversions: 992 },
    ],
    startDate: "2024-04-01", confidence: 94.2,
  },
  {
    id: "2", name: "beeFormer Cold Start", status: "RUNNING",
    description: "Test beeFormer transformer for cold-start users vs content-based",
    variants: [
      { name: "Control (Content-Based)", traffic: 50, impressions: 12100, ctr: 3.5, conversions: 423 },
      { name: "Variant A (beeFormer)", traffic: 50, impressions: 12300, ctr: 4.8, conversions: 590 },
    ],
    startDate: "2024-04-05", confidence: 97.8,
  },
  {
    id: "3", name: "Search Ranking Test", status: "COMPLETED",
    description: "Test personalized search ranking vs BM25 baseline",
    variants: [
      { name: "Control (BM25)", traffic: 50, impressions: 45200, ctr: 6.1, conversions: 2757 },
      { name: "Variant A (Personalized)", traffic: 50, impressions: 44800, ctr: 8.2, conversions: 3673 },
    ],
    startDate: "2024-03-15", confidence: 99.5,
  },
  {
    id: "4", name: "Diversity vs Relevance", status: "DRAFT",
    description: "Test if more diverse recommendations improve long-term engagement",
    variants: [
      { name: "Control (High Relevance)", traffic: 50, impressions: 0, ctr: 0, conversions: 0 },
      { name: "Variant A (High Diversity)", traffic: 50, impressions: 0, ctr: 0, conversions: 0 },
    ],
    startDate: null, confidence: 0,
  },
];

const statusConfig: Record<string, { color: string; icon: typeof Play }> = {
  RUNNING: { color: "border-emerald-500/30 text-emerald-400", icon: Play },
  COMPLETED: { color: "border-blue-500/30 text-blue-400", icon: CheckCircle },
  DRAFT: { color: "border-neutral-500/30 text-neutral-400", icon: Pause },
  PAUSED: { color: "border-yellow-500/30 text-yellow-400", icon: Pause },
};

export default function ABTestsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">A/B Tests</h1>
          <p className="text-sm text-neutral-400 mt-1">Experiment with recommendation strategies</p>
        </div>
        <Dialog>
          <DialogTrigger>
            <Button size="sm" className="bg-teal-500 hover:bg-teal-400 text-black">
              <Plus className="w-4 h-4 mr-2" />
              New Test
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0f1115] border-white/10 max-w-lg">
            <DialogHeader>
              <DialogTitle>Create A/B Test</DialogTitle>
              <DialogDescription>Set up a new recommendation experiment</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Test Name</Label>
                <Input placeholder="e.g., Hybrid vs Neural CF" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="What are you testing?" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Traffic Split</Label>
                <Slider defaultValue={[50]} max={100} step={5} />
                <div className="flex justify-between text-xs text-neutral-500">
                  <span>Control: 50%</span>
                  <span>Variant: 50%</span>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="border-white/10">Cancel</Button>
              <Button className="bg-teal-500 hover:bg-teal-400 text-black">Create Test</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Test Cards */}
      <div className="space-y-4">
        {abTests.map((test) => {
          const config = statusConfig[test.status];
          const winner = test.status === "COMPLETED"
            ? test.variants.reduce((a, b) => (a.ctr > b.ctr ? a : b))
            : null;

          return (
            <Card key={test.id} className="bg-[#0f1115] border-white/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <GitBranch className="w-5 h-5 text-neutral-500" />
                    <div>
                      <CardTitle className="text-base">{test.name}</CardTitle>
                      <CardDescription className="text-xs mt-1">{test.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={config.color}>{test.status}</Badge>
                    {test.confidence > 0 && (
                      <Badge variant="outline" className="border-teal-500/30 text-teal-400">
                        {test.confidence}% confidence
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {test.variants.map((variant, i) => (
                    <div
                      key={i}
                      className={`p-4 rounded-lg border ${
                        winner && winner.name === variant.name
                          ? "border-teal-500/30 bg-teal-500/5"
                          : "border-white/5 bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium">{variant.name}</span>
                        {winner && winner.name === variant.name && (
                          <Trophy className="w-4 h-4 text-teal-400" />
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <div className="text-lg font-mono">{variant.impressions.toLocaleString()}</div>
                          <div className="text-[10px] uppercase tracking-widest text-neutral-500">Impressions</div>
                        </div>
                        <div>
                          <div className="text-lg font-mono text-teal-400">{variant.ctr}%</div>
                          <div className="text-[10px] uppercase tracking-widest text-neutral-500">CTR</div>
                        </div>
                        <div>
                          <div className="text-lg font-mono">{variant.conversions.toLocaleString()}</div>
                          <div className="text-[10px] uppercase tracking-widest text-neutral-500">Conversions</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
