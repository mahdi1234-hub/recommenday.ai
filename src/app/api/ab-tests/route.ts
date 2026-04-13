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

  const tests = await prisma.aBTest.findMany({
    where: { projectId },
    include: {
      _count: { select: { recommendations: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(tests);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, name, description, variants, traffic } = body;

  if (!projectId || !name) {
    return NextResponse.json({ error: "projectId and name required" }, { status: 400 });
  }

  const test = await prisma.aBTest.create({
    data: {
      projectId,
      name,
      description,
      variants: variants || [
        { name: "Control", traffic: 50 },
        { name: "Variant A", traffic: 50 },
      ],
      traffic: traffic || { split: [50, 50] },
    },
  });

  return NextResponse.json(test, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { id, status, metrics } = body;

  if (!id) {
    return NextResponse.json({ error: "id required" }, { status: 400 });
  }

  const validStatuses = ["DRAFT", "RUNNING", "PAUSED", "COMPLETED"];
  const updateData: Record<string, unknown> = {};

  if (status) {
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: `Invalid status. Must be: ${validStatuses.join(", ")}` }, { status: 400 });
    }
    updateData.status = status;
    if (status === "RUNNING") updateData.startDate = new Date();
    if (status === "COMPLETED") updateData.endDate = new Date();
  }

  if (metrics) updateData.metrics = metrics;

  const test = await prisma.aBTest.update({
    where: { id },
    data: updateData,
  });

  return NextResponse.json(test);
}
