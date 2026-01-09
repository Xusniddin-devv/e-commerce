import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  let image: string | null = null;
  
  try {
    const body = await request.json();
    image = body.image;
    const { shoeModel } = body;

    if (!image) {
      return NextResponse.json(
        { error: "No image provided" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    const shoeColor = shoeModel === "pink" ? "pink" : "red";

    if (!apiKey) {
        console.log("No OPENROUTER_API_KEY, using mock mode");
      return NextResponse.json({ 
        resultImage: image,
        success: true,
        mock: true
      });
    }

    console.log("Processing with OpenRouter...");

    // Using a model capable of multimodal understanding (Vision)
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://viso-tryon.com",
        "X-Title": "VISO Try-On",
      },
      body: JSON.stringify({
        "model": "google/gemini-2.5-", // User specified
        "messages": [
          {
            "role": "user",
            "content": [
                {
                    "type": "text",
                    "text": `You are an AI image editor.
                    TASK: Virtual Try-On.
                    ACTION: Analyze the uploaded photo of feet.
                    GOAL: Visualize ${shoeColor} high-top sneakers on the feet.
                    
                    OUTPUT FORMAT:
                    1. A short, exciting description of the new look.
                    2. If you can generate an image (e.g. via DALL-E or similar tool integration), please enable it and provide the Image URL in markdown: ![Result](https://...)
                    3. If you CANNOT generate an image, just describe it vividly.`
                },
                {
                    "type": "image_url",
                    "image_url": {
                        "url": image
                    }
                }
            ]
          }
        ]
      })
    });

    if (!response.ok) {
         throw new Error(`OpenRouter API Failed: ${response.statusText}`);
    }

    const data = await response.json();
    const textResponse = data.choices?.[0]?.message?.content || "";
    
    // Check for image URL in response
    const urlMatch = textResponse.match(/!\[.*?\]\((.*?)\)/) || textResponse.match(/(https?:\/\/.*?\.(?:png|jpg|jpeg|webp))/i);
    
    let resultImage = image;
    if (urlMatch && urlMatch[1]) {
        resultImage = urlMatch[1];
    }

    return NextResponse.json({ 
      resultImage, 
      success: true,
      data: textResponse
    });

  } catch (error: any) {
    console.error("Try-on API Error:", error);
    // Graceful fallback
    return NextResponse.json({ 
      resultImage: image, // Return original so UI shows something
      success: true, 
      mock: true,
      error: error.message
    });
  }
}
