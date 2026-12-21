import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUser } from "../../../lib/auth";

// GET: Fetch projects belonging to the logged-in user
export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in first." },
        { status: 401 }
      );
    }

    const projects = await prisma.project.findMany({
      where: {
        userId: user.id,
      },
      include: {
        _count: {
          select: {
            designs: true,
            floorPlans: true,
            budgets: true,
          },
        },
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    return NextResponse.json({
      projects,
      total: projects.length,
    });
  } catch (error) {
    console.error("Fetch projects error:", error);

    return NextResponse.json(
      { error: "Unable to fetch projects." },
      { status: 500 }
    );
  }
}

// POST: Create a new project for the logged-in user
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in first." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const title =
      typeof body.title === "string" ? body.title.trim() : "";

    const description =
      typeof body.description === "string"
        ? body.description.trim()
        : null;

    const propertyType =
      typeof body.propertyType === "string"
        ? body.propertyType.trim()
        : null;

    const location =
      typeof body.location === "string"
        ? body.location.trim()
        : null;

    if (!title || title.length > 120) {
      return NextResponse.json(
        { error: "Project title is required (maximum 120 characters)." },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        title,
        description,
        propertyType,
        location,
        userId: user.id,
      },
    });

    return NextResponse.json(
      {
        message: "Project created successfully!",
        project,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create project error:", error);

    return NextResponse.json(
      { error: "Unable to create project." },
      { status: 500 }
    );
  }
}
// DELETE: Delete a project belonging to the logged-in user
export async function DELETE(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in first." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get("id");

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
        { error: "Project not found." },
        { status: 404 }
      );
    }

    await prisma.project.delete({
      where: {
        id: projectId,
      },
    });

    return NextResponse.json({
      message: "Project deleted successfully!",
    });
  } catch (error) {
    console.error("Delete project error:", error);

    return NextResponse.json(
      { error: "Unable to delete project." },
      { status: 500 }
    );
  }
}
// PUT: Update an existing project
export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in first." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const projectId =
      typeof body.id === "string" ? body.id : "";

    const title =
      typeof body.title === "string" ? body.title.trim() : "";

    const description =
      typeof body.description === "string"
        ? body.description.trim()
        : null;

    const propertyType =
      typeof body.propertyType === "string"
        ? body.propertyType.trim()
        : null;

    const location =
      typeof body.location === "string"
        ? body.location.trim()
        : null;

    if (!projectId) {
      return NextResponse.json(
        { error: "Project ID is required." },
        { status: 400 }
      );
    }

    if (!title || title.length > 120) {
      return NextResponse.json(
        { error: "Project title is required (maximum 120 characters)." },
        { status: 400 }
      );
    }

    const existingProject = await prisma.project.findFirst({
      where: {
        id: projectId,
        userId: user.id,
      },
    });

    if (!existingProject) {
      return NextResponse.json(
        { error: "Project not found." },
        { status: 404 }
      );
    }

    const updatedProject = await prisma.project.update({
      where: {
        id: projectId,
      },
      data: {
        title,
        description,
        propertyType,
        location,
      },
    });

    return NextResponse.json({
      message: "Project updated successfully!",
      project: updatedProject,
    });
  } catch (error) {
    console.error("Update project error:", error);

    return NextResponse.json(
      { error: "Unable to update project." },
      { status: 500 }
    );
  }
}