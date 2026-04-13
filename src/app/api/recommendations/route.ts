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
  const scenarioId = searchParams.get("scenarioId");
  const limit = parseInt(searchParams.get("limit") || "50");

  if (!projectId) {
    return NextResponse.json({ error: "projectId required" }, { status: 400 });
  }

  const where: Record<string, unknown> = { projectId };
  if (scenarioId) where.scenarioId = scenarioId;

  const recommendations = await prisma.recommendation.findMany({
    where,
    include: {
      scenario: { select: { name: true, type: true } },
      recUser: { select: { externalId: true } },
      item: { select: { externalId: true, title: true } },
    },
    orderBy: { createdAt: "desc" },
    take: Math.min(limit, 200),
  });

  return NextResponse.json(recommendations);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, userId, itemId, scenarioId, results, score, latencyMs, abTestId, variant } = body;

  if (!projectId) {
    return NextResponse.json({ error: "projectId required" }, { status: 400 });
  }

  const startTime = Date.now();

  // Simple recommendation logic - in production this would call ML models
  let recommendedItems;
  if (scenarioId) {
    const scenario = await prisma.scenario.findUnique({ where: { id: scenarioId } });

    if (scenario?.type === "TRENDING_ITEMS" || scenario?.type === "POPULAR_ITEMS") {
      // Get most interacted items
      const topItems = await prisma.interaction.groupBy({
        by: ["itemId"],
        where: { projectId },
        _count: { itemId: true },
        orderBy: { _count: { itemId: "desc" } },
        take: 10,
      });
      const itemIds = topItems.map((t) => t.itemId);
      recommendedItems = await prisma.item.findMany({
        where: { id: { in: itemIds }, isActive: true },
      });
    } else if (scenario?.type === "ITEMS_TO_ITEM" && itemId) {
      // Get items in the same category
      const sourceItem = await prisma.item.findUnique({ where: { id: itemId } });
      recommendedItems = await prisma.item.findMany({
        where: {
          projectId,
          category: sourceItem?.category,
          id: { not: itemId },
          isActive: true,
        },
        take: 10,
      });
    } else {
      // Default: return recent active items
      recommendedItems = await prisma.item.findMany({
        where: { projectId, isActive: true },
        orderBy: { createdAt: "desc" },
        take: 10,
      });
    }
  } else {
    recommendedItems = await prisma.item.findMany({
      where: { projectId, isActive: true },
      orderBy: { createdAt: "desc" },
      take: 10,
    });
  }

  const computedLatency = Date.now() - startTime;

  const recommendation = await prisma.recommendation.create({
    data: {
      projectId,
      userId: userId || null,
      itemId: itemId || null,
      scenarioId: scenarioId || null,
      results: recommendedItems.map((item) => ({
        itemId: item.id,
        externalId: item.externalId,
        title: item.title,
        score: Math.random() * 0.5 + 0.5,
      })),
      score: score || null,
      latencyMs: latencyMs || computedLatency,
      abTestId: abTestId || null,
      variant: variant || null,
    },
  });

  return NextResponse.json(recommendation, { status: 201 });
}
