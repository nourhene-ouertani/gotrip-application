// Rule-based local AI travel assistant — simulates a smart chatbot
import { destinations } from '../data/destinations';

interface Intent {
  patterns: RegExp[];
  respond: () => string;
}

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const intents: Intent[] = [
  {
    patterns: [/hello|hi|hey|bonjour|salut|coucou/i],
    respond: () => `👋 Hi there! I'm TripBot, your AI travel assistant. I can recommend destinations, plan itineraries, suggest activities, or give tips on packing, budget, and more. Where would you like to go?`,
  },
  {
    patterns: [/thank|thanks|merci/i],
    respond: () => `😊 You're welcome! Anything else I can help with on your trip?`,
  },
  {
    patterns: [/budget|cheap|affordable|econom/i],
    respond: () => {
      const cheap = destinations.filter(d => d.priceLevel === 1);
      const list = cheap.map(d => `**${d.name}** (${d.country})`).join(', ');
      return `💰 For budget-friendly adventures, I recommend ${list}. Tips:
• Travel off-season (shoulder months save 20–40%)
• Book flights 6–8 weeks in advance
• Use local transport and street food
• Stay in hostels or guesthouses`;
    },
  },
  {
    patterns: [/beach|plage|sea|ocean/i],
    respond: () => {
      const beaches = destinations.filter(d => d.tags.includes('Beach'));
      return `🏖️ Top beach destinations: ${beaches.map(d => `**${d.name}** — ${d.tagline}`).join(' · ')}. Best time to go is in their shoulder season for great weather and fewer crowds.`;
    },
  },
  {
    patterns: [/mountain|hiking|trek|nature/i],
    respond: () => `⛰️ For mountain adventures, consider **Cape Town** (Table Mountain), **Bali** (Mount Batur sunrise trek), or the Alps. Always check weather, pack layers, and let someone know your route.`,
  },
  {
    patterns: [/food|eat|restaurant|cuisine|manger/i],
    respond: () => `🍽️ Foodie destinations: **Tokyo** (sushi, ramen), **Rome** (carbonara, gelato), **Paris** (patisseries), **Barcelona** (tapas). Tip: eat where locals eat — avoid touristy spots near landmarks.`,
  },
  {
    patterns: [/culture|history|heritage|museum/i],
    respond: () => `🏛️ Culture-rich picks: **Rome** (3000 years of history), **Paris** (Louvre, Musée d'Orsay), **Tokyo** (temples & tradition), **Barcelona** (Gaudí's genius).`,
  },
  {
    patterns: [/romantic|couple|honeymoon|anniversary/i],
    respond: () => `💕 Romantic getaways: **Paris** (classic), **Bali** (private villas & sunsets), **Rome** (twilight walks), **Barcelona** (beach + dining). Book a boutique hotel with a view!`,
  },
  {
    patterns: [/family|kids|children|enfant/i],
    respond: () => `👨‍👩‍👧 Family-friendly: **Tokyo** (Disney + safe streets), **Barcelona** (beach + Park Güell), **New York** (Central Park, museums), **Dubai** (theme parks).`,
  },
  {
    patterns: [/pack|packing|luggage|bag/i],
    respond: () => `🎒 Packing essentials:
• Passport + copies
• Universal adapter
• Medications + first aid
• Comfortable walking shoes
• Reusable water bottle
• Weather-appropriate layers
• Portable charger
Tip: roll clothes to save space!`,
  },
  {
    patterns: [/visa|passport|document/i],
    respond: () => `📘 Always check visa requirements 3+ months ahead. Make sure your passport has 6+ months validity. Carry digital and printed copies of all documents.`,
  },
  {
    patterns: [/safe|safety|danger/i],
    respond: () => `🛡️ Stay safe: register with your embassy, keep digital copies of documents, avoid flashing valuables, use hotel safes, and trust your instincts. Always have travel insurance.`,
  },
  {
    patterns: [/weather|temperature|climate|météo/i],
    respond: () => `🌤️ Check the **Explore** page to see live weather for any destination! Tip: shoulder seasons (spring/autumn) usually offer the best weather + fewer crowds.`,
  },
  {
    patterns: [/how (?:do|can)|start|begin|plan/i],
    respond: () => `🚀 To plan your trip:
1. Pick a destination in **Explore**
2. Check the weather forecast
3. Save highlights to your wishlist
4. Create a trip in the **Planner**
5. Book flights 6–8 weeks out
I'm here at every step!`,
  },
  {
    patterns: [/paris/i],
    respond: () => `🗼 **Paris** — The City of Light! Must-sees: Eiffel Tower, Louvre, Montmartre, Seine river cruise. Best months: April–June, Sept–Oct. Budget: $$$.`,
  },
  {
    patterns: [/tokyo/i],
    respond: () => `🗾 **Tokyo** — An electrifying blend of tradition and tech. Don't miss Shibuya Crossing, Senso-ji, and a sushi breakfast at Tsukiji. Cherry blossom season (late March–April) is magical.`,
  },
  {
    patterns: [/new york|nyc/i],
    respond: () => `🗽 **New York** — Walk the Brooklyn Bridge, catch a Broadway show, and eat pizza at 2am. Get a MetroCard and comfortable shoes — you'll need both!`,
  },
  {
    patterns: [/bali/i],
    respond: () => `🌺 **Bali** — Stay in Ubud for culture, Seminyak for beach vibes, Uluwatu for surf. Rent a scooter, visit rice terraces, and catch a Kecak dance at sunset.`,
  },
  {
    patterns: [/rome|roma/i],
    respond: () => `🏛️ **Rome** — Colosseum, Vatican, Trevi Fountain. Rule: never order cappuccino after 11am, and always eat cacio e pepe in Trastevere.`,
  },
  {
    patterns: [/dubai/i],
    respond: () => `🏙️ **Dubai** — Burj Khalifa views, desert safari, and souks. Best visited Nov–Mar when temperatures are pleasant. Dress modestly in public areas.`,
  },
  {
    patterns: [/barcelona/i],
    respond: () => `🎨 **Barcelona** — Gaudí's Sagrada Familia, Park Güell, and tapas crawls in El Born. Don't miss sunset from Bunker del Carmel.`,
  },
  {
    patterns: [/cape town/i],
    respond: () => `⛰️ **Cape Town** — Cable car up Table Mountain, penguins at Boulders Beach, and wine tasting in Stellenbosch. Oct–Mar is summer.`,
  },
  {
    patterns: [/recommend|suggest|where should|what (?:should|do)/i],
    respond: () => {
      const d = pick(destinations);
      return `✨ How about **${d.name}, ${d.country}**? ${d.tagline}. It's perfect for ${d.tags.join(', ').toLowerCase()} lovers. Want to know more about it?`;
    },
  },
  {
    patterns: [/help|aide|what can you do/i],
    respond: () => `I can help with:
🗺️ Destination recommendations
🌤️ Weather and best time to visit
💰 Budget and planning tips
🎒 Packing lists
🍽️ Food suggestions
🏛️ Cultural highlights

Just ask me about any place!`,
  },
  {
    patterns: [/bye|goodbye|au revoir|see you/i],
    respond: () => `👋 Bon voyage! Come back anytime you need travel inspiration. Safe travels! ✈️`,
  },
];

export function chatbotReply(query: string): Promise<string> {
  return new Promise(resolve => {
    const delay = 500 + Math.random() * 700;
    setTimeout(() => {
      for (const intent of intents) {
        if (intent.patterns.some(p => p.test(query))) {
          resolve(intent.respond());
          return;
        }
      }
      resolve(`🤔 I'm not sure I caught that. Here are some things I can help with:

• Try asking about a destination ("Tell me about Tokyo")
• Ask for recommendations ("Where should I go for a beach holiday?")
• Get travel tips ("How should I pack for a week trip?")
• Ask about budget, food, safety, or culture

Or try mentioning a city like Paris, Tokyo, or Bali!`);
    }, delay);
  });
}
