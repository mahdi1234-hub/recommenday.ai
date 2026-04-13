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

  const users = await prisma.recUser.findMany({
    where: { projectId },
    include: {
      _count: { select: { interactions: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, externalId, properties, segments } = body;

  if (!projectId || !externalId) {
    return NextResponse.json({ error: "projectId and externalId required" }, { status: 400 });
  }

  const user = await prisma.recUser.create({
    data: {
      projectId,
      externalId,
      properties: properties || {},
      segments: segments || [],
    },
  });

  return NextResponse.json(user, { status: 201 });
}
