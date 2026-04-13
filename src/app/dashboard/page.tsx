"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  BarChart3, Users, Package, Zap, TrendingUp, ArrowUpRight,
  ArrowDownRight, Activity, Clock, Eye
} from "lucide-react";

const stats = [
  { label: "Total Items", value: "24,891", change: "+12.5%", up: true, icon: Package },
  { label: "Active Users", value: "8,432", change: "+8.2%", up: true, icon: Users },
  { label: "Recommendations/s", value: "14,205", change: "+23.1%", up: true, icon: Zap },
  { label: "Avg CTR", value: "4.82%", change: "-0.3%", up: false, icon: TrendingUp },
];

const recentActivity = [
  { type: "interaction", user: "user_4821", action: "purchased", item: "SKU-9281", time: "2m ago" },
  { type: "interaction", user: "user_1092", action: "viewed", item: "SKU-3421", time: "5m ago" },
  { type: "model", user: "System", action: "retrained CF model", item: "ALS v2.4", time: "12m ago" },
  { type: "interaction", user: "user_7723", action: "rated 5 stars", item: "SKU-1182", time: "18m ago" },
  { type: "alert", user: "System", action: "anomaly detected", item: "Segment Alpha", time: "25m ago" },
  { type: "interaction", user: "user_3301", action: "added to cart", item: "SKU-5543", time: "31m ago" },
];

const modelPerformance = [
  { name: "Hybrid Ensemble", accuracy: 96.1, status: "active" },
  { name: "Matrix Factorization", accuracy: 94.2, status: "active" },
  { name: "Neural CF (BPR)", accuracy: 92.8, status: "active" },
  { name: "Content-Based SBERT", accuracy: 89.5, status: "training" },
  { name: "Association Rules", accuracy: 87.3, status: "active" },
];

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="bg-[#0f1115] border-white/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-5 h-5 text-neutral-500" />
                <Badge
                  variant="outline"
                  className={stat.up ? "border-emerald-500/30 text-emerald-400" : "border-red-500/30 text-red-400"}
                >
                  {stat.up ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {stat.change}
                </Badge>
              </div>
              <div className="text-3xl font-medium tracking-tight">{stat.value}</div>
              <div className="text-sm text-neutral-400 mt-1">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Chart Area */}
        <Card className="lg:col-span-2 bg-[#0f1115] border-white/5">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-medium">Recommendation Performance</CardTitle>
                <CardDescription>CTR and impression data over time</CardDescription>
              </div>
              <Tabs defaultValue="7d">
                <TabsList className="bg-white/5">
                  <TabsTrigger value="24h" className="text-xs">24h</TabsTrigger>
                  <TabsTrigger value="7d" className="text-xs">7d</TabsTrigger>
                  <TabsTrigger value="30d" className="text-xs">30d</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            {/* Simulated Chart */}
            <div className="h-64 flex items-end gap-1 px-4">
              {Array.from({ length: 28 }, (_, i) => {
                const seed = ((i * 7 + 13) % 17) / 17;
                const height = 20 + Math.sin(i * 0.5) * 30 + seed * 40;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-teal-500/20 hover:bg-teal-500/40 rounded-t transition-colors cursor-pointer relative group"
                      style={{ height: `${height}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#16181D] border border-white/10 rounded px-2 py-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {Math.floor(height * 100)} impressions
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-4 text-xs text-neutral-500 px-4">
              <span>Apr 1</span>
              <span>Apr 7</span>
              <span>Apr 14</span>
              <span>Apr 21</span>
              <span>Apr 28</span>
            </div>
          </CardContent>
        </Card>

        {/* Model Performance */}
        <Card className="bg-[#0f1115] border-white/5">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Model Ensemble</CardTitle>
            <CardDescription>Active model performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {modelPerformance.map((model) => (
              <div key={model.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">{model.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-teal-400 font-mono">{model.accuracy}%</span>
                    <Badge
                      variant="outline"
                      className={
                        model.status === "active"
                          ? "border-emerald-500/30 text-emerald-400 text-[10px]"
                          : "border-yellow-500/30 text-yellow-400 text-[10px]"
                      }
                    >
                      {model.status}
                    </Badge>
                  </div>
                </div>
                <Progress value={model.accuracy} className="h-1.5" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Activity Feed */}
      <Card className="bg-[#0f1115] border-white/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-medium">Live Activity Feed</CardTitle>
              <CardDescription>Real-time user interactions and system events</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="border-white/10 text-xs">
              <Activity className="w-3 h-3 mr-1" />
              Live
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-center gap-4 py-2 border-b border-white/5 last:border-0">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === "alert" ? "bg-red-400" :
                  activity.type === "model" ? "bg-yellow-400" : "bg-teal-400"
                }`} />
                <div className="flex-1 flex items-center gap-2 text-sm">
                  <span className="font-mono text-xs text-neutral-500">{activity.user}</span>
                  <span className="text-neutral-400">{activity.action}</span>
                  <Badge variant="outline" className="border-white/10 text-xs">{activity.item}</Badge>
                </div>
                <div className="flex items-center gap-1 text-xs text-neutral-500">
                  <Clock className="w-3 h-3" />
                  {activity.time}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
