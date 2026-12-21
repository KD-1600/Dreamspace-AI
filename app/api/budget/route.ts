import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUser } from "../../../lib/auth";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in to save your budget." },
        { status: 401 }
      );
    }

    const data = await request.json();

    const {
      projectId,
      landArea,
      builtUpArea,
      materialCost,
      laborCost,
      otherCost,
      notes,
    } = data;

    if (!projectId) {
      return NextResponse.json(
        { error: "Please select a project." },
        { status: 400 }
      );
    }

    const numericValues = [
      landArea,
      builtUpArea,
      materialCost,
      laborCost,
      otherCost ?? 0,
    ];

    if (
      numericValues.some(
        (value) =>
          typeof value !== "number" ||
          !Number.isFinite(value) ||
          value < 0
      )
    ) {
      return NextResponse.json(
        { error: "Please enter valid non-negative numbers." },
        { status: 400 }
      );
    }

    if (
      landArea <= 0 ||
      builtUpArea <= 0 ||
      materialCost <= 0 ||
      laborCost <= 0
    ) {
      return NextResponse.json(
        { error: "Area, material cost and labour cost must be greater than zero." },
        { status: 400 }
      );
    }

    const project = await prisma.project.findFirst({
      where: {
        id: projectId,
        userId: user.id,
      },
    });

    if (!project) {
      return NextResponse.json(
        { error: "Project not found or access denied." },
        { status: 404 }
      );
    }

    const totalCost =
      materialCost + laborCost + (otherCost ?? 0);

    const savedBudget = await prisma.budget.create({
      data: {
        currency: "INR",
        landArea,
        builtUpArea,
        materialCost,
        laborCost,
        otherCost: otherCost ?? 0,
        totalCost,
        notes: notes || null,
        projectId: project.id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Budget estimate saved successfully.",
      budget: savedBudget,
    });

  } catch (error) {
    console.error("Save Budget Error:", error);

    return NextResponse.json(
      { error: "Unable to save budget estimate." },
      { status: 500 }
    );
  }
}
export async function GET(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in to view saved budgets." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get("projectId");

    if (!projectId) {
      return NextResponse.json(
        { error: "Project ID is required." },
        { status: 400 }
      );
    }

    const project = await prisma.project.findFirst({
      where: {
        id: projectId,
        userId: user.id,
      },
    });

    if (!project) {
      return NextResponse.json(
        { error: "Project not found or access denied." },
        { status: 404 }
      );
    }

    const budgets = await prisma.budget.findMany({
      where: {
        projectId: project.id,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      project: {
        id: project.id,
        title: project.title,
      },
      budgets,
    });

  } catch (error) {
    console.error("Fetch Budgets Error:", error);

    return NextResponse.json(
      { error: "Unable to fetch saved budgets." },
      { status: 500 }
    );
  }
}