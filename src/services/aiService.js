export async function generateAffirmation(mood) {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "openai/gpt-4o-mini",
      messages: [
        { role: "system", content: "You generate short positive affirmations." },
        { role: "user", content: `Give me a positive affirmation for feeling ${mood}.` }
      ],
      temperature: 0.7
    })
  });

  const data = await response.json();
  return data?.choices?.[0]?.message?.content || "Stay positive!";
}
