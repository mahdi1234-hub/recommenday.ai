"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Workflow, Plus, Play, Pause, Settings, ArrowRight, Sparkles, Code2 } from "lucide-react";

const scenarios = [
  { id: "1", name: "Homepage Recommendations", type: "ITEMS_TO_USER", description: "Personalized items for logged-in users on homepage", isActive: true, impressions: 45200, ctr: "5.2%", reqlFilter: "'isActive' == true AND 'stock' > 0" },
  { id: "2", name: "Similar Products", type: "ITEMS_TO_ITEM", description: "Show similar items on product detail pages", isActive: true, impressions: 32100, ctr: "3.8%", reqlFilter: "'category' == context['itemCategory']" },
  { id: "3", name: "Trending Now", type: "TRENDING_ITEMS", description: "Globally trending items across all categories", isActive: true, impressions: 28900, ctr: "6.1%", reqlFilter: null },
  { id: "4", name: "Cart Recommendations", type: "NEXT_ITEMS", description: "Suggest complementary items based on cart contents", isActive: false, impressions: 12400, ctr: "4.5%", reqlFilter: "'price' < context['cartTotal'] * 0.3" },
  { id: "5", name: "User-Based CF", type: "USERS_TO_USER", description: "Find similar users for collaborative recommendations", isActive: true, impressions: 18700, ctr: "4.9%", reqlFilter: null },
  { id: "6", name: "Semantic Search", type: "SEARCH", description: "AI-powered semantic search with personalized ranking", isActive: true, impressions: 56300, ctr: "8.2%", reqlFilter: "'isActive' == true" },
];

const typeColors: Record<string, string> = {
  ITEMS_TO_USER: "border-teal-500/30 text-teal-400",
  ITEMS_TO_ITEM: "border-blue-500/30 text-blue-400",
  USERS_TO_USER: "border-purple-500/30 text-purple-400",
  USERS_TO_ITEM: "border-cyan-500/30 text-cyan-400",
  NEXT_ITEMS: "border-orange-500/30 text-orange-400",
  POPULAR_ITEMS: "border-yellow-500/30 text-yellow-400",
  TRENDING_ITEMS: "border-pink-500/30 text-pink-400",
  SEARCH: "border-emerald-500/30 text-emerald-400",
};

export default function ScenariosPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">Recommendation Scenarios</h1>
          <p className="text-sm text-neutral-400 mt-1">Configure and manage your recommendation pipelines</p>
        </div>
        <Dialog>
          <DialogTrigger>
            <Button size="sm" className="bg-teal-500 hover:bg-teal-400 text-black">
              <Plus className="w-4 h-4 mr-2" />
              New Scenario
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0f1115] border-white/10 max-w-lg">
            <DialogHeader>
              <DialogTitle>Create Scenario</DialogTitle>
              <DialogDescription>Define a new recommendation scenario</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Scenario Name</Label>
                <Input placeholder="e.g., Homepage Recommendations" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Type</Label>
                <Select>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#16181D] border-white/10">
                    <SelectItem value="ITEMS_TO_USER">Items to User</SelectItem>
                    <SelectItem value="ITEMS_TO_ITEM">Items to Item</SelectItem>
                    <SelectItem value="USERS_TO_USER">Users to User</SelectItem>
                    <SelectItem value="NEXT_ITEMS">Next Items</SelectItem>
                    <SelectItem value="TRENDING_ITEMS">Trending Items</SelectItem>
                    <SelectItem value="SEARCH">Semantic Search</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Describe this scenario..." className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>ReQL Filter (optional)</Label>
                <Textarea placeholder="'isActive' == true AND 'stock' > 0" className="bg-white/5 border-white/10 font-mono text-sm" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="border-white/10">Cancel</Button>
              <Button className="bg-teal-500 hover:bg-teal-400 text-black">Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Scenario Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {scenarios.map((scenario) => (
          <Card key={scenario.id} className="bg-[#0f1115] border-white/5 hover:border-white/10 transition-colors group">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className={typeColors[scenario.type] || "border-white/10"}>
                  {scenario.type.replace(/_/g, " ")}
                </Badge>
                <Switch checked={scenario.isActive} />
              </div>
              <CardTitle className="text-base mt-3">{scenario.name}</CardTitle>
              <CardDescription className="text-xs">{scenario.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {scenario.reqlFilter && (
                <div className="bg-black/30 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Code2 className="w-3 h-3 text-teal-400" />
                    <span className="text-[10px] uppercase tracking-widest text-neutral-500">ReQL Filter</span>
                  </div>
                  <code className="text-xs text-teal-400 font-mono">{scenario.reqlFilter}</code>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-lg font-medium">{scenario.impressions.toLocaleString()}</div>
                  <div className="text-[10px] uppercase tracking-widest text-neutral-500">Impressions</div>
                </div>
                <div>
                  <div className="text-lg font-medium text-teal-400">{scenario.ctr}</div>
                  <div className="text-[10px] uppercase tracking-widest text-neutral-500">CTR</div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                <Button variant="ghost" size="sm" className="flex-1 text-xs">
                  <Settings className="w-3 h-3 mr-1" />
                  Configure
                </Button>
                <Button variant="ghost" size="sm" className="flex-1 text-xs text-teal-400">
                  <Play className="w-3 h-3 mr-1" />
                  Test
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
