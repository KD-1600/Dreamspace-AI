import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUser } from "../../../lib/auth";

export async function GET(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in to view saved designs." },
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

    // Verify project ownership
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

    // Fetch saved designs
    const designs = await prisma.design.findMany({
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
      designs,
    });

  } catch (error) {
    console.error("Fetch Designs Error:", error);

    return NextResponse.json(
      { error: "Unable to fetch saved designs." },
      { status: 500 }
    );
  }
}
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in to save designs." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const { projectId, type, prompt, imageUrl } = body;

    if (!projectId || !prompt || !imageUrl) {
      return NextResponse.json(
        { error: "Project ID, prompt, and image are required." },
        { status: 400 }
      );
    }

    if (typeof imageUrl !== "string" || !imageUrl.startsWith("data:image/")) {
      return NextResponse.json(
        { error: "Invalid image format." },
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

    const design = await prisma.design.create({
      data: {
        type: type || "interior",
        prompt,
        imageUrl,
        projectId: project.id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "AI design saved successfully!",
      design,
    });
  } catch (error) {
    console.error("Save Design Error:", error);

    return NextResponse.json(
      { error: "Unable to save the design." },
      { status: 500 }
    );
  }
}