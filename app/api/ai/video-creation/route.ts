import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { prompt, videoType } = await req.json()

    let systemPrompt = ""
    switch (videoType) {
      case "promo":
        systemPrompt =
          "You are a video marketing expert. Create detailed video scripts and concepts for promotional videos that capture attention and drive action."
        break
      case "product-showcase":
        systemPrompt =
          "You are a product video expert. Create engaging product showcase video concepts that highlight features and benefits."
        break
      case "brand-story":
        systemPrompt =
          "You are a brand storytelling expert. Create compelling brand story video concepts that connect emotionally with audiences."
        break
      default:
        systemPrompt = "You are a video content expert. Create engaging video concepts and scripts."
    }

    const { text } = await generateText({
      model: openai("gpt-4"),
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      maxTokens: 1500,
      temperature: 0.8,
    })

    return Response.json({ videoScript: text })
  } catch (error) {
    console.error("Video creation error:", error)
    return Response.json({ error: "Failed to generate video script" }, { status: 500 })
  }
}
