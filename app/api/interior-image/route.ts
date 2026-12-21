import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
    const apiToken = process.env.CLOUDFLARE_API_TOKEN;

    if (!accountId || !apiToken) {
      return NextResponse.json(
        {
          success: false,
          error: "Cloudflare credentials are missing.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();

    const {
      room,
      roomSize,
      style,
      colour,
      furniture,
      requirements,
    } = body;

    if (!room || !style || !colour) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide the required interior preferences.",
        },
        { status: 400 }
      );
    }

    const prompt = `
      Create a photorealistic interior design image.

      Room: ${room}
      Room Size: ${roomSize || "Medium"}
      Interior Style: ${style}
      Colour Palette: ${colour}
      Furniture: ${furniture || "Modern Furniture"}

      Additional Requirements:
      ${requirements || "No additional requirements"}

      Professional interior architecture photography,
      beautiful lighting, realistic materials,
      detailed furniture, balanced composition,
      high-quality architectural visualization.
      Show the complete room from a wide camera angle.
    `.trim();

    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/black-forest-labs/flux-1-schnell`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          steps: 4,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error("Cloudflare API Error:", data.errors);

      return NextResponse.json(
        {
          success: false,
          error: "Cloudflare could not generate the interior image.",
        },
        { status: response.status || 500 }
      );
    }

    const image = data.result?.image;

    if (!image) {
      return NextResponse.json(
        {
          success: false,
          error: "No image was returned by Cloudflare.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Interior image generated successfully!",
      image: `data:image/jpeg;base64,${image}`,
    });

  } catch (error) {
    console.error("Interior Image Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong while generating the image.",
      },
      { status: 500 }
    );
  }
}