"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Package, Plus, Search, MoreHorizontal, Upload, Download, Trash2, Edit, Eye, Filter } from "lucide-react";

const mockItems = [
  { id: "item_001", externalId: "SKU-9281", title: "Wireless Noise-Cancelling Headphones", category: "Electronics", tags: ["audio", "premium"], isActive: true, interactions: 1420, createdAt: "2024-03-15" },
  { id: "item_002", externalId: "SKU-3421", title: "Organic Cotton T-Shirt", category: "Clothing", tags: ["organic", "casual"], isActive: true, interactions: 892, createdAt: "2024-03-14" },
  { id: "item_003", externalId: "SKU-1182", title: "Stainless Steel Water Bottle", category: "Accessories", tags: ["eco", "sport"], isActive: true, interactions: 2103, createdAt: "2024-03-12" },
  { id: "item_004", externalId: "SKU-5543", title: "Smart Fitness Tracker", category: "Electronics", tags: ["fitness", "wearable"], isActive: false, interactions: 567, createdAt: "2024-03-10" },
  { id: "item_005", externalId: "SKU-7789", title: "Bamboo Cutting Board Set", category: "Kitchen", tags: ["eco", "cooking"], isActive: true, interactions: 334, createdAt: "2024-03-08" },
  { id: "item_006", externalId: "SKU-2244", title: "Vintage Leather Journal", category: "Stationery", tags: ["premium", "gift"], isActive: true, interactions: 1891, createdAt: "2024-03-05" },
];

export default function ItemsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const filteredItems = mockItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.externalId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">Item Catalog</h1>
          <p className="text-sm text-neutral-400 mt-1">Manage your recommendation item database</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-white/10">
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" size="sm" className="border-white/10">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Dialog>
            <DialogTrigger>
              <Button size="sm" className="bg-teal-500 hover:bg-teal-400 text-black">
                <Plus className="w-4 h-4 mr-2" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#0f1115] border-white/10 max-w-lg">
              <DialogHeader>
                <DialogTitle>Add New Item</DialogTitle>
                <DialogDescription>Add an item to your recommendation catalog</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>External ID</Label>
                  <Input placeholder="SKU-XXXX" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input placeholder="Product name" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="Product description for content-based filtering..." className="bg-white/5 border-white/10" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select>
                      <SelectTrigger className="bg-white/5 border-white/10">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#16181D] border-white/10">
                        <SelectItem value="electronics">Electronics</SelectItem>
                        <SelectItem value="clothing">Clothing</SelectItem>
                        <SelectItem value="accessories">Accessories</SelectItem>
                        <SelectItem value="kitchen">Kitchen</SelectItem>
                        <SelectItem value="stationery">Stationery</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Image URL</Label>
                    <Input placeholder="https://..." className="bg-white/5 border-white/10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Tags (comma-separated)</Label>
                  <Input placeholder="premium, sale, new" className="bg-white/5 border-white/10" />
                </div>
                <div className="flex items-center gap-2">
                  <Switch defaultChecked />
                  <Label>Active</Label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" className="border-white/10">Cancel</Button>
                <Button className="bg-teal-500 hover:bg-teal-400 text-black">Add Item</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-[#0f1115] border-white/5">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
              <Input
                placeholder="Search items by name, ID, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/5 border-white/10"
              />
            </div>
            <Button variant="outline" size="sm" className="border-white/10">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            {selectedItems.length > 0 && (
              <Button variant="outline" size="sm" className="border-red-500/30 text-red-400">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete ({selectedItems.length})
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="bg-[#0f1115] border-white/5">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedItems.length === filteredItems.length && filteredItems.length > 0}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedItems(filteredItems.map((i) => i.id));
                      } else {
                        setSelectedItems([]);
                      }
                    }}
                  />
                </TableHead>
                <TableHead>External ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead>Interactions</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id} className="border-white/5 hover:bg-white/[0.02]">
                  <TableCell>
                    <Checkbox
                      checked={selectedItems.includes(item.id)}
                      onCheckedChange={() => toggleItem(item.id)}
                    />
                  </TableCell>
                  <TableCell className="font-mono text-xs text-neutral-400">{item.externalId}</TableCell>
                  <TableCell className="font-medium">{item.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-white/10 text-xs">{item.category}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="border-teal-500/20 text-teal-400 text-[10px]">{tag}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{item.interactions.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={item.isActive ? "border-emerald-500/30 text-emerald-400" : "border-neutral-500/30 text-neutral-500"}
                    >
                      {item.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-[#16181D] border-white/10">
                        <DropdownMenuItem><Eye className="w-4 h-4 mr-2" />View</DropdownMenuItem>
                        <DropdownMenuItem><Edit className="w-4 h-4 mr-2" />Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-400"><Trash2 className="w-4 h-4 mr-2" />Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
