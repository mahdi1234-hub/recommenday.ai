import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { generateSegmentNames } from "@/lib/cerebras";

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

  const segments = await prisma.segment.findMany({
    where: { projectId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(segments);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, name, description, type, criteria } = body;

  const validTypes = ["USER_SEGMENT", "ITEM_SEGMENT", "BEHAVIORAL", "SEMANTIC"];
  if (!projectId || !name || !type) {
    return NextResponse.json({ error: "projectId, name, and type required" }, { status: 400 });
  }
  if (!validTypes.includes(type)) {
    return NextResponse.json({ error: `Invalid type. Must be: ${validTypes.join(", ")}` }, { status: 400 });
  }

  const segment = await prisma.segment.create({
    data: {
      projectId,
      name,
      description,
      type,
      criteria: criteria || {},
    },
  });

  return NextResponse.json(segment, { status: 201 });
}

// AI-powered auto-segmentation endpoint
export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, clusterDescriptions } = body;

  if (!projectId || !clusterDescriptions?.length) {
    return NextResponse.json({ error: "projectId and clusterDescriptions required" }, { status: 400 });
  }

  try {
    const names = await generateSegmentNames(clusterDescriptions);
    return NextResponse.json({ names });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate segment names" }, { status: 500 });
  }
}
