// AI Travel Planner — rule-based optimization algorithm
// Combines agenda, budget, and preferences to generate a personalized itinerary

import { destinations, Destination } from '../data/destinations';
import {
  hotelsByCity, activitiesByCity, generateTransportOptions,
  Hotel, Activity, TransportOption, ActivityCategory,
} from '../data/aiData';

export interface PlannerInput {
  destinationId: string;
  days: number;
  budget: number; // total in USD
  startDate: string;
  preferences: ActivityCategory[]; // ordered by priority
  travelers: number;
}

export interface ItineraryDay {
  dayNumber: number;
  date: string;
  activities: Activity[];
  totalCost: number;
}

export interface Itinerary {
  destination: Destination;
  transport: TransportOption;
  hotel: Hotel;
  days: ItineraryDay[];
  breakdown: {
    transport: number;
    hotel: number;
    activities: number;
    food: number;
    total: number;
  };
  remainingBudget: number;
  tips: string[];
}

// ============= AI ALGORITHM =============

function scoreActivity(activity: Activity, prefs: ActivityCategory[], idx: number): number {
  const prefIdx = prefs.indexOf(activity.category);
  let score = prefIdx >= 0 ? (10 - prefIdx * 2) : 1;
  // Variety bonus — rotate through preferences
  if (prefIdx >= 0 && prefIdx === idx % prefs.length) score += 3;
  return score;
}

function selectHotel(cityId: string, budgetPerNight: number): Hotel {
  const hotels = hotelsByCity[cityId] || hotelsByCity.paris;
  const sorted = [...hotels].sort((a: Hotel, b: Hotel) =>
    Math.abs(a.pricePerNight - budgetPerNight) - Math.abs(b.pricePerNight - budgetPerNight)
  );
  const under = sorted.filter((h: Hotel) => h.pricePerNight <= budgetPerNight * 1.1);
  return under[0] || sorted[0];
}

function selectTransport(cityId: string, budget: number, days: number): TransportOption {
  const dest = destinations.find((d: Destination) => d.id === cityId);
  const options = generateTransportOptions(dest?.name || 'the destination');
  const perDay = budget / days;
  if (perDay < 100) return options.find((o: TransportOption) => o.type === 'bus') || options[0];
  if (perDay < 200) return options.find((o: TransportOption) => o.type === 'train') || options[0];
  return options.find((o: TransportOption) => o.type === 'flight') || options[0];
}

function pickActivitiesForDay(
  available: Activity[],
  prefs: ActivityCategory[],
  dayIdx: number,
  remainingBudget: number,
): Activity[] {
  const scored = available
    .map(a => ({ act: a, score: scoreActivity(a, prefs, dayIdx) }))
    .sort((a, b) => b.score - a.score);

  const picked: Activity[] = [];
  let hours = 0;
  let spent = 0;
  const usedTimes = new Set<string>();

  for (const { act } of scored) {
    if (hours + act.durationHours > 10) continue;
    if (spent + act.price > remainingBudget) continue;
    // Avoid 2 activities at same time of day
    const tod = act.timeOfDay === 'any' ? `any-${picked.length}` : act.timeOfDay;
    if (usedTimes.has(tod) && act.timeOfDay !== 'any') continue;

    picked.push(act);
    hours += act.durationHours;
    spent += act.price;
    usedTimes.add(tod);

    if (picked.length >= 4) break;
  }

  // Sort by time of day
  const order: Record<string, number> = { morning: 0, afternoon: 1, evening: 2, any: 3 };
  picked.sort((a, b) => order[a.timeOfDay] - order[b.timeOfDay]);

  return picked;
}

export function generateItinerary(input: PlannerInput): Itinerary {
  const destination = destinations.find(d => d.id === input.destinationId) || destinations[0];
  const travelers = Math.max(1, input.travelers);

  // Step 1: Allocate budget
  // Rule: ~15% transport, ~40% hotel, ~25% activities, ~20% food
  const transportBudget = input.budget * 0.15;
  const hotelBudget = input.budget * 0.40;
  const activitiesBudget = input.budget * 0.25;

  const budgetPerNight = hotelBudget / input.days;

  // Step 2: Pick transport & hotel
  const transport = selectTransport(input.destinationId, transportBudget * 2, input.days);
  const hotel = selectHotel(input.destinationId, budgetPerNight);

  // Step 3: Build itinerary day by day
  const allActivities = [...(activitiesByCity[input.destinationId] || activitiesByCity.paris)];
  const days: ItineraryDay[] = [];
  let activitiesSpent = 0;
  const used = new Set<string>();

  const start = new Date(input.startDate || new Date().toISOString().split('T')[0]);

  for (let i = 0; i < input.days; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);

    const available = allActivities.filter((a: Activity) => !used.has(a.id));
    const remainingForDay = Math.max(30, (activitiesBudget - activitiesSpent) / Math.max(1, input.days - i));

    const dayActs = pickActivitiesForDay(available, input.preferences, i, remainingForDay);
    dayActs.forEach((a: Activity) => used.add(a.id));

    const dayCost = dayActs.reduce((s: number, a: Activity) => s + a.price, 0);
    activitiesSpent += dayCost;

    days.push({
      dayNumber: i + 1,
      date: date.toISOString().split('T')[0],
      activities: dayActs,
      totalCost: dayCost,
    });
  }

  // Step 4: Compute breakdown
  const hotelTotal = hotel.pricePerNight * input.days;
  const activitiesTotal = days.reduce((s: number, d: ItineraryDay) => s + d.totalCost, 0);
  const foodTotal = Math.round(25 * input.days * travelers); // estimated
  const transportTotal = transport.price;
  const total = transportTotal + hotelTotal + activitiesTotal + foodTotal;

  // Step 5: Tips
  const tips: string[] = [];
  if (total > input.budget) {
    tips.push(`⚠️ Itinerary exceeds budget by $${(total - input.budget).toFixed(0)}. Consider switching to train/bus or a cheaper hotel.`);
  }
  if (input.preferences.includes('gastronomy')) tips.push(`🍽️ Save money by eating lunch at local markets — tastier and cheaper!`);
  if (input.preferences.includes('culture')) tips.push(`🎟️ Many museums have free entry on the first Sunday of the month.`);
  if (input.preferences.includes('adventure')) tips.push(`🥾 Book adventure activities 2–3 days in advance to secure spots.`);
  if (input.days >= 5) tips.push(`🚶 Reserve a free day for spontaneous exploration!`);
  tips.push(`📱 Download the destination's offline map before departure.`);

  return {
    destination,
    transport,
    hotel,
    days,
    breakdown: {
      transport: transportTotal,
      hotel: hotelTotal,
      activities: activitiesTotal,
      food: foodTotal,
      total,
    },
    remainingBudget: input.budget - total,
    tips,
  };
}
