import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUser } from "../../../lib/auth";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please log in to generate a design." },
        { status: 401 }
      );
    }

    const data = await request.json();

    const {
      projectId,
      width,
      plotWidth,
      length,
      plotLength,
      floors,
      style,
      colour,
      color,
      budget,
      requirements,
    } = data;

    if (!projectId || typeof projectId !== "string") {
      return NextResponse.json(
        { error: "Please select a project." },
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

    const prompt = `
      Act as a professional residential architect
      and exterior design consultant.

      Create a personalised house exterior design
      recommendation using these details:

      Plot Width: ${width || plotWidth || "Not specified"}
      Plot Length: ${length || plotLength || "Not specified"}
      Number of Floors: ${floors || "Not specified"}
      Architectural Style: ${style || "Not specified"}
      Colour Preference: ${colour || color || "Not specified"}
      Budget: ${budget || "Not specified"}
      Additional Requirements: ${requirements || "None"}

      Include:

      1. Overall Exterior Design Concept
      2. Front Elevation Design
      3. Exterior Colour Combinations
      4. Balcony and Window Suggestions
      5. Exterior Wall Materials
      6. Gate and Entrance Design
      7. Outdoor Lighting Suggestions
      8. Landscaping Recommendations
      9. Approximate Budget Considerations

      Give practical and attractive suggestions.
      Use clear headings and bullet points.

      Mention that the recommendations are conceptual
      and must be reviewed by a qualified architect
      before construction.
    `;

    const response = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama3.2:1b",
          messages: [
            {
              role: "system",
              content:
                "You are a professional house exterior design assistant.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
          stream: false,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();

      console.error("Ollama Exterior Error:", errorText);

      return NextResponse.json(
        { error: "Unable to generate exterior recommendations." },
        { status: 502 }
      );
    }

    const result = await response.json();
    const recommendation = result.message?.content;

    if (!recommendation) {
      throw new Error("The AI returned an empty response.");
    }

    // Save exterior design in database
    const savedDesign = await prisma.design.create({
      data: {
        type: "exterior",
        prompt,
        resultText: recommendation,
        projectId: project.id,
      },
    });

    return NextResponse.json({
      success: true,
      recommendation,
      designId: savedDesign.id,
      message: "Exterior design generated and saved successfully.",
    });

  } catch (error) {
    console.error("Exterior AI Error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred.",
      },
      { status: 500 }
    );
  }
}