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
      room,
      roomSize,
      style,
      colour,
      furniture,
      budget,
      requirements,
    } = data;

    if (!projectId || typeof projectId !== "string") {
      return NextResponse.json(
        { error: "Please select a project." },
        { status: 400 }
      );
    }

    // Verify that the project belongs to the logged-in user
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
      Create a personalised interior design recommendation.

      Room: ${room}
      Room Size: ${roomSize}
      Interior Style: ${style}
      Colour Palette: ${colour}
      Furniture Preference: ${furniture}
      Budget: ${budget}
      Additional Requirements: ${requirements || "None"}

      Include the following sections:

      1. Overall Interior Design Concept
      2. Wall and Ceiling Suggestions
      3. Furniture Recommendations
      4. Lighting Suggestions
      5. Flooring and Decoration Ideas
      6. Budget Considerations

      Give practical, attractive and budget-conscious suggestions.
      Use clear headings and bullet points.
      Mention that all cost estimates are approximate.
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
                "You are a helpful professional interior design assistant.",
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
      console.error("Ollama Error:", errorText);

      return NextResponse.json(
        {
          error:
            "Ollama could not generate a response. Make sure Ollama is running and the model is installed.",
        },
        { status: 502 }
      );
    }

    const result = await response.json();
    const recommendation = result.message?.content;

    if (!recommendation) {
      throw new Error("The AI returned an empty response.");
    }

    // Save the generated design in the database
    const savedDesign = await prisma.design.create({
      data: {
        type: "interior",
        prompt,
        resultText: recommendation,
        projectId: project.id,
      },
    });

    return NextResponse.json({
      success: true,
      recommendation,
      designId: savedDesign.id,
      message: "Interior design generated and saved successfully.",
    });

  } catch (error) {
    console.error("Interior AI Error:", error);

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