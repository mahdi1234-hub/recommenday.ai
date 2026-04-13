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

  const scenarios = await prisma.scenario.findMany({
    where: { projectId },
    include: {
      _count: { select: { recommendations: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(scenarios);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, name, description, type, config, reqlFilter, reqlBooster } = body;

  const validTypes = [
    "ITEMS_TO_USER", "ITEMS_TO_ITEM", "USERS_TO_USER", "USERS_TO_ITEM",
    "NEXT_ITEMS", "POPULAR_ITEMS", "TRENDING_ITEMS", "SEARCH"
  ];

  if (!projectId || !name || !type) {
    return NextResponse.json({ error: "projectId, name, and type required" }, { status: 400 });
  }

  if (!validTypes.includes(type)) {
    return NextResponse.json({ error: `Invalid type. Must be: ${validTypes.join(", ")}` }, { status: 400 });
  }

  const scenario = await prisma.scenario.create({
    data: {
      projectId,
      name,
      description,
      type,
      config: config || {},
      reqlFilter: reqlFilter || null,
      reqlBooster: reqlBooster || null,
    },
  });

  return NextResponse.json(scenario, { status: 201 });
}
