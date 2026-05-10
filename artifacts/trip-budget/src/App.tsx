import { useState, useMemo } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, Plane, Sparkles, AlertCircle, Compass, MapPin, Music } from "lucide-react";

import {
  allocateBudget,
  calculateFromAllocation,
  type TripInput,
  type CategoryAllocation,
  type BudgetResult,
} from "./lib/calculations";
import { getRuleTips } from "./lib/ruleTips";
import { getDestinationInfo } from "./lib/destinations";
import { getMusicMoods } from "./lib/musicMoods";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

const queryClient = new QueryClient();

const formSchema = z.object({
  destination: z.string().min(1, "Destination is required"),
  days: z.coerce.number().min(1, "Must be at least 1 day"),
  totalBudget: z.coerce.number().min(1, "Budget must be greater than 0"),
});

type FormValues = z.infer<typeof formSchema>;

interface TripState {
  input: TripInput;
  allocation: CategoryAllocation;
  result: BudgetResult;
}

// Placeholder AI tips — replace body with real API call when ready
async function fetchAiTips(
  _input: TripInput,
  _result: BudgetResult
): Promise<string[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return [
    "Book accommodation well in advance to secure the best rates for your planned dates.",
    "Look for local food markets and street vendors — authentic cuisine at a fraction of restaurant prices.",
    "Check whether a city tourist pass covers your planned activities, as it often saves significantly on entrance fees.",
  ];
}

function fmt(n: number) {
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

const CATEGORIES: {
  key: keyof CategoryAllocation;
  label: string;
  pctKey: keyof BudgetResult;
  color: string;
}[] = [
  { key: "accommodation", label: "Accommodation", pctKey: "accommodationPct", color: "bg-chart-1" },
  { key: "tickets", label: "Tickets & Activities", pctKey: "ticketsPct", color: "bg-chart-3" },
  { key: "food", label: "Food", pctKey: "foodPct", color: "bg-chart-2" },
  { key: "extras", label: "Extras", pctKey: "extrasPct", color: "bg-chart-4" },
];

function Home() {
  const [trip, setTrip] = useState<TripState | null>(null);
  const [aiTips, setAiTips] = useState<string[] | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { destination: "", days: 7, totalBudget: 2000 },
  });

  function onSubmit(values: FormValues) {
    const input: TripInput = values;
    const allocation = allocateBudget(values.totalBudget);
    const result = calculateFromAllocation(values.days, allocation);
    setTrip({ input, allocation, result });
    setAiTips(null);
    setAiError(false);
  }

  function handleAllocationChange(field: keyof CategoryAllocation, raw: string) {
    if (!trip) return;
    const value = parseFloat(raw) || 0;
    const newAllocation = { ...trip.allocation, [field]: value };
    const newResult = calculateFromAllocation(trip.input.days, newAllocation);
    setTrip({ ...trip, allocation: newAllocation, result: newResult });
  }

  async function handleGetAiTips() {
    if (!trip) return;
    setAiLoading(true);
    setAiError(false);
    setAiTips(null);
    try {
      const tips = await fetchAiTips(trip.input, trip.result);
      setAiTips(tips);
    } catch {
      setAiError(true);
    } finally {
      setAiLoading(false);
    }
  }

  const ruleTips = trip ? getRuleTips(trip.result, trip.input.days) : [];

  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  // Watch live form values for the reactive hero
  const liveDestination = form.watch("destination");
  const liveDays = form.watch("days");
  const liveBudget = form.watch("totalBudget");

  const heroDestination = trip ? trip.input.destination : liveDestination;
  const heroDays = trip ? trip.input.days : liveDays;
  const heroBudget = trip ? trip.result.totalBudget : liveBudget;
  const destInfo = getDestinationInfo(heroDestination || "");
  const hasDestination = heroDestination && heroDestination.trim().length > 0;

  const musicInfo = useMemo(() => {
    const dest = liveDestination.trim();
    if (!dest) return null;
    const { label } = getDestinationInfo(dest);
    const genres = getMusicMoods(label);
    return genres.length > 0 ? { label, genres } : null;
  }, [liveDestination]);

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {/* Hero — always visible, reacts to destination field in real time */}
      {hasDestination ? (
        <div
          className="relative h-72 md:h-96 bg-cover bg-center flex items-end transition-all duration-500"
          style={{ backgroundImage: `url(${destInfo.imageUrl})` }}
          data-testid="hero-section"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
          <div className="relative z-10 px-6 pb-8 md:px-12 md:pb-12 w-full">
            <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-2 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {destInfo.label}
            </p>
            <h1
              className="text-3xl md:text-5xl font-bold text-white leading-tight font-serif"
              data-testid="hero-title"
            >
              Planning your trip to {heroDestination}
            </h1>
            {(heroDays > 0 || heroBudget > 0) && (
              <p className="text-white/60 mt-2 text-sm" data-testid="hero-subtitle">
                {heroDays > 0 && (
                  <>{heroDays} day{heroDays !== 1 ? "s" : ""}</>
                )}
                {heroDays > 0 && heroBudget > 0 && <>&nbsp;&mdash;&nbsp;</>}
                {heroBudget > 0 && (
                  <span data-testid="hero-total-budget">${fmt(heroBudget)} total budget</span>
                )}
              </p>
            )}
            <a
              href={`https://www.google.com/maps/search/${encodeURIComponent(heroDestination ?? "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-4 text-xs text-white/60 hover:text-white/90 transition-colors border border-white/25 hover:border-white/50 rounded-full px-3 py-1.5 backdrop-blur-sm"
              data-testid="link-view-on-map"
            >
              <MapPin className="w-3 h-3" />
              View on map
            </a>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-primary/10 via-background to-background pt-16 pb-12 px-4 text-center">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-5">
            <Compass className="w-9 h-9 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground font-serif mb-3">
            Trip Budget Helper
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Tell us where you're going and how much you have. We'll handle the split.
          </p>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Input form */}
        <Card className="border shadow-sm">
          <CardHeader className="border-l-[3px] border-primary pl-5 ml-px">
            <CardTitle className="flex items-center gap-2 text-xl font-serif text-foreground">
              <Plane className="w-5 h-5 text-primary" />
              Trip Details
            </CardTitle>
            <CardDescription className="text-foreground/60 mt-0.5">
              Enter your destination, length of stay, and total budget — we'll suggest how to allocate it.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid grid-cols-1 sm:grid-cols-3 gap-6"
              >
                <FormField
                  control={form.control}
                  name="destination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground font-medium">Destination</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Paris, Tokyo, Bali…"
                          {...field}
                          data-testid="input-destination"
                        />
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
                      <FormLabel className="text-foreground font-medium">Number of Days</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={1}
                          {...field}
                          data-testid="input-days"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="totalBudget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground font-medium">Total Budget (USD)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={1}
                          {...field}
                          data-testid="input-total-budget"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="sm:col-span-3">
                  <Button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-5 text-base shadow-sm"
                    data-testid="button-calculate"
                  >
                    Calculate Budget
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {trip && (
          <>
            {/* Allocation + Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Left: editable category inputs */}
              <div className="lg:col-span-2 space-y-5">
                <div className="border-l-[3px] border-primary pl-3">
                  <h2 className="text-xl font-bold font-serif text-foreground mb-1">
                    Adjust Categories
                  </h2>
                  <p className="text-sm text-foreground/60 leading-relaxed">
                    We've split your budget using typical travel ratios. Edit any amount and the summary updates instantly.
                  </p>
                </div>

                {[
                  {
                    key: "accommodation" as keyof CategoryAllocation,
                    label: "Accommodation",
                    hint: `~$${fmt(trip.result.suggestedNightly)} / night`,
                    defaultPct: "40%",
                    dot: "bg-chart-1",
                  },
                  {
                    key: "tickets" as keyof CategoryAllocation,
                    label: "Tickets & Activities",
                    hint: null,
                    defaultPct: "30%",
                    dot: "bg-chart-3",
                  },
                  {
                    key: "food" as keyof CategoryAllocation,
                    label: "Food",
                    hint: `~$${fmt(trip.result.suggestedDailyFood)} / day`,
                    defaultPct: "20%",
                    dot: "bg-chart-2",
                  },
                  {
                    key: "extras" as keyof CategoryAllocation,
                    label: "Extras",
                    hint: "transport, souvenirs, emergencies",
                    defaultPct: "10%",
                    dot: "bg-chart-4",
                  },
                ].map(({ key, label, hint, defaultPct, dot }) => (
                  <div key={key} className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label
                        className="text-sm font-medium text-foreground flex items-center gap-1.5"
                        htmlFor={`input-category-${key}`}
                      >
                        <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dot}`} />
                        {label}
                        <span className="text-xs text-muted-foreground font-normal">
                          (default {defaultPct})
                        </span>
                      </label>
                      {hint && (
                        <span className="text-xs text-muted-foreground">{hint}</span>
                      )}
                    </div>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm select-none">
                        $
                      </span>
                      <Input
                        id={`input-category-${key}`}
                        type="number"
                        min={0}
                        className="pl-7"
                        value={Math.round(trip.allocation[key])}
                        onChange={(e) => handleAllocationChange(key, e.target.value)}
                        data-testid={`input-category-${key}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Right: budget summary */}
              <div className="lg:col-span-3">
                <Card className="border shadow-sm overflow-hidden h-full">
                  <div className="bg-primary/5 p-6 border-b">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                      Total Budget
                    </p>
                    <div className="flex items-baseline gap-2">
                      <span
                        className="text-4xl font-bold text-primary"
                        data-testid="text-total-budget"
                      >
                        ${fmt(trip.result.totalBudget)}
                      </span>
                    </div>
                    <p
                      className="text-sm text-muted-foreground mt-1"
                      data-testid="text-avg-per-day"
                    >
                      ${fmt(trip.result.avgPerDay)} per day on average
                    </p>
                  </div>
                  <CardContent className="p-6 space-y-5">
                    {CATEGORIES.map(({ key, label, pctKey, color }) => {
                      const amount = trip.result[key] as number;
                      const pct = trip.result[pctKey] as number;
                      return (
                        <div key={key} className="space-y-1.5">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-foreground">{label}</span>
                            <span
                              className="text-muted-foreground tabular-nums"
                              data-testid={`text-${key}-total`}
                            >
                              ${fmt(amount)}&nbsp;
                              <span className="text-xs">({pct.toFixed(1)}%)</span>
                            </span>
                          </div>
                          <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full ${color} rounded-full transition-all duration-300`}
                              style={{ width: `${Math.min(pct, 100)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}

                    {/* Distribution bar */}
                    <div className="pt-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Budget distribution
                      </p>
                      <div
                        className="flex h-3 w-full rounded-full overflow-hidden gap-px"
                        data-testid="distribution-bar"
                      >
                        {CATEGORIES.map(({ key, pctKey, color }) => {
                          const pct = trip.result[pctKey] as number;
                          return (
                            <div
                              key={key}
                              className={`${color} transition-all duration-300`}
                              style={{ width: `${Math.max(pct, 0)}%` }}
                              title={`${key}: ${pct.toFixed(1)}%`}
                            />
                          );
                        })}
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                        {CATEGORIES.map(({ key, label, color }) => (
                          <span key={key} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <span className={`inline-block w-2 h-2 rounded-full ${color}`} />
                            {label}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Per day snapshot */}
                    <div className="pt-2 border-t">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                        Per day snapshot
                      </p>
                      <div className="grid grid-cols-2 gap-3" data-testid="per-day-snapshot">
                        {[
                          {
                            label: "Accommodation",
                            sublabel: "per night",
                            value: trip.result.suggestedNightly,
                            color: "text-chart-1",
                          },
                          {
                            label: "Tickets & Activities",
                            sublabel: "per day (est.)",
                            value: trip.input.days > 0 ? trip.result.tickets / trip.input.days : 0,
                            color: "text-chart-3",
                          },
                          {
                            label: "Food",
                            sublabel: "per day",
                            value: trip.result.suggestedDailyFood,
                            color: "text-chart-2",
                          },
                          {
                            label: "Extras",
                            sublabel: "per day (est.)",
                            value: trip.input.days > 0 ? trip.result.extras / trip.input.days : 0,
                            color: "text-chart-4",
                          },
                        ].map(({ label, sublabel, value, color }) => (
                          <div
                            key={label}
                            className="bg-muted/40 rounded-lg px-3 py-2.5"
                            data-testid={`snapshot-${label.toLowerCase().replace(/\s+/g, "-")}`}
                          >
                            <p className={`text-base font-bold tabular-nums ${color}`}>
                              ${fmt(value)}
                            </p>
                            <p className="text-xs text-foreground font-medium leading-tight mt-0.5">
                              {label}
                            </p>
                            <p className="text-xs text-muted-foreground">{sublabel}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Rule-based tips */}
            {ruleTips.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold font-serif text-foreground">Insights</h3>
                {ruleTips.map((tip, i) => (
                  <Alert
                    key={i}
                    className="bg-secondary/10 border-secondary/20"
                    data-testid={`alert-rule-tip-${i}`}
                  >
                    <AlertCircle className="h-4 w-4 text-secondary" />
                    <AlertTitle className="text-secondary font-semibold">Suggestion</AlertTitle>
                    <AlertDescription className="text-foreground">{tip}</AlertDescription>
                  </Alert>
                ))}
              </div>
            )}

            {/* AI Travel Companion */}
            <div className="space-y-4 pt-2 border-t">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold font-serif text-foreground flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    AI Travel Companion
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Get personalized suggestions based on your destination and budget breakdown.
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={handleGetAiTips}
                  disabled={aiLoading}
                  data-testid="button-get-ai-tips"
                  className="shrink-0"
                >
                  {aiLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Thinking…
                    </>
                  ) : (
                    "Get AI Suggestions"
                  )}
                </Button>
              </div>

              {aiError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Something went wrong</AlertTitle>
                  <AlertDescription>
                    Could not get AI suggestions. Please try again.
                  </AlertDescription>
                </Alert>
              )}

              {aiTips && (
                <div className="grid gap-3">
                  {aiTips.map((tip, i) => (
                    <Card
                      key={i}
                      className="bg-card shadow-sm border"
                      data-testid={`card-ai-tip-${i}`}
                    >
                      <CardContent className="p-4 text-sm leading-relaxed text-card-foreground">
                        {tip}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
        {/* Local Music Mood */}
        <div className="border-t pt-8 space-y-4">
          <div className="border-l-[3px] border-primary pl-3">
            <h3 className="text-lg font-bold font-serif text-foreground flex items-center gap-2">
              <Music className="w-5 h-5 text-primary" />
              Local Music for Your Trip
            </h3>
            <p className="text-sm text-foreground/60 mt-0.5">
              Discover the sounds of your destination — no audio played here, just keywords to search.
            </p>
          </div>

          {musicInfo ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Typical genres from{" "}
                <span className="font-medium text-foreground">{musicInfo.label}</span>:
              </p>
              <div className="flex flex-wrap gap-2" data-testid="music-genre-chips">
                {musicInfo.genres.map((genre) => (
                  <button
                    key={genre}
                    onClick={() =>
                      setSelectedGenre(genre === selectedGenre ? null : genre)
                    }
                    className={[
                      "px-3 py-1 rounded-full text-sm font-medium border transition-colors",
                      selectedGenre === genre
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background border-border text-foreground hover:border-primary/50 hover:bg-primary/5",
                    ].join(" ")}
                    data-testid={`chip-genre-${genre.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                {selectedGenre
                  ? `Searching for "${selectedGenre}"`
                  : `Tap a genre to focus your search, or search broadly for ${musicInfo.label} music.`}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                    (selectedGenre ?? `${musicInfo.label} music`) + " music"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border text-sm font-medium text-foreground hover:bg-primary/5 hover:border-primary/40 transition-colors"
                  data-testid="link-youtube"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#FF0000]" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  Search on YouTube
                </a>
                <a
                  href={`https://open.spotify.com/search/${encodeURIComponent(
                    (selectedGenre ?? `${musicInfo.label} music`) + " music"
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border text-sm font-medium text-foreground hover:bg-primary/5 hover:border-primary/40 transition-colors"
                  data-testid="link-spotify"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#1DB954]" aria-hidden="true">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                  </svg>
                  Search on Spotify
                </a>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic" data-testid="music-empty-state">
              Enter a destination to explore local music keywords for your trip.
            </p>
          )}
        </div>
      </div>
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Home />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
