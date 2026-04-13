"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Users, Plus, Search, UserCircle, Activity, ShoppingCart, Eye, Star } from "lucide-react";

const mockUsers = [
  { id: "user_4821", segments: ["High Value", "Tech Enthusiast"], totalInteractions: 342, lastActive: "2m ago", purchases: 28, avgRating: 4.5 },
  { id: "user_1092", segments: ["Browser", "Fashion"], totalInteractions: 128, lastActive: "5m ago", purchases: 8, avgRating: 3.8 },
  { id: "user_7723", segments: ["Power User", "Premium"], totalInteractions: 891, lastActive: "18m ago", purchases: 67, avgRating: 4.9 },
  { id: "user_3301", segments: ["New User"], totalInteractions: 15, lastActive: "31m ago", purchases: 1, avgRating: 4.0 },
  { id: "user_5592", segments: ["Returning", "Deal Seeker"], totalInteractions: 234, lastActive: "1h ago", purchases: 19, avgRating: 3.5 },
  { id: "user_8814", segments: ["High Value", "Organic"], totalInteractions: 567, lastActive: "2h ago", purchases: 45, avgRating: 4.7 },
];

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = mockUsers.filter((u) =>
    u.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.segments.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">User Profiles</h1>
          <p className="text-sm text-neutral-400 mt-1">Track user behavior and recommendation history</p>
        </div>
        <Dialog>
          <DialogTrigger>
            <Button size="sm" className="bg-teal-500 hover:bg-teal-400 text-black">
              <Plus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0f1115] border-white/10">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
              <DialogDescription>Register a user in the recommendation system</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>External User ID</Label>
                <Input placeholder="user_XXXX" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Properties (JSON)</Label>
                <Input placeholder='{"age": 25, "location": "NYC"}' className="bg-white/5 border-white/10" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" className="border-white/10">Cancel</Button>
              <Button className="bg-teal-500 hover:bg-teal-400 text-black">Add User</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: "8,432", icon: Users },
          { label: "Active Today", value: "2,891", icon: Activity },
          { label: "Avg Interactions", value: "34.2", icon: Eye },
          { label: "Avg Purchase Rate", value: "12.8%", icon: ShoppingCart },
        ].map((stat) => (
          <Card key={stat.label} className="bg-[#0f1115] border-white/5">
            <CardContent className="p-4 flex items-center gap-4">
              <stat.icon className="w-8 h-8 text-neutral-500" />
              <div>
                <div className="text-2xl font-medium">{stat.value}</div>
                <div className="text-xs text-neutral-400">{stat.label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
        <Input
          placeholder="Search users by ID or segment..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-[#0f1115] border-white/5"
        />
      </div>

      {/* Table */}
      <Card className="bg-[#0f1115] border-white/5">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead>User</TableHead>
                <TableHead>Segments</TableHead>
                <TableHead>Interactions</TableHead>
                <TableHead>Purchases</TableHead>
                <TableHead>Avg Rating</TableHead>
                <TableHead>Last Active</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((user) => (
                <TableRow key={user.id} className="border-white/5 hover:bg-white/[0.02] cursor-pointer">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-teal-500/10 text-teal-400 text-xs">
                          {user.id.slice(-2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-mono text-sm">{user.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {user.segments.map((seg) => (
                        <Badge key={seg} variant="outline" className="border-teal-500/20 text-teal-400 text-[10px]">{seg}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{user.totalInteractions}</TableCell>
                  <TableCell className="font-mono text-sm">{user.purchases}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      <span className="font-mono text-sm">{user.avgRating}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-neutral-400 text-sm">{user.lastActive}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
