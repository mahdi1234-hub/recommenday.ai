import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { generateReQLFromNaturalLanguage } from "@/lib/cerebras";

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

  const rules = await prisma.reQLRule.findMany({
    where: { projectId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(rules);
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { projectId, name, description, expression, type } = body;

  if (!projectId || !name || !expression) {
    return NextResponse.json({ error: "projectId, name, and expression required" }, { status: 400 });
  }

  const rule = await prisma.reQLRule.create({
    data: {
      projectId,
      name,
      description,
      expression,
      type: type || "filter",
    },
  });

  return NextResponse.json(rule, { status: 201 });
}

// AI-powered ReQL generation
export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { description } = body;

  if (!description) {
    return NextResponse.json({ error: "description required" }, { status: 400 });
  }

  try {
    const reqlExpression = await generateReQLFromNaturalLanguage(description);
    return NextResponse.json({ expression: reqlExpression });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate ReQL" }, { status: 500 });
  }
}
