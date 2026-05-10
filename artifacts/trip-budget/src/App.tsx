import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Plane, Sparkles, AlertCircle, Compass } from "lucide-react";

import { useGetBudgetAiTips } from "@workspace/api-client-react";
import { calculateBudget, type TripInput, type BudgetResult } from "./lib/calculations";
import { getRuleTips } from "./lib/ruleTips";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

const queryClient = new QueryClient();

const formSchema = z.object({
  destination: z.string().min(1, "Destination is required"),
  days: z.coerce.number().min(1, "Must be at least 1 day"),
  nightlyAccommodation: z.coerce.number().min(0, "Cannot be negative"),
  dailyFood: z.coerce.number().min(0, "Cannot be negative"),
  ticketsCost: z.coerce.number().min(0, "Cannot be negative"),
  extras: z.coerce.number().min(0, "Cannot be negative"),
});

function Home() {
  const [budgetResult, setBudgetResult] = useState<BudgetResult | null>(null);
  const [currentInput, setCurrentInput] = useState<TripInput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: "",
      days: 1,
      nightlyAccommodation: 0,
      dailyFood: 0,
      ticketsCost: 0,
      extras: 0,
    },
  });

  const getAiTips = useGetBudgetAiTips();

  function onSubmit(values: z.infer<typeof formSchema>) {
    const result = calculateBudget(values);
    setBudgetResult(result);
    setCurrentInput(values);
    getAiTips.reset(); // Reset previous AI tips
  }

  const handleGetAiTips = () => {
    if (!budgetResult || !currentInput) return;
    
    getAiTips.mutate({
      data: {
        destination: currentInput.destination,
        days: currentInput.days,
        totalBudget: budgetResult.totalBudget,
        accommodation: budgetResult.totalAccommodation,
        food: budgetResult.totalFood,
        tickets: budgetResult.ticketsPct, // This field maps to tickets total based on the payload schema
        extras: budgetResult.extrasPct,   // Wait, checking the payload schema
        // The prompt says: tickets: number; extras: number; 
      } as any // To fix typing we will properly pass the exact expected fields
    });
  };

  const handleAiTipsCall = () => {
    if (!budgetResult || !currentInput) return;
    
    getAiTips.mutate({
      data: {
        destination: currentInput.destination,
        days: currentInput.days,
        totalBudget: budgetResult.totalBudget,
        accommodation: budgetResult.totalAccommodation,
        food: budgetResult.totalFood,
        tickets: currentInput.ticketsCost,
        extras: currentInput.extras,
        accommodationPct: budgetResult.accommodationPct,
        foodPct: budgetResult.foodPct,
        ticketsPct: budgetResult.ticketsPct,
        extrasPct: budgetResult.extrasPct,
        avgPerDay: budgetResult.avgPerDay,
      }
    });
  };

  const ruleTips = budgetResult && currentInput ? getRuleTips(budgetResult, currentInput.days, currentInput.extras) : [];

  return (
    <div className="min-h-screen w-full bg-background text-foreground py-12 px-4 sm:px-6 lg:px-8 font-serif">
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <Compass className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Trip Budget Helper</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-sans">
            A calm, focused tool to plan your next journey. Ensure your finances are in order so your mind can wander freely.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-8">
            <Card className="border shadow-sm bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-serif">
                  <Plane className="w-5 h-5 text-primary" />
                  Trip Details
                </CardTitle>
                <CardDescription className="font-sans text-muted-foreground">
                  Enter your expected costs to see how your budget breaks down.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 font-sans">
                    <FormField
                      control={form.control}
                      name="destination"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Destination</FormLabel>
                          <FormControl>
                            <Input placeholder="Kyoto, Japan" {...field} data-testid="input-destination" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="days"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Number of Days</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} data-testid="input-days" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="nightlyAccommodation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nightly Accommodation Cost ($)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} data-testid="input-accommodation" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="dailyFood"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Daily Food Budget ($)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} data-testid="input-food" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="ticketsCost"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Total Tickets & Activities ($)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} data-testid="input-tickets" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="extras"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Extra Expenses ($)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} data-testid="input-extras" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full text-lg py-6 shadow-md" data-testid="button-calculate">
                      Calculate Budget
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7 space-y-8">
            {budgetResult ? (
              <>
                <Card className="border shadow-sm overflow-hidden">
                  <div className="bg-primary/5 p-6 border-b">
                    <h2 className="text-xl font-bold font-serif mb-2 text-foreground">
                      Budget Summary for {currentInput?.destination}
                    </h2>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-primary" data-testid="text-total-budget">
                        ${budgetResult.totalBudget.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <span className="text-muted-foreground font-sans">total</span>
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground font-sans flex gap-2">
                      <span data-testid="text-avg-per-day">
                        ${budgetResult.avgPerDay.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} / day
                      </span>
                      <span>&bull;</span>
                      <span>{currentInput?.days} days</span>
                    </div>
                  </div>
                  <CardContent className="p-6 font-sans">
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-foreground">Accommodation</span>
                          <span className="text-muted-foreground" data-testid="text-accommodation-total">
                            ${budgetResult.totalAccommodation.toLocaleString()} ({budgetResult.accommodationPct.toFixed(1)}%)
                          </span>
                        </div>
                        <Progress value={budgetResult.accommodationPct} className="h-2 bg-muted" indicatorClassName="bg-chart-1" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-foreground">Food</span>
                          <span className="text-muted-foreground" data-testid="text-food-total">
                            ${budgetResult.totalFood.toLocaleString()} ({budgetResult.foodPct.toFixed(1)}%)
                          </span>
                        </div>
                        <Progress value={budgetResult.foodPct} className="h-2 bg-muted" indicatorClassName="bg-chart-2" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-foreground">Tickets & Activities</span>
                          <span className="text-muted-foreground" data-testid="text-tickets-total">
                            ${(currentInput?.ticketsCost || 0).toLocaleString()} ({budgetResult.ticketsPct.toFixed(1)}%)
                          </span>
                        </div>
                        <Progress value={budgetResult.ticketsPct} className="h-2 bg-muted" indicatorClassName="bg-chart-3" />
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium text-foreground">Extras</span>
                          <span className="text-muted-foreground" data-testid="text-extras-total">
                            ${(currentInput?.extras || 0).toLocaleString()} ({budgetResult.extrasPct.toFixed(1)}%)
                          </span>
                        </div>
                        <Progress value={budgetResult.extrasPct} className="h-2 bg-muted" indicatorClassName="bg-chart-4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {ruleTips.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold font-serif text-foreground">Insights</h3>
                    {ruleTips.map((tip, index) => (
                      <Alert key={index} className="bg-secondary/10 border-secondary/20 text-secondary-foreground" data-testid={`alert-rule-tip-${index}`}>
                        <AlertCircle className="h-4 w-4 text-secondary" />
                        <AlertTitle className="text-secondary font-bold">Suggestion</AlertTitle>
                        <AlertDescription className="text-foreground font-sans">
                          {tip}
                        </AlertDescription>
                      </Alert>
                    ))}
                  </div>
                )}

                <div className="space-y-4 pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold font-serif text-foreground flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-primary" />
                      AI Travel Companion
                    </h3>
                    <Button 
                      variant="outline" 
                      onClick={handleAiTipsCall}
                      disabled={getAiTips.isPending}
                      data-testid="button-get-ai-tips"
                      className="font-sans"
                    >
                      {getAiTips.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        "Get AI Suggestions"
                      )}
                    </Button>
                  </div>

                  {getAiTips.isError && (
                    <Alert variant="destructive">
                      <AlertCircle className="h-4 w-4" />
                      <AlertTitle>Error</AlertTitle>
                      <AlertDescription>
                        Failed to get AI suggestions. Please try again later.
                      </AlertDescription>
                    </Alert>
                  )}

                  {getAiTips.data && (
                    <div className="grid gap-3">
                      {getAiTips.data.tips.map((tip, index) => (
                        <Card key={index} className="bg-card shadow-sm border" data-testid={`card-ai-tip-${index}`}>
                          <CardContent className="p-4 font-sans text-sm leading-relaxed text-card-foreground">
                            {tip}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-lg bg-card/30" data-testid="empty-state">
                <Compass className="w-12 h-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-xl font-serif text-foreground mb-2">Ready to plan</h3>
                <p className="text-muted-foreground font-sans max-w-sm">
                  Enter your trip details and costs on the left to generate your personalized budget breakdown and travel insights.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Home />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;