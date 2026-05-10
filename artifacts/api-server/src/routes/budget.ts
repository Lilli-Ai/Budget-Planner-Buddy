import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";
import { GetBudgetAiTipsBody } from "@workspace/api-zod";

const router = Router();

const SYSTEM_PROMPT = `You are a practical travel budget advisor. When given a trip budget breakdown, you respond with exactly 2-3 short, concrete, actionable tips to optimize spending. Each tip must be a single sentence under 25 words. Be specific to the destination and category percentages provided — never give generic advice. Do not repeat information the user already knows. Output only the tips as a JSON array of strings, with no extra commentary or keys.`;

router.post("/budget/ai-tips", async (req, res) => {
  const parsed = GetBudgetAiTipsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const {
    destination,
    days,
    totalBudget,
    accommodation,
    food,
    tickets,
    extras,
    accommodationPct,
    foodPct,
    ticketsPct,
    extrasPct,
    avgPerDay,
  } = parsed.data;

  const userMessage = `
Trip to ${destination} for ${days} day(s).
Total budget: $${totalBudget.toFixed(2)} | Avg per day: $${avgPerDay.toFixed(2)}

Category breakdown:
- Accommodation: $${accommodation.toFixed(2)} (${accommodationPct.toFixed(1)}% of total)
- Food: $${food.toFixed(2)} (${foodPct.toFixed(1)}%)
- Tickets/Activities: $${tickets.toFixed(2)} (${ticketsPct.toFixed(1)}%)
- Extras: $${extras.toFixed(2)} (${extrasPct.toFixed(1)}%)

Give me 2-3 concise, practical tips to optimize this budget. Return ONLY a JSON array of strings.
`.trim();

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 512,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userMessage },
      ],
    });

    const content = response.choices[0]?.message?.content ?? "[]";

    let tips: string[];
    try {
      const parsed = JSON.parse(content);
      tips = Array.isArray(parsed) ? parsed : [content];
    } catch {
      tips = [content];
    }

    res.json({ tips });
  } catch (err) {
    req.log.error({ err }, "AI tips call failed");
    res.status(500).json({ error: "Failed to get AI tips" });
  }
});

export default router;
