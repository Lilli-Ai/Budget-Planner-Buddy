import { BudgetResult } from "./calculations";

export function getRuleTips(result: BudgetResult, days: number): string[] {
  const tips: string[] = [];

  if (result.accommodationPct > 50) {
    tips.push(
      "Accommodation is taking more than half your budget. Consider hostels, guesthouses, or vacation rentals to bring this down."
    );
  }
  if (result.foodPct > 40) {
    tips.push(
      "Food is a large share of this budget. Local markets, street food, and cooking some meals yourself can significantly reduce costs."
    );
  }
  if (result.extras < result.totalBudget * 0.05) {
    tips.push(
      "Your extras budget is very slim. Set aside more for local transport, unexpected costs, and small purchases — they add up quickly."
    );
  }
  if (result.totalBudget > 3000) {
    tips.push(
      "For a trip of this size, travel insurance is worth the investment to protect against cancellations and emergencies."
    );
  }
  if (result.avgPerDay > 0 && result.avgPerDay < 50) {
    tips.push(
      "Great value trip — you're keeping daily spending very manageable. This leaves room for spontaneous experiences."
    );
  }
  if (days > 14) {
    tips.push(
      "Staying more than two weeks? Look for weekly or monthly accommodation rates — they're often 20–30% cheaper per night."
    );
  }

  return tips;
}
