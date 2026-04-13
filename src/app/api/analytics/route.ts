import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { analyzeRecommendationPerformance } from "@/lib/cerebras";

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

  // Aggregate analytics data
  const [
    totalItems,
    totalUsers,
    totalInteractions,
    totalRecommendations,
    interactionsByType,
    recentRecommendations,
  ] = await Promise.all([
    prisma.item.count({ where: { projectId } }),
    prisma.recUser.count({ where: { projectId } }),
    prisma.interaction.count({ where: { projectId } }),
    prisma.recommendation.count({ where: { projectId } }),
    prisma.interaction.groupBy({
      by: ["type"],
      where: { projectId },
      _count: { type: true },
    }),
    prisma.recommendation.findMany({
      where: { projectId },
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        latencyMs: true,
        createdAt: true,
        scenarioId: true,
        scenario: { select: { name: true, type: true } },
      },
    }),
  ]);

  // Calculate metrics
  const avgLatency = recentRecommendations.length > 0
    ? recentRecommendations.reduce((sum, r) => sum + (r.latencyMs || 0), 0) / recentRecommendations.length
    : 0;

  const interactionBreakdown = interactionsByType.reduce((acc, item) => {
    acc[item.type] = item._count.type;
    return acc;
  }, {} as Record<string, number>);

  return NextResponse.json({
    overview: {
      totalItems,
      totalUsers,
      totalInteractions,
      totalRecommendations,
      avgLatencyMs: Math.round(avgLatency),
    },
    interactionBreakdown,
    recentRecommendations: recentRecommendations.slice(0, 20),
  });
}

// AI-powered analytics insights
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { metrics } = body;

  if (!metrics) {
    return NextResponse.json({ error: "metrics required" }, { status: 400 });
  }

  try {
    const insights = await analyzeRecommendationPerformance(metrics);
    return NextResponse.json({ insights });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate insights" }, { status: 500 });
  }
}
