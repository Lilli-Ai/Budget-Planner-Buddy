export interface TripInput {
  destination: string;
  days: number;
  totalBudget: number;
}

export const DEFAULT_ALLOCATION_PCT = {
  accommodation: 40,
  tickets: 30,
  food: 20,
  extras: 10,
};

export interface CategoryAllocation {
  accommodation: number;
  tickets: number;
  food: number;
  extras: number;
}

export interface BudgetResult {
  totalBudget: number;
  avgPerDay: number;
  accommodation: number;
  tickets: number;
  food: number;
  extras: number;
  accommodationPct: number;
  ticketsPct: number;
  foodPct: number;
  extrasPct: number;
  suggestedNightly: number;
  suggestedDailyFood: number;
}

export function allocateBudget(totalBudget: number): CategoryAllocation {
  return {
    accommodation: (totalBudget * DEFAULT_ALLOCATION_PCT.accommodation) / 100,
    tickets: (totalBudget * DEFAULT_ALLOCATION_PCT.tickets) / 100,
    food: (totalBudget * DEFAULT_ALLOCATION_PCT.food) / 100,
    extras: (totalBudget * DEFAULT_ALLOCATION_PCT.extras) / 100,
  };
}

export function calculateFromAllocation(
  days: number,
  allocation: CategoryAllocation
): BudgetResult {
  const { accommodation, tickets, food, extras } = allocation;
  const total = accommodation + tickets + food + extras;
  const avgPerDay = days > 0 ? total / days : 0;

  return {
    totalBudget: total,
    avgPerDay,
    accommodation,
    tickets,
    food,
    extras,
    accommodationPct: total > 0 ? (accommodation / total) * 100 : 0,
    ticketsPct: total > 0 ? (tickets / total) * 100 : 0,
    foodPct: total > 0 ? (food / total) * 100 : 0,
    extrasPct: total > 0 ? (extras / total) * 100 : 0,
    suggestedNightly: days > 0 ? accommodation / days : 0,
    suggestedDailyFood: days > 0 ? food / days : 0,
  };
}
