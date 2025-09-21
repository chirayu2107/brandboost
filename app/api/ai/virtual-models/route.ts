import { openai } from "@ai-sdk/openai"
import { generateText } from "ai"

export async function POST(req: Request) {
  try {
    const { prompt, modelType } = await req.json()

    let systemPrompt = ""
    switch (modelType) {
      case "fashion":
        systemPrompt =
          "You are a fashion photography expert. Create detailed concepts for AI-generated fashion model photography that showcases clothing and accessories professionally."
        break
      case "product":
        systemPrompt =
          "You are a product photography expert. Create concepts for AI-generated product photography with virtual models that highlight product features."
        break
      case "brand":
        systemPrompt =
          "You are a brand photography expert. Create concepts for AI-generated brand representation photography that aligns with brand identity."
        break
      default:
        systemPrompt = "You are a virtual model photography expert. Create professional AI model photography concepts."
    }

    const { text } = await generateText({
      model: openai("gpt-4"),
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      maxTokens: 1200,
      temperature: 0.7,
    })

    return Response.json({ modelConcept: text })
  } catch (error) {
    console.error("Virtual model error:", error)
    return Response.json({ error: "Failed to generate model concept" }, { status: 500 })
  }
}
