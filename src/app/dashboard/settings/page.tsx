"use client";

import { useSession } from "next-auth/react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings, Key, Globe, Bell, Shield, Cpu, Copy, RefreshCw, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const { data: session } = useSession();
  const [showApiKey, setShowApiKey] = useState(false);
  const apiKey = "rec_live_ck7h2m9x4b1p3q5w8d6f0j";

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-light tracking-tight">Settings</h1>
        <p className="text-sm text-neutral-400 mt-1">Manage your project configuration and API access</p>
      </div>

      <Tabs defaultValue="general">
        <TabsList className="bg-white/5">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="api">API Keys</TabsTrigger>
          <TabsTrigger value="models">ML Models</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4 mt-4">
          {/* Profile */}
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader>
              <CardTitle className="text-base">Profile</CardTitle>
              <CardDescription>Your account information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={session?.user?.image || ""} />
                  <AvatarFallback className="bg-teal-500/20 text-teal-400 text-lg">
                    {session?.user?.name?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{session?.user?.name || "User"}</div>
                  <div className="text-sm text-neutral-400">{session?.user?.email || "user@example.com"}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Project Settings */}
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader>
              <CardTitle className="text-base">Project Settings</CardTitle>
              <CardDescription>Configure your recommendation project</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Project Name</Label>
                <Input defaultValue="My Recommendation Engine" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Default Region</Label>
                <Select defaultValue="us-east">
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#16181D] border-white/10">
                    <SelectItem value="us-east">US East (Virginia)</SelectItem>
                    <SelectItem value="us-west">US West (Oregon)</SelectItem>
                    <SelectItem value="eu-west">EU West (Ireland)</SelectItem>
                    <SelectItem value="ap-south">Asia Pacific (Singapore)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="bg-teal-500 hover:bg-teal-400 text-black">Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-4 mt-4">
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Key className="w-4 h-4" />
                API Keys
              </CardTitle>
              <CardDescription>Manage API keys for integrating Recommenday.ai</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Live API Key</Label>
                <div className="flex items-center gap-2">
                  <Input
                    value={showApiKey ? apiKey : "rec_live_****************************"}
                    readOnly
                    className="bg-white/5 border-white/10 font-mono text-sm"
                  />
                  <Button variant="outline" size="icon" className="border-white/10" onClick={() => setShowApiKey(!showApiKey)}>
                    {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                  <Button variant="outline" size="icon" className="border-white/10">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <Separator className="bg-white/5" />

              <div className="space-y-2">
                <Label>Test API Key</Label>
                <div className="flex items-center gap-2">
                  <Input
                    value="rec_test_****************************"
                    readOnly
                    className="bg-white/5 border-white/10 font-mono text-sm"
                  />
                  <Button variant="outline" size="icon" className="border-white/10">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <Button variant="outline" className="border-white/10">
                <RefreshCw className="w-4 h-4 mr-2" />
                Regenerate Keys
              </Button>
            </CardContent>
          </Card>

          {/* API Usage */}
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader>
              <CardTitle className="text-base">API Usage</CardTitle>
              <CardDescription>Current billing period</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-2xl font-medium">1.2M</div>
                  <div className="text-xs text-neutral-400">API Calls</div>
                </div>
                <div>
                  <div className="text-2xl font-medium">45K</div>
                  <div className="text-xs text-neutral-400">Items Indexed</div>
                </div>
                <div>
                  <div className="text-2xl font-medium text-teal-400">99.9%</div>
                  <div className="text-xs text-neutral-400">Uptime</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="models" className="space-y-4 mt-4">
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                ML Model Configuration
              </CardTitle>
              <CardDescription>Configure the recommendation model ensemble</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "Collaborative Filtering (ALS)", enabled: true },
                { name: "Neural CF (BPR)", enabled: true },
                { name: "Content-Based (SBERT)", enabled: true },
                { name: "beeFormer Hybrid", enabled: true },
                { name: "Association Rules", enabled: true },
                { name: "Popularity Model", enabled: false },
                { name: "Periodicity Model", enabled: false },
              ].map((model) => (
                <div key={model.name} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={model.enabled ? "border-emerald-500/30 text-emerald-400" : "border-white/10 text-neutral-500"}>
                      {model.enabled ? "ON" : "OFF"}
                    </Badge>
                    <span className="text-sm">{model.name}</span>
                  </div>
                  <Switch defaultChecked={model.enabled} />
                </div>
              ))}

              <Separator className="bg-white/5" />

              <div className="space-y-2">
                <Label>AI Model (Cerebras)</Label>
                <Select defaultValue="llama-4-scout-17b-16e-instruct">
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#16181D] border-white/10">
                    <SelectItem value="llama-4-scout-17b-16e-instruct">Llama 4 Scout 17B (Best)</SelectItem>
                    <SelectItem value="llama-3.3-70b">Llama 3.3 70B</SelectItem>
                    <SelectItem value="llama3.1-8b">Llama 3.1 8B (Fast)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="bg-teal-500 hover:bg-teal-400 text-black">Save Configuration</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4 mt-4">
          <Card className="bg-[#0f1115] border-white/5">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Model training completed", enabled: true },
                { label: "A/B test significance reached", enabled: true },
                { label: "Anomaly detection alerts", enabled: true },
                { label: "Daily performance digest", enabled: false },
                { label: "API usage warnings", enabled: true },
                { label: "New segment discovered", enabled: false },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between py-2">
                  <span className="text-sm">{pref.label}</span>
                  <Switch defaultChecked={pref.enabled} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
