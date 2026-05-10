export interface TripInput {
  destination: string;
  days: number;
  nightlyAccommodation: number;
  dailyFood: number;
  ticketsCost: number;
  extras: number;
}

export interface BudgetResult {
  totalAccommodation: number;
  totalFood: number;
  totalBudget: number;
  avgPerDay: number;
  accommodationPct: number;
  foodPct: number;
  ticketsPct: number;
  extrasPct: number;
}

export function calculateBudget(input: TripInput): BudgetResult {
  const totalAccommodation = input.days * input.nightlyAccommodation;
  const totalFood = input.days * input.dailyFood;
  const totalBudget = totalAccommodation + totalFood + input.ticketsCost + input.extras;
  
  const avgPerDay = input.days > 0 ? totalBudget / input.days : 0;
  
  const accommodationPct = totalBudget > 0 ? (totalAccommodation / totalBudget) * 100 : 0;
  const foodPct = totalBudget > 0 ? (totalFood / totalBudget) * 100 : 0;
  const ticketsPct = totalBudget > 0 ? (input.ticketsCost / totalBudget) * 100 : 0;
  const extrasPct = totalBudget > 0 ? (input.extras / totalBudget) * 100 : 0;

  return {
    totalAccommodation,
    totalFood,
    totalBudget,
    avgPerDay,
    accommodationPct,
    foodPct,
    ticketsPct,
    extrasPct,
  };
}