"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, TrendingUp, Eye, ShoppingCart, MousePointer, Clock, ArrowUpRight, ArrowDownRight } from "lucide-react";

const metrics = [
  { label: "Total Impressions", value: "1.2M", change: "+18.3%", up: true, icon: Eye },
  { label: "Click-Through Rate", value: "4.82%", change: "+0.5%", up: true, icon: MousePointer },
  { label: "Conversion Rate", value: "2.14%", change: "+1.2%", up: true, icon: ShoppingCart },
  { label: "Avg Latency", value: "8.4ms", change: "-2.1ms", up: true, icon: Clock },
];

const scenarioMetrics = [
  { name: "Homepage Recs", impressions: "452K", ctr: "5.2%", conversion: "2.8%", revenue: "$42,100" },
  { name: "Similar Products", impressions: "321K", ctr: "3.8%", conversion: "1.9%", revenue: "$28,400" },
  { name: "Semantic Search", impressions: "563K", ctr: "8.2%", conversion: "3.1%", revenue: "$51,200" },
  { name: "Trending Now", impressions: "289K", ctr: "6.1%", conversion: "2.4%", revenue: "$35,800" },
  { name: "Cart Recs", impressions: "124K", ctr: "4.5%", conversion: "2.1%", revenue: "$18,900" },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">Analytics</h1>
          <p className="text-sm text-neutral-400 mt-1">Real-time recommendation performance metrics</p>
        </div>
        <Select defaultValue="7d">
          <SelectTrigger className="w-32 bg-[#0f1115] border-white/10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-[#16181D] border-white/10">
            <SelectItem value="24h">Last 24h</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <Card key={m.label} className="bg-[#0f1115] border-white/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <m.icon className="w-5 h-5 text-neutral-500" />
                <Badge variant="outline" className={m.up ? "border-emerald-500/30 text-emerald-400" : "border-red-500/30 text-red-400"}>
                  {m.up ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {m.change}
                </Badge>
              </div>
              <div className="text-3xl font-medium tracking-tight">{m.value}</div>
              <div className="text-sm text-neutral-400 mt-1">{m.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="bg-[#0f1115] border-white/5">
          <CardHeader>
            <CardTitle className="text-lg font-medium">Impressions Over Time</CardTitle>
            <CardDescription>Daily recommendation impressions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-end gap-1">
              {Array.from({ length: 30 }, (_, i) => {
                const height = 30 + Math.sin(i * 0.3) * 25 + ((i * 13 + 7) % 19) / 19 * 35;
                return (
                  <div key={i} className="flex-1 bg-teal-500/20 hover:bg-teal-500/40 rounded-t transition-colors cursor-pointer" style={{ height: `${height}%` }} />
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#0f1115] border-white/5">
          <CardHeader>
            <CardTitle className="text-lg font-medium">CTR by Model Type</CardTitle>
            <CardDescription>Click-through rate per algorithm</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Hybrid Ensemble", ctr: 5.8, color: "bg-teal-500" },
                { name: "Collaborative Filtering", ctr: 4.9, color: "bg-blue-500" },
                { name: "Content-Based", ctr: 3.7, color: "bg-purple-500" },
                { name: "Popular/Trending", ctr: 6.1, color: "bg-pink-500" },
                { name: "Association Rules", ctr: 3.2, color: "bg-orange-500" },
              ].map((m) => (
                <div key={m.name} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span>{m.name}</span>
                    <span className="font-mono text-teal-400">{m.ctr}%</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full ${m.color} rounded-full transition-all`} style={{ width: `${m.ctr * 10}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scenario Performance Table */}
      <Card className="bg-[#0f1115] border-white/5">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Scenario Performance</CardTitle>
          <CardDescription>Detailed metrics per recommendation scenario</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs font-medium text-neutral-500 uppercase tracking-wider py-3 px-4">Scenario</th>
                  <th className="text-right text-xs font-medium text-neutral-500 uppercase tracking-wider py-3 px-4">Impressions</th>
                  <th className="text-right text-xs font-medium text-neutral-500 uppercase tracking-wider py-3 px-4">CTR</th>
                  <th className="text-right text-xs font-medium text-neutral-500 uppercase tracking-wider py-3 px-4">Conversion</th>
                  <th className="text-right text-xs font-medium text-neutral-500 uppercase tracking-wider py-3 px-4">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {scenarioMetrics.map((s) => (
                  <tr key={s.name} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="py-3 px-4 font-medium text-sm">{s.name}</td>
                    <td className="py-3 px-4 text-right font-mono text-sm">{s.impressions}</td>
                    <td className="py-3 px-4 text-right font-mono text-sm text-teal-400">{s.ctr}</td>
                    <td className="py-3 px-4 text-right font-mono text-sm">{s.conversion}</td>
                    <td className="py-3 px-4 text-right font-mono text-sm text-emerald-400">{s.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
