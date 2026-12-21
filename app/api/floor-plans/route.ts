import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUser } from "../../../lib/auth";

export async function GET(request: Request) {
try {
const user = await getCurrentUser();


if (!user) {
  return NextResponse.json(
    { error: "Please log in to view saved floor plans." },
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

const floorPlans = await prisma.floorPlan.findMany({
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
  floorPlans,
});


} catch (error) {
console.error("Fetch Floor Plans Error:", error);


return NextResponse.json(
  { error: "Unable to fetch saved floor plans." },
  { status: 500 }
);


}
}

