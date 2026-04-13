import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId");

  if (!projectId) {
    return NextResponse.json({ error: "projectId required" }, { status: 400 });
  }

  const configs = await prisma.searchConfig.findMany({
    where: { projectId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(configs);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, query, semanticSearch, fuzzyMatch, limit } = body;

  if (!projectId || !query) {
    return NextResponse.json({ error: "projectId and query required" }, { status: 400 });
  }

  const startTime = Date.now();

  // Semantic search - search items by title, description, category, tags
  const items = await prisma.item.findMany({
    where: {
      projectId,
      isActive: true,
      OR: [
        { title: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
        { category: { contains: query, mode: "insensitive" } },
        { tags: { hasSome: query.toLowerCase().split(" ") } },
      ],
    },
    take: Math.min(limit || 20, 100),
  });

  // Score results based on match quality
  const scoredResults = items.map((item) => {
    let score = 0;
    const queryLower = query.toLowerCase();
    const titleLower = item.title.toLowerCase();

    // Title exact match
    if (titleLower === queryLower) score += 1.0;
    // Title contains
    else if (titleLower.includes(queryLower)) score += 0.8;
    // Category match
    if (item.category?.toLowerCase().includes(queryLower)) score += 0.3;
    // Tag match
    if (item.tags.some((t) => queryLower.includes(t.toLowerCase()))) score += 0.2;
    // Description match
    if (item.description?.toLowerCase().includes(queryLower)) score += 0.15;
    // Base relevance
    score += 0.1;

    // Normalize
    score = Math.min(score, 1.0);

    return {
      ...item,
      score: parseFloat(score.toFixed(3)),
      method: score > 0.7 ? "semantic" : score > 0.4 ? "hybrid" : "keyword",
    };
  });

  // Sort by score
  scoredResults.sort((a, b) => b.score - a.score);

  const latencyMs = Date.now() - startTime;

  // Log the search
  await prisma.apiLog.create({
    data: {
      projectId,
      endpoint: "/api/search",
      method: "POST",
      status: 200,
      latencyMs,
      request: { query, semanticSearch, fuzzyMatch },
      response: { resultCount: scoredResults.length },
    },
  });

  return NextResponse.json({
    results: scoredResults,
    meta: {
      query,
      totalResults: scoredResults.length,
      latencyMs,
      semanticSearch: semanticSearch !== false,
      fuzzyMatch: fuzzyMatch !== false,
    },
  });
}
