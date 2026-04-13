"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Layers, Plus, Sparkles, Brain, Users, Package, RefreshCw } from "lucide-react";

const segments = [
  { id: "1", name: "Tech Enthusiasts", type: "SEMANTIC", description: "Users who frequently interact with electronics and gadgets", itemCount: 3420, userCount: 1892, color: "bg-teal-500" },
  { id: "2", name: "Eco-Conscious Shoppers", type: "BEHAVIORAL", description: "Users preferring organic, sustainable, and eco-friendly products", itemCount: 1240, userCount: 2341, color: "bg-emerald-500" },
  { id: "3", name: "Premium Buyers", type: "USER_SEGMENT", description: "High-value users with above-average purchase frequency", itemCount: 890, userCount: 567, color: "bg-purple-500" },
  { id: "4", name: "Casual Browsers", type: "BEHAVIORAL", description: "Users who browse frequently but purchase infrequently", itemCount: 5600, userCount: 4210, color: "bg-blue-500" },
  { id: "5", name: "New Arrivals Interest", type: "ITEM_SEGMENT", description: "Items launched in the last 30 days with growing engagement", itemCount: 456, userCount: 0, color: "bg-orange-500" },
  { id: "6", name: "Deal Seekers", type: "SEMANTIC", description: "AI-discovered cluster of price-sensitive users on sale items", itemCount: 2100, userCount: 3890, color: "bg-pink-500" },
];

const typeConfig: Record<string, string> = {
  USER_SEGMENT: "border-purple-500/30 text-purple-400",
  ITEM_SEGMENT: "border-orange-500/30 text-orange-400",
  BEHAVIORAL: "border-blue-500/30 text-blue-400",
  SEMANTIC: "border-teal-500/30 text-teal-400",
};

export default function SegmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">Semantic Segments</h1>
          <p className="text-sm text-neutral-400 mt-1">AI-discovered clusters with auto-generated names</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-white/10">
            <RefreshCw className="w-4 h-4 mr-2" />
            Re-cluster
          </Button>
          <Dialog>
            <DialogTrigger>
              <Button size="sm" className="bg-teal-500 hover:bg-teal-400 text-black">
                <Plus className="w-4 h-4 mr-2" />
                New Segment
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#0f1115] border-white/10">
              <DialogHeader>
                <DialogTitle>Create Segment</DialogTitle>
                <DialogDescription>Define a new user or item segment</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Segment Name</Label>
                  <Input placeholder="e.g., Premium Electronics" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Type</Label>
                  <Select>
                    <SelectTrigger className="bg-white/5 border-white/10">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#16181D] border-white/10">
                      <SelectItem value="USER_SEGMENT">User Segment</SelectItem>
                      <SelectItem value="ITEM_SEGMENT">Item Segment</SelectItem>
                      <SelectItem value="BEHAVIORAL">Behavioral</SelectItem>
                      <SelectItem value="SEMANTIC">Semantic (AI)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Input placeholder="Describe this segment..." className="bg-white/5 border-white/10" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" className="border-white/10">Cancel</Button>
                <Button className="bg-teal-500 hover:bg-teal-400 text-black">Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* AI Insight */}
      <Card className="bg-gradient-to-r from-teal-500/10 to-purple-500/10 border-teal-500/20">
        <CardContent className="p-4 flex items-center gap-4">
          <Brain className="w-8 h-8 text-teal-400" />
          <div className="flex-1">
            <div className="text-sm font-medium">AI Segmentation Active</div>
            <div className="text-xs text-neutral-400">beeFormer is continuously discovering new behavioral clusters using interaction data + semantic embeddings. Last run: 2 hours ago.</div>
          </div>
          <Button variant="outline" size="sm" className="border-teal-500/30 text-teal-400">
            <Sparkles className="w-4 h-4 mr-2" />
            Run Now
          </Button>
        </CardContent>
      </Card>

      {/* Segment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {segments.map((seg) => (
          <Card key={seg.id} className="bg-[#0f1115] border-white/5 hover:border-white/10 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className={typeConfig[seg.type]}>{seg.type.replace(/_/g, " ")}</Badge>
                <div className={`w-3 h-3 rounded-full ${seg.color}`} />
              </div>
              <CardTitle className="text-base mt-2">{seg.name}</CardTitle>
              <CardDescription className="text-xs">{seg.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {seg.itemCount > 0 && (
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-neutral-500" />
                    <div>
                      <div className="text-lg font-mono">{seg.itemCount.toLocaleString()}</div>
                      <div className="text-[10px] uppercase tracking-widest text-neutral-500">Items</div>
                    </div>
                  </div>
                )}
                {seg.userCount > 0 && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-neutral-500" />
                    <div>
                      <div className="text-lg font-mono">{seg.userCount.toLocaleString()}</div>
                      <div className="text-[10px] uppercase tracking-widest text-neutral-500">Users</div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
