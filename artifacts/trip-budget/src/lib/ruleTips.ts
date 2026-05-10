import { BudgetResult } from "./calculations";

interface Tip {
  priority: number;
  text: string;
}

export function getRuleTips(result: BudgetResult, days: number): string[] {
  const candidates: Tip[] = [];

  if (result.accommodationPct > 50) {
    candidates.push({
      priority: 1,
      text: "Accommodation is taking more than half your budget. Consider hostels, guesthouses, or vacation rentals to bring the cost down.",
    });
  }
  if (result.extrasPct < 5) {
    candidates.push({
      priority: 2,
      text: "Your extras buffer is very slim. Pad it a little — local transport, small purchases, and surprises add up faster than expected.",
    });
  }
  if (result.ticketsPct > 40) {
    candidates.push({
      priority: 3,
      text: "Tickets & Activities are a large share of the budget. Balance paid attractions with free options like parks, markets, and neighbourhoods.",
    });
  }
  if (result.foodPct > 40) {
    candidates.push({
      priority: 4,
      text: "Food costs are high relative to the total. Local street food and markets can cut this significantly without sacrificing the experience.",
    });
  }
  if (result.totalBudget > 3000) {
    candidates.push({
      priority: 5,
      text: "For a trip of this size, travel insurance is worth the investment to protect against cancellations and emergencies.",
    });
  }
  if (result.avgPerDay > 0 && result.avgPerDay < 50) {
    candidates.push({
      priority: 6,
      text: "Great value trip — keeping daily spending this low leaves room for spontaneous experiences along the way.",
    });
  }
  if (days > 14) {
    candidates.push({
      priority: 7,
      text: "Staying more than two weeks? Weekly or monthly accommodation rates are often 20–30% cheaper per night.",
    });
  }

  return candidates
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 2)
    .map((t) => t.text);
}
