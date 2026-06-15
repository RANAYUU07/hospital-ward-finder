import Groq from "groq-sdk";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  const body = await request.json();
  const { symptoms, description } = body;

  const message = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: `You are a hospital triage assistant
Patients symptoms: ${symptoms.join(",")}
Patients Symptoms elaborative description: ${description}

Based on these symptoms respond in JSON only, no markdown, no backticks, just pure JSON in this format:
{
  "Ward": "ward name",
  "Floor": "assign a realistic floor number like how you rank positions in a competition(eg for floor 1 u give 1st, like that) based on the ward type",
  "RoomNo": "room no.",
  "Urgency": "Low/Moderate/Urgent",
  "specialises_in": "one line about what this ward specialises in",
  "what_they_do": "one line about what the doctors here do",
  "note_for_patient": "one line about what the patient should bring or know before visiting"
}`,
      },
    ],
  });

  const text = message.choices[0].message.content || "";
  const clean = text.replace(/```json|```/g, "").trim();
  const data = JSON.parse(clean);
  return Response.json(data);
}
