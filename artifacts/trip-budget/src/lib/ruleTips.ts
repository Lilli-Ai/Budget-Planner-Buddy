import { BudgetResult } from "./calculations";

export function getRuleTips(result: BudgetResult, days: number, extras: number): string[] {
  const tips: string[] = [];
  
  if (result.accommodationPct > 50) {
    tips.push("Your accommodation is eating the majority of your budget. Consider alternative lodging.");
  }
  if (result.foodPct > 40) {
    tips.push("Food costs are quite high. You might want to look for cheaper dining options or cook some meals.");
  }
  if (extras === 0) {
    tips.push("Don't forget to budget for local transport, souvenirs, and unexpected entertainment.");
  }
  if (result.totalBudget > 3000) {
    tips.push("For a trip of this size, we highly recommend looking into travel insurance.");
  }
  if (result.avgPerDay > 0 && result.avgPerDay < 50) {
    tips.push("This is a great value trip! You're keeping daily costs very low.");
  }
  if (days > 14) {
    tips.push("Since you're staying for over two weeks, check for long-stay accommodation discounts.");
  }
  
  return tips;
}