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
  const type = searchParams.get("type");
  const limit = parseInt(searchParams.get("limit") || "100");

  if (!projectId) {
    return NextResponse.json({ error: "projectId required" }, { status: 400 });
  }

  const where: Record<string, unknown> = { projectId };
  if (type) where.type = type;

  const interactions = await prisma.interaction.findMany({
    where,
    include: {
      recUser: { select: { externalId: true } },
      item: { select: { externalId: true, title: true } },
    },
    orderBy: { timestamp: "desc" },
    take: Math.min(limit, 500),
  });

  return NextResponse.json(interactions);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, userId, itemId, type, value, context } = body;

  if (!projectId || !userId || !itemId || !type) {
    return NextResponse.json(
      { error: "projectId, userId, itemId, and type are required" },
      { status: 400 }
    );
  }

  const validTypes = ["VIEW", "PURCHASE", "RATING", "CART_ADD", "BOOKMARK", "SEARCH_CLICK", "LIKE", "DISLIKE"];
  if (!validTypes.includes(type)) {
    return NextResponse.json(
      { error: `Invalid type. Must be one of: ${validTypes.join(", ")}` },
      { status: 400 }
    );
  }

  const interaction = await prisma.interaction.create({
    data: {
      projectId,
      userId,
      itemId,
      type,
      value: value || null,
      context: context || {},
    },
  });

  return NextResponse.json(interaction, { status: 201 });
}
