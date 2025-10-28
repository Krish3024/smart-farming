import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message || typeof message !== "string") {
      return Response.json({ error: "Message is required" }, { status: 400 })
    }

    const { text } = await generateText({
      model: "google/gemini-1.5-flash",
      system: `You are an expert plant care assistant. You provide helpful, accurate advice about plant care, watering schedules, lighting requirements, soil conditions, pest management, and general plant health. Keep responses concise and practical. Focus on the three plants in the Smart Plant Monitor: Aloe Vera, Money Plant, and Rose.`,
      prompt: message,
    })

    return Response.json({ response: text })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return Response.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
