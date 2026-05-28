// Data used by the AI planner — hotels, activities and transport per city
// All photos are real Unsplash URLs

export type ActivityCategory = 'culture' | 'gastronomy' | 'nature' | 'shopping' | 'adventure' | 'beach' | 'nightlife' | 'art' | 'tech' | 'history' | 'wine' | 'wellness' | 'urban' | 'romance' | 'luxury' | 'food';

export interface Hotel {
  id: string;
  name: string;
  pricePerNight: number;
  stars: 1 | 2 | 3 | 4 | 5;
  image: string;
  description: string;
  distanceToCenter: string;
}

export interface Activity {
  id: string;
  name: string;
  category: ActivityCategory;
  price: number;
  durationHours: number;
  image: string;
  description: string;
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'any';
}

export interface TransportOption {
  id: string;
  type: 'flight' | 'train' | 'bus' | 'car';
  price: number;
  durationHours: number;
  co2: 'low' | 'medium' | 'high';
  description: string;
  image: string;
}

// ============= HOTELS =============
export const hotelsByCity: Record<string, Hotel[]> = {
  paris: [
    { id: 'par-h1', name: 'Hôtel du Nord', pricePerNight: 65, stars: 2, image: 'https://images.unsplash.com/photo-1455587734955-081b22074882?auto=format&fit=crop&w=800&q=80', description: 'Cozy 2★ hotel near Canal Saint-Martin', distanceToCenter: '2.1 km' },
    { id: 'par-h2', name: 'Hôtel Montmartre', pricePerNight: 120, stars: 3, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', description: 'Charming 3★ near Sacré-Cœur with balcony views', distanceToCenter: '3.5 km' },
    { id: 'par-h3', name: 'Le Marais Boutique', pricePerNight: 180, stars: 4, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80', description: 'Elegant 4★ in the heart of Le Marais', distanceToCenter: '0.8 km' },
    { id: 'par-h4', name: 'Hôtel Ritz Paris', pricePerNight: 450, stars: 5, image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80', description: 'Legendary 5★ palace on Place Vendôme', distanceToCenter: '0.5 km' },
  ],
  tokyo: [
    { id: 'tok-h1', name: 'Capsule Hotel Shibuya', pricePerNight: 40, stars: 1, image: 'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?auto=format&fit=crop&w=800&q=80', description: 'Authentic capsule experience in Shibuya', distanceToCenter: '1.2 km' },
    { id: 'tok-h2', name: 'Shinjuku Garden Hotel', pricePerNight: 110, stars: 3, image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80', description: 'Modern 3★ near Shinjuku station', distanceToCenter: '2.0 km' },
    { id: 'tok-h3', name: 'Park Hyatt Tokyo', pricePerNight: 380, stars: 5, image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=80', description: 'Luxury 5★ with Mount Fuji views', distanceToCenter: '2.5 km' },
  ],
  'new-york': [
    { id: 'ny-h1', name: 'Pod 51 Hotel', pricePerNight: 95, stars: 2, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80', description: 'Compact, modern rooms in Midtown', distanceToCenter: '1.0 km' },
    { id: 'ny-h2', name: 'The Greenwich Hotel', pricePerNight: 250, stars: 4, image: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=800&q=80', description: 'Tribeca boutique hotel with pool', distanceToCenter: '3.2 km' },
    { id: 'ny-h3', name: 'The Plaza', pricePerNight: 650, stars: 5, image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80', description: 'Iconic 5★ landmark on Central Park', distanceToCenter: '0.9 km' },
  ],
  bali: [
    { id: 'bal-h1', name: 'Ubud Rice Field Villa', pricePerNight: 45, stars: 2, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80', description: 'Traditional bungalow with rice field view', distanceToCenter: '3.0 km' },
    { id: 'bal-h2', name: 'Seminyak Beach Resort', pricePerNight: 150, stars: 4, image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80', description: 'Beachfront 4★ resort with infinity pool', distanceToCenter: '4.2 km' },
    { id: 'bal-h3', name: 'Four Seasons Jimbaran', pricePerNight: 520, stars: 5, image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80', description: 'Luxury 5★ villas on the cliff', distanceToCenter: '12 km' },
  ],
  rome: [
    { id: 'rom-h1', name: 'Trastevere Hostel', pricePerNight: 35, stars: 1, image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80', description: 'Social hostel in charming Trastevere', distanceToCenter: '1.5 km' },
    { id: 'rom-h2', name: 'Hotel Raphael', pricePerNight: 200, stars: 4, image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80', description: 'Ivy-covered 4★ near Piazza Navona', distanceToCenter: '0.6 km' },
    { id: 'rom-h3', name: 'Hotel de Russie', pricePerNight: 480, stars: 5, image: 'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?auto=format&fit=crop&w=800&q=80', description: '5★ luxury between Piazza del Popolo and Spanish Steps', distanceToCenter: '0.8 km' },
  ],
  dubai: [
    { id: 'dub-h1', name: 'Rove Downtown', pricePerNight: 85, stars: 3, image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80', description: 'Hip 3★ near Burj Khalifa', distanceToCenter: '1.0 km' },
    { id: 'dub-h2', name: 'Atlantis The Palm', pricePerNight: 320, stars: 5, image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80', description: 'Iconic 5★ on Palm Jumeirah', distanceToCenter: '15 km' },
  ],
  barcelona: [
    { id: 'bar-h1', name: 'Generator Barcelona', pricePerNight: 30, stars: 1, image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=80', description: 'Trendy hostel in Gràcia', distanceToCenter: '2.5 km' },
    { id: 'bar-h2', name: 'Hotel 1898', pricePerNight: 180, stars: 4, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80', description: '4★ on La Rambla with rooftop pool', distanceToCenter: '0.3 km' },
    { id: 'bar-h3', name: 'W Barcelona', pricePerNight: 400, stars: 5, image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80', description: 'Sail-shaped 5★ on Barceloneta beach', distanceToCenter: '2.0 km' },
  ],
  'cape-town': [
    { id: 'ct-h1', name: 'Never@home Hostel', pricePerNight: 25, stars: 1, image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80', description: 'Social hostel in Green Point', distanceToCenter: '2.0 km' },
    { id: 'ct-h2', name: 'The Table Bay Hotel', pricePerNight: 280, stars: 5, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', description: '5★ luxury at the V&A Waterfront', distanceToCenter: '1.5 km' },
  ],
  santorini: [
    { id: 'san-h1', name: 'Fira Backpackers', pricePerNight: 40, stars: 1, image: 'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=800&q=80', description: 'Budget stay in Fira with caldera views', distanceToCenter: '0.5 km' },
    { id: 'san-h2', name: 'Astra Suites', pricePerNight: 240, stars: 4, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=800&q=80', description: 'Cycladic suites with infinity pool in Imerovigli', distanceToCenter: '3.0 km' },
    { id: 'san-h3', name: 'Canaves Oia Suites', pricePerNight: 680, stars: 5, image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80', description: 'Iconic cave suites overlooking the caldera', distanceToCenter: '7.0 km' },
  ],
  marrakech: [
    { id: 'mar-h1', name: 'Equity Point Hostel', pricePerNight: 20, stars: 1, image: 'https://images.unsplash.com/photo-1548017544-21d36f70e1ee?auto=format&fit=crop&w=800&q=80', description: 'Social hostel in the heart of the Medina', distanceToCenter: '0.8 km' },
    { id: 'mar-h2', name: 'Riad Kniza', pricePerNight: 160, stars: 4, image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=80', description: 'Traditional riad with zellij courtyard', distanceToCenter: '0.6 km' },
    { id: 'mar-h3', name: 'La Mamounia', pricePerNight: 550, stars: 5, image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=800&q=80', description: 'Legendary palace hotel with 8-hectare gardens', distanceToCenter: '1.2 km' },
  ],
  kyoto: [
    { id: 'kyo-h1', name: 'Piece Hostel Sanjo', pricePerNight: 35, stars: 1, image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80', description: 'Stylish hostel near Sanjo shopping street', distanceToCenter: '1.5 km' },
    { id: 'kyo-h2', name: 'Hotel Kanra Kyoto', pricePerNight: 200, stars: 4, image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80', description: 'Modern ryokan-style rooms with private onsen', distanceToCenter: '1.0 km' },
    { id: 'kyo-h3', name: 'Hoshinoya Kyoto', pricePerNight: 950, stars: 5, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80', description: 'Riverside ryokan reached only by boat', distanceToCenter: '8.0 km' },
  ],
  reykjavik: [
    { id: 'rey-h1', name: 'KEX Hostel', pricePerNight: 45, stars: 1, image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80', description: 'Hip hostel in a former biscuit factory', distanceToCenter: '0.5 km' },
    { id: 'rey-h2', name: 'Canopy by Hilton', pricePerNight: 220, stars: 4, image: 'https://images.unsplash.com/photo-1490654156367-0a0a8f3f2e5d?auto=format&fit=crop&w=800&q=80', description: 'Downtown 4★ with local art and rooftop bar', distanceToCenter: '0.3 km' },
    { id: 'rey-h3', name: 'The Retreat at Blue Lagoon', pricePerNight: 1400, stars: 5, image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=800&q=80', description: 'Ultra-luxury spa resort in the lava fields', distanceToCenter: '48 km' },
  ],
  sydney: [
    { id: 'syd-h1', name: 'Wake Up! Sydney', pricePerNight: 35, stars: 1, image: 'https://images.unsplash.com/photo-1524293581917-878a6d017c71?auto=format&fit=crop&w=800&q=80', description: 'Award-winning hostel near Central Station', distanceToCenter: '1.5 km' },
    { id: 'syd-h2', name: 'Ovolo Woolloomooloo', pricePerNight: 260, stars: 4, image: 'https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?auto=format&fit=crop&w=800&q=80', description: 'Converted wharf hotel with harbor views', distanceToCenter: '1.0 km' },
    { id: 'syd-h3', name: 'Park Hyatt Sydney', pricePerNight: 950, stars: 5, image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80', description: 'Front-row Opera House & Harbour Bridge views', distanceToCenter: '0.5 km' },
  ],
  rio: [
    { id: 'rio-h1', name: 'Che Lagarto Copacabana', pricePerNight: 22, stars: 1, image: 'https://images.unsplash.com/photo-1544989164-22dc2c8e31f8?auto=format&fit=crop&w=800&q=80', description: 'Party hostel steps from the beach', distanceToCenter: '8.0 km' },
    { id: 'rio-h2', name: 'Hotel Santa Teresa', pricePerNight: 180, stars: 4, image: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=800&q=80', description: 'Colonial mansion turned boutique hotel', distanceToCenter: '3.5 km' },
    { id: 'rio-h3', name: 'Copacabana Palace', pricePerNight: 650, stars: 5, image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80', description: 'Art-deco icon on Copacabana beach since 1923', distanceToCenter: '7.5 km' },
  ],
  istanbul: [
    { id: 'ist-h1', name: 'Cheers Hostel', pricePerNight: 18, stars: 1, image: 'https://images.unsplash.com/photo-1541432901042-21f4fe3a7200?auto=format&fit=crop&w=800&q=80', description: 'Rooftop terrace views of Hagia Sophia', distanceToCenter: '0.3 km' },
    { id: 'ist-h2', name: 'Hotel Ibrahim Pasha', pricePerNight: 140, stars: 4, image: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=800&q=80', description: 'Ottoman-style boutique near Sultanahmet', distanceToCenter: '0.4 km' },
    { id: 'ist-h3', name: 'Four Seasons Bosphorus', pricePerNight: 580, stars: 5, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80', description: 'Restored 19th-century palace on the water', distanceToCenter: '3.0 km' },
  ],
  amsterdam: [
    { id: 'ams-h1', name: 'ClinkNOORD', pricePerNight: 38, stars: 1, image: 'https://images.unsplash.com/photo-1519571462219-ec12ca698118?auto=format&fit=crop&w=800&q=80', description: 'Converted lab across the IJ river', distanceToCenter: '2.0 km' },
    { id: 'ams-h2', name: 'Hotel Pulitzer', pricePerNight: 280, stars: 5, image: 'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?auto=format&fit=crop&w=800&q=80', description: '25 connected canal houses in the Jordaan', distanceToCenter: '0.8 km' },
    { id: 'ams-h3', name: 'Waldorf Astoria', pricePerNight: 720, stars: 5, image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=800&q=80', description: 'Six 17th-century palaces on Herengracht', distanceToCenter: '0.7 km' },
  ],
};

// ============= ACTIVITIES =============
export const activitiesByCity: Record<string, Activity[]> = {
  paris: [
    { id: 'par-a1', name: 'Eiffel Tower visit', category: 'culture', price: 28, durationHours: 2, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80', description: 'Summit access with panoramic views', timeOfDay: 'morning' },
    { id: 'par-a2', name: 'Louvre Museum tour', category: 'culture', price: 22, durationHours: 3, image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80', description: 'See the Mona Lisa and 35,000+ artworks', timeOfDay: 'morning' },
    { id: 'par-a3', name: 'Seine river cruise', category: 'nature', price: 15, durationHours: 1, image: 'https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?auto=format&fit=crop&w=800&q=80', description: '1-hour cruise past iconic monuments', timeOfDay: 'evening' },
    { id: 'par-a4', name: 'French cuisine dinner', category: 'gastronomy', price: 65, durationHours: 2, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80', description: '3-course bistro dinner with wine', timeOfDay: 'evening' },
    { id: 'par-a5', name: 'Montmartre food walk', category: 'gastronomy', price: 45, durationHours: 3, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80', description: 'Cheese, wine & pastry tasting', timeOfDay: 'afternoon' },
    { id: 'par-a6', name: 'Galeries Lafayette shopping', category: 'shopping', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80', description: 'Iconic department store', timeOfDay: 'afternoon' },
    { id: 'par-a7', name: 'Moulin Rouge show', category: 'nightlife', price: 95, durationHours: 3, image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80', description: 'Legendary cabaret with champagne', timeOfDay: 'evening' },
  ],
  tokyo: [
    { id: 'tok-a1', name: 'Senso-ji Temple', category: 'culture', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80', description: 'Ancient Buddhist temple in Asakusa', timeOfDay: 'morning' },
    { id: 'tok-a2', name: 'Shibuya Crossing experience', category: 'adventure', price: 0, durationHours: 1, image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80', description: 'Walk the world\'s busiest crossing', timeOfDay: 'evening' },
    { id: 'tok-a3', name: 'Tsukiji sushi breakfast', category: 'gastronomy', price: 35, durationHours: 2, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80', description: 'Freshest sushi at Tsukiji Outer Market', timeOfDay: 'morning' },
    { id: 'tok-a4', name: 'Ramen tasting tour', category: 'gastronomy', price: 50, durationHours: 2, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80', description: 'Try 3 different ramen styles', timeOfDay: 'afternoon' },
    { id: 'tok-a5', name: 'Akihabara gaming', category: 'shopping', price: 20, durationHours: 3, image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80', description: 'Anime, gaming arcades & electronics', timeOfDay: 'afternoon' },
    { id: 'tok-a6', name: 'Meiji Shrine walk', category: 'nature', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80', description: 'Peaceful Shinto shrine in the forest', timeOfDay: 'morning' },
    { id: 'tok-a7', name: 'TeamLab Planets', category: 'art', price: 30, durationHours: 2, image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&w=800&q=80', description: 'Immersive digital art museum', timeOfDay: 'afternoon' },
    { id: 'tok-a8', name: 'Shinjuku nightlife', category: 'nightlife', price: 40, durationHours: 3, image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80', description: 'Golden Gai bars and neon streets', timeOfDay: 'evening' },
    { id: 'tok-a9', name: 'Harajuku fashion street', category: 'shopping', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80', description: 'Takeshita Street and vintage shops', timeOfDay: 'afternoon' },
    { id: 'tok-a10', name: 'Ueno Park museums', category: 'culture', price: 10, durationHours: 3, image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80', description: 'National Museum and cherry blossoms', timeOfDay: 'morning' },
  ],
  'new-york': [
    { id: 'ny-a1', name: 'Statue of Liberty ferry', category: 'culture', price: 24, durationHours: 4, image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=800&q=80', description: 'Ferry to Liberty and Ellis Islands', timeOfDay: 'morning' },
    { id: 'ny-a2', name: 'Broadway show', category: 'nightlife', price: 120, durationHours: 3, image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=80', description: 'World-famous theater experience', timeOfDay: 'evening' },
    { id: 'ny-a3', name: 'Central Park bike tour', category: 'nature', price: 45, durationHours: 2, image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=800&q=80', description: 'Guided bike tour of the park', timeOfDay: 'morning' },
    { id: 'ny-a4', name: 'NYC pizza crawl', category: 'gastronomy', price: 40, durationHours: 3, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80', description: 'Taste 4 iconic pizza joints', timeOfDay: 'afternoon' },
    { id: 'ny-a5', name: '5th Avenue shopping', category: 'shopping', price: 0, durationHours: 3, image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=800&q=80', description: 'Flagship stores & luxury brands', timeOfDay: 'afternoon' },
  ],
  bali: [
    { id: 'bal-a1', name: 'Tegallalang rice terraces', category: 'nature', price: 5, durationHours: 2, image: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=800&q=80', description: 'Iconic green rice terraces in Ubud', timeOfDay: 'morning' },
    { id: 'bal-a2', name: 'Sunrise Mount Batur trek', category: 'adventure', price: 45, durationHours: 6, image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80', description: 'Hike an active volcano at sunrise', timeOfDay: 'morning' },
    { id: 'bal-a3', name: 'Uluwatu temple + Kecak', category: 'culture', price: 15, durationHours: 3, image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=800&q=80', description: 'Cliff temple with sunset Kecak dance', timeOfDay: 'evening' },
    { id: 'bal-a4', name: 'Surf lesson in Canggu', category: 'adventure', price: 30, durationHours: 2, image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80', description: 'Beginner-friendly surf on black sand', timeOfDay: 'morning' },
    { id: 'bal-a5', name: 'Warung food tour', category: 'gastronomy', price: 20, durationHours: 3, image: 'https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=800&q=80', description: 'Taste authentic Balinese cuisine', timeOfDay: 'afternoon' },
    { id: 'bal-a6', name: 'Beach day Seminyak', category: 'beach', price: 10, durationHours: 5, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80', description: 'Sunbed, umbrella & sunset cocktails', timeOfDay: 'afternoon' },
  ],
  rome: [
    { id: 'rom-a1', name: 'Colosseum & Forum', category: 'culture', price: 18, durationHours: 3, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80', description: 'Guided tour of ancient Rome', timeOfDay: 'morning' },
    { id: 'rom-a2', name: 'Vatican Museums', category: 'culture', price: 22, durationHours: 4, image: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&w=800&q=80', description: 'Sistine Chapel & Raphael Rooms', timeOfDay: 'morning' },
    { id: 'rom-a3', name: 'Trastevere food tour', category: 'gastronomy', price: 55, durationHours: 3, image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80', description: 'Pasta, pizza & gelato tastings', timeOfDay: 'evening' },
    { id: 'rom-a4', name: 'Pasta making class', category: 'gastronomy', price: 70, durationHours: 3, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80', description: 'Learn to make fresh pasta & tiramisu', timeOfDay: 'afternoon' },
    { id: 'rom-a5', name: 'Villa Borghese gardens', category: 'nature', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&w=800&q=80', description: 'Relax in Rome\'s largest park', timeOfDay: 'afternoon' },
  ],
  dubai: [
    { id: 'dub-a1', name: 'Burj Khalifa observation', category: 'adventure', price: 45, durationHours: 2, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80', description: 'Views from the world\'s tallest building', timeOfDay: 'evening' },
    { id: 'dub-a2', name: 'Desert safari', category: 'adventure', price: 70, durationHours: 6, image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=800&q=80', description: 'Dune bashing, dinner & belly dance', timeOfDay: 'afternoon' },
    { id: 'dub-a3', name: 'Dubai Mall shopping', category: 'shopping', price: 0, durationHours: 4, image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=800&q=80', description: '1200+ stores, aquarium & fountain', timeOfDay: 'afternoon' },
    { id: 'dub-a4', name: 'Old Dubai food tour', category: 'gastronomy', price: 40, durationHours: 3, image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80', description: 'Souks, spices & street food', timeOfDay: 'afternoon' },
  ],
  barcelona: [
    { id: 'bar-a1', name: 'Sagrada Familia', category: 'culture', price: 26, durationHours: 2, image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=800&q=80', description: 'Gaudí\'s unfinished masterpiece', timeOfDay: 'morning' },
    { id: 'bar-a2', name: 'Park Güell', category: 'culture', price: 10, durationHours: 2, image: 'https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?auto=format&fit=crop&w=800&q=80', description: 'Colorful Gaudí park with city views', timeOfDay: 'morning' },
    { id: 'bar-a3', name: 'Tapas crawl in El Born', category: 'gastronomy', price: 50, durationHours: 3, image: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?auto=format&fit=crop&w=800&q=80', description: '4 tapas bars + wine pairings', timeOfDay: 'evening' },
    { id: 'bar-a4', name: 'La Boqueria market', category: 'gastronomy', price: 15, durationHours: 2, image: 'https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=800&q=80', description: 'Taste your way through the iconic market', timeOfDay: 'morning' },
    { id: 'bar-a5', name: 'Barceloneta beach', category: 'beach', price: 0, durationHours: 4, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80', description: 'Sandy beach + chiringuitos', timeOfDay: 'afternoon' },
    { id: 'bar-a6', name: 'Montserrat excursion', category: 'nature', price: 45, durationHours: 6, image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80', description: 'Mountain monastery day trip', timeOfDay: 'morning' },
    { id: 'bar-a7', name: 'Passeig de Gràcia shopping', category: 'shopping', price: 0, durationHours: 3, image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80', description: 'Luxury boutiques on Barcelona\'s Champs-Élysées', timeOfDay: 'afternoon' },
  ],
  'cape-town': [
    { id: 'ct-a1', name: 'Table Mountain cable car', category: 'nature', price: 22, durationHours: 3, image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=800&q=80', description: 'Rotating cable car to the summit', timeOfDay: 'morning' },
    { id: 'ct-a2', name: 'Cape Peninsula tour', category: 'adventure', price: 80, durationHours: 8, image: 'https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=800&q=80', description: 'Chapman\'s Peak, penguins & Cape Point', timeOfDay: 'morning' },
    { id: 'ct-a3', name: 'Stellenbosch wine tour', category: 'gastronomy', price: 65, durationHours: 6, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80', description: '3 wine estates with tastings & lunch', timeOfDay: 'morning' },
    { id: 'ct-a4', name: 'V&A Waterfront dinner', category: 'gastronomy', price: 40, durationHours: 2, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80', description: 'Seafood dinner by the harbor', timeOfDay: 'evening' },
    { id: 'ct-a5', name: 'Shark cage diving', category: 'adventure', price: 150, durationHours: 5, image: 'https://images.unsplash.com/photo-1583224994076-b564e9a4cc91?auto=format&fit=crop&w=800&q=80', description: 'Face-to-face with great whites', timeOfDay: 'morning' },
  ],
  santorini: [
    { id: 'san-a1', name: 'Oia sunset walk', category: 'nature', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80', description: 'Watch the world\'s most famous sunset', timeOfDay: 'evening' },
    { id: 'san-a2', name: 'Caldera catamaran cruise', category: 'adventure', price: 140, durationHours: 5, image: 'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=800&q=80', description: 'Sail the caldera with BBQ & hot springs', timeOfDay: 'afternoon' },
    { id: 'san-a3', name: 'Wine tasting tour', category: 'gastronomy', price: 75, durationHours: 4, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80', description: 'Assyrtiko whites at 3 volcanic wineries', timeOfDay: 'afternoon' },
    { id: 'san-a4', name: 'Red Beach swim', category: 'beach', price: 0, durationHours: 3, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=800&q=80', description: 'Unique red volcanic cliffs and clear water', timeOfDay: 'morning' },
    { id: 'san-a5', name: 'Akrotiri archaeological site', category: 'culture', price: 12, durationHours: 2, image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80', description: 'Bronze Age Minoan ruins', timeOfDay: 'morning' },
  ],
  marrakech: [
    { id: 'mar-a1', name: 'Medina food tour', category: 'gastronomy', price: 35, durationHours: 3, image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=800&q=80', description: 'Tagine, pastilla & mint tea tastings', timeOfDay: 'afternoon' },
    { id: 'mar-a2', name: 'Majorelle Garden', category: 'culture', price: 15, durationHours: 2, image: 'https://images.unsplash.com/photo-1548017544-21d36f70e1ee?auto=format&fit=crop&w=800&q=80', description: 'YSL\'s iconic cobalt-blue garden', timeOfDay: 'morning' },
    { id: 'mar-a3', name: 'Souks shopping tour', category: 'shopping', price: 20, durationHours: 3, image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=80', description: 'Local guide through spice & craft markets', timeOfDay: 'afternoon' },
    { id: 'mar-a4', name: 'Atlas Mountains day trip', category: 'adventure', price: 55, durationHours: 8, image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80', description: 'Berber villages and Ourika Valley', timeOfDay: 'morning' },
    { id: 'mar-a5', name: 'Hammam spa experience', category: 'nature', price: 45, durationHours: 2, image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80', description: 'Traditional Moroccan steam bath', timeOfDay: 'evening' },
  ],
  kyoto: [
    { id: 'kyo-a1', name: 'Fushimi Inari hike', category: 'culture', price: 0, durationHours: 3, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80', description: '10,000 vermilion torii gates trail', timeOfDay: 'morning' },
    { id: 'kyo-a2', name: 'Tea ceremony', category: 'culture', price: 40, durationHours: 2, image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80', description: 'Authentic matcha in a traditional teahouse', timeOfDay: 'afternoon' },
    { id: 'kyo-a3', name: 'Arashiyama bamboo', category: 'nature', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80', description: 'Walk the ethereal bamboo grove', timeOfDay: 'morning' },
    { id: 'kyo-a4', name: 'Nishiki Market tasting', category: 'gastronomy', price: 25, durationHours: 2, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80', description: '"Kyoto\'s kitchen" street food stalls', timeOfDay: 'afternoon' },
    { id: 'kyo-a5', name: 'Geisha spotting in Gion', category: 'nightlife', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80', description: 'Twilight stroll through historic district', timeOfDay: 'evening' },
  ],
  reykjavik: [
    { id: 'rey-a1', name: 'Golden Circle tour', category: 'nature', price: 85, durationHours: 8, image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=800&q=80', description: 'Geysers, waterfalls and Thingvellir', timeOfDay: 'morning' },
    { id: 'rey-a2', name: 'Blue Lagoon entry', category: 'nature', price: 75, durationHours: 3, image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80', description: 'Geothermal spa with silica mud masks', timeOfDay: 'afternoon' },
    { id: 'rey-a3', name: 'Northern Lights hunt', category: 'adventure', price: 90, durationHours: 4, image: 'https://images.unsplash.com/photo-1490654156367-0a0a8f3f2e5d?auto=format&fit=crop&w=800&q=80', description: 'Chase the aurora by super jeep', timeOfDay: 'evening' },
    { id: 'rey-a4', name: 'Icelandic seafood dinner', category: 'gastronomy', price: 80, durationHours: 2, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80', description: 'Fresh catch & fermented shark tasting', timeOfDay: 'evening' },
    { id: 'rey-a5', name: 'Whale watching', category: 'nature', price: 85, durationHours: 3, image: 'https://images.unsplash.com/photo-1583224994076-b564e9a4cc91?auto=format&fit=crop&w=800&q=80', description: 'Humpbacks and dolphins in Faxaflói Bay', timeOfDay: 'morning' },
  ],
  sydney: [
    { id: 'syd-a1', name: 'Opera House tour', category: 'culture', price: 43, durationHours: 1, image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80', description: 'Behind-the-scenes of the iconic venue', timeOfDay: 'morning' },
    { id: 'syd-a2', name: 'Bondi to Coogee walk', category: 'nature', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1523059623039-a9ed027e7fad?auto=format&fit=crop&w=800&q=80', description: '6 km coastal walk past beaches and cliffs', timeOfDay: 'morning' },
    { id: 'syd-a3', name: 'BridgeClimb Sydney', category: 'adventure', price: 174, durationHours: 3, image: 'https://images.unsplash.com/photo-1524293581917-878a6d017c71?auto=format&fit=crop&w=800&q=80', description: 'Climb the Sydney Harbour Bridge', timeOfDay: 'afternoon' },
    { id: 'syd-a4', name: 'Harbor ferry to Manly', category: 'nature', price: 15, durationHours: 2, image: 'https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=800&q=80', description: 'Scenic 30-min ferry ride', timeOfDay: 'afternoon' },
    { id: 'syd-a5', name: 'Modern Australian dinner', category: 'gastronomy', price: 85, durationHours: 2, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80', description: 'Award-winning restaurant with harbor view', timeOfDay: 'evening' },
  ],
  rio: [
    { id: 'rio-a1', name: 'Christ the Redeemer train', category: 'culture', price: 25, durationHours: 3, image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80', description: 'Cog train to the iconic statue', timeOfDay: 'morning' },
    { id: 'rio-a2', name: 'Sugarloaf cable car', category: 'adventure', price: 30, durationHours: 2, image: 'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=800&q=80', description: 'Panoramic views of Guanabara Bay', timeOfDay: 'evening' },
    { id: 'rio-a3', name: 'Copacabana beach day', category: 'beach', price: 10, durationHours: 5, image: 'https://images.unsplash.com/photo-1544989164-22dc2c8e31f8?auto=format&fit=crop&w=800&q=80', description: 'Sunbeds, caipirinhas & volleyball', timeOfDay: 'afternoon' },
    { id: 'rio-a4', name: 'Samba show in Lapa', category: 'nightlife', price: 50, durationHours: 4, image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80', description: 'Live samba at Rio Scenarium', timeOfDay: 'evening' },
    { id: 'rio-a5', name: 'Churrascaria dinner', category: 'gastronomy', price: 55, durationHours: 2, image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80', description: 'All-you-can-eat Brazilian BBQ', timeOfDay: 'evening' },
  ],
  istanbul: [
    { id: 'ist-a1', name: 'Hagia Sophia tour', category: 'culture', price: 25, durationHours: 2, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80', description: '1,500 years of Byzantine history', timeOfDay: 'morning' },
    { id: 'ist-a2', name: 'Grand Bazaar shopping', category: 'shopping', price: 0, durationHours: 3, image: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=800&q=80', description: '4,000 shops in the world\'s oldest mall', timeOfDay: 'afternoon' },
    { id: 'ist-a3', name: 'Bosphorus dinner cruise', category: 'nightlife', price: 65, durationHours: 4, image: 'https://images.unsplash.com/photo-1541432901042-21f4fe3a7200?auto=format&fit=crop&w=800&q=80', description: 'Sail between continents with live music', timeOfDay: 'evening' },
    { id: 'ist-a4', name: 'Turkish breakfast feast', category: 'gastronomy', price: 25, durationHours: 1, image: 'https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=800&q=80', description: 'Serpme kahvalti with 20+ dishes', timeOfDay: 'morning' },
    { id: 'ist-a5', name: 'Turkish hammam', category: 'nature', price: 50, durationHours: 2, image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80', description: 'Traditional bath in a 16th-century hamam', timeOfDay: 'afternoon' },
  ],
  amsterdam: [
    { id: 'ams-a1', name: 'Anne Frank House', category: 'culture', price: 16, durationHours: 1, image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=800&q=80', description: 'WWII hiding place museum (book ahead!)', timeOfDay: 'morning' },
    { id: 'ams-a2', name: 'Van Gogh Museum', category: 'culture', price: 22, durationHours: 2, image: 'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?auto=format&fit=crop&w=800&q=80', description: '200+ paintings including Sunflowers', timeOfDay: 'morning' },
    { id: 'ams-a3', name: 'Canal bike tour', category: 'nature', price: 35, durationHours: 3, image: 'https://images.unsplash.com/photo-1519571462219-ec12ca698118?auto=format&fit=crop&w=800&q=80', description: 'Pedal the 17th-century canal ring', timeOfDay: 'afternoon' },
    { id: 'ams-a4', name: 'Rijksmuseum visit', category: 'culture', price: 22, durationHours: 3, image: 'https://images.unsplash.com/photo-1516205651411-aef33a44f7c2?auto=format&fit=crop&w=800&q=80', description: 'Rembrandt, Vermeer & the Night Watch', timeOfDay: 'afternoon' },
    { id: 'ams-a5', name: 'Brown café crawl', category: 'nightlife', price: 30, durationHours: 3, image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80', description: 'Cozy bars, jenever & bitterballen', timeOfDay: 'evening' },
  ],
  djerba: [
    { id: 'dje-a1', name: 'Houmt Souk souk tour', category: 'shopping', price: 0, durationHours: 2, image: 'https://images.unsplash.com/photo-1549141097-4c37405333d2?auto=format&fit=crop&w=800&q=80', description: 'Explore the vibrant markets and crafts', timeOfDay: 'morning' },
    { id: 'dje-a2', name: 'Sidi Mahrez beach day', category: 'beach', price: 10, durationHours: 4, image: 'https://images.unsplash.com/photo-1566373733075-801326e04a3e?auto=format&fit=crop&w=800&q=80', description: 'Relax on the white sandy beach', timeOfDay: 'afternoon' },
    { id: 'dje-a3', name: 'Guellala pottery village', category: 'culture', price: 15, durationHours: 3, image: 'https://images.unsplash.com/photo-1549141097-4c37405333d2?auto=format&fit=crop&w=800&q=80', description: 'Visit the famous pottery workshops', timeOfDay: 'morning' },
    { id: 'dje-a4', name: 'Camel ride at sunset', category: 'adventure', price: 25, durationHours: 2, image: 'https://images.unsplash.com/photo-1566373733075-801326e04a3e?auto=format&fit=crop&w=800&q=80', description: 'Ride camels along the beach at sunset', timeOfDay: 'evening' },
    { id: 'dje-a5', name: 'Traditional Tunisian dinner', category: 'gastronomy', price: 30, durationHours: 2, image: 'https://images.unsplash.com/photo-1549141097-4c37405333d2?auto=format&fit=crop&w=800&q=80', description: 'Couscous and brik in a local restaurant', timeOfDay: 'evening' },
    { id: 'dje-a6', name: 'El Ghriba synagogue', category: 'culture', price: 5, durationHours: 2, image: 'https://images.unsplash.com/photo-1566373733075-801326e04a3e?auto=format&fit=crop&w=800&q=80', description: 'Visit the oldest synagogue in Africa', timeOfDay: 'morning' },
    { id: 'dje-a7', name: 'Djerba Explore park', category: 'nature', price: 20, durationHours: 3, image: 'https://images.unsplash.com/photo-1549141097-4c37405333d2?auto=format&fit=crop&w=800&q=80', description: 'Crocodile farm and heritage museum', timeOfDay: 'afternoon' },
    { id: 'dje-a8', name: 'Quad biking in the desert', category: 'adventure', price: 40, durationHours: 3, image: 'https://images.unsplash.com/photo-1566373733075-801326e04a3e?auto=format&fit=crop&w=800&q=80', description: 'Off-road adventure in the dunes', timeOfDay: 'afternoon' },
  ],
};

// Add hotels for new cities
export const hotelsDjerba: Hotel[] = [
  { id: 'dje-h1', name: 'Djerba Beach Hotel', pricePerNight: 50, stars: 3, image: 'https://images.unsplash.com/photo-1566373733075-801326e04a3e?auto=format&fit=crop&w=800&q=80', description: 'Comfortable 3★ hotel near the beach', distanceToCenter: '1.5 km' },
  { id: 'dje-h2', name: 'Radisson Blu Palace', pricePerNight: 120, stars: 5, image: 'https://images.unsplash.com/photo-1549141097-4c37405333d2?auto=format&fit=crop&w=800&q=80', description: 'Luxury 5★ resort with spa and pools', distanceToCenter: '3.0 km' },
];

export const hotelsHanoi: Hotel[] = [
  { id: 'han-h1', name: 'Hanoi Old Quarter Hotel', pricePerNight: 30, stars: 2, image: 'https://images.unsplash.com/photo-1555921048-9109fad12783?auto=format&fit=crop&w=800&q=80', description: 'Cozy hotel in the heart of the Old Quarter', distanceToCenter: '0.5 km' },
  { id: 'han-h2', name: 'Sofitel Legend Metropole', pricePerNight: 200, stars: 5, image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80', description: 'Historic luxury hotel with French colonial charm', distanceToCenter: '1.0 km' },
];

// Merge hotels
Object.assign(hotelsByCity, { djerba: hotelsDjerba, hanoi: hotelsHanoi });

// Add activities for Hanoi
const activitiesHanoi: Activity[] = [
  { id: 'han-a1', name: 'Hoan Kiem Lake walk', category: 'nature', price: 0, durationHours: 1, image: 'https://images.unsplash.com/photo-1555921048-9109fad12783?auto=format&fit=crop&w=800&q=80', description: 'Peaceful lake in the city center', timeOfDay: 'morning' },
  { id: 'han-a2', name: 'Street food tour', category: 'gastronomy', price: 25, durationHours: 3, image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80', description: 'Taste pho, bun cha and egg coffee', timeOfDay: 'evening' },
  { id: 'han-a3', name: 'Temple of Literature', category: 'culture', price: 2, durationHours: 2, image: 'https://images.unsplash.com/photo-1555921048-9109fad12783?auto=format&fit=crop&w=800&q=80', description: 'Vietnam\'s first national university', timeOfDay: 'morning' },
  { id: 'han-a4', name: 'Water Puppet Show', category: 'culture', price: 5, durationHours: 1, image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80', description: 'Traditional Vietnamese art form', timeOfDay: 'evening' },
  { id: 'han-a5', name: 'Halong Bay day trip', category: 'nature', price: 40, durationHours: 8, image: 'https://images.unsplash.com/photo-1504457047772-27faf1c00561?auto=format&fit=crop&w=800&q=80', description: 'Cruise through limestone karsts', timeOfDay: 'morning' },
];

// Merge activities
Object.assign(activitiesByCity, { hanoi: activitiesHanoi });

// ============= TRANSPORT =============
// Generic transport options per trip (simulated)
export const transportTemplates = {
  flight: { type: 'flight' as const, co2: 'high' as const, image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80' },
  train: { type: 'train' as const, co2: 'low' as const, image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80' },
  bus: { type: 'bus' as const, co2: 'low' as const, image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80' },
  car: { type: 'car' as const, co2: 'medium' as const, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80' },
};

export function generateTransportOptions(destinationName: string): TransportOption[] {
  return [
    { id: `${destinationName}-flight`, type: 'flight', price: 180, durationHours: 2, co2: 'high', description: `Direct low-cost flight to ${destinationName} (round-trip)`, image: transportTemplates.flight.image },
    { id: `${destinationName}-train`, type: 'train', price: 110, durationHours: 6, co2: 'low', description: `High-speed train to ${destinationName} (round-trip)`, image: transportTemplates.train.image },
    { id: `${destinationName}-bus`, type: 'bus', price: 45, durationHours: 10, co2: 'low', description: `Overnight bus to ${destinationName} (round-trip)`, image: transportTemplates.bus.image },
    { id: `${destinationName}-car`, type: 'car', price: 140, durationHours: 5, co2: 'medium', description: `Car rental with fuel to ${destinationName}`, image: transportTemplates.car.image },
  ];
}

// ============= PREFERENCE ICONS =============
export const preferenceOptions: { id: ActivityCategory; label: string; emoji: string; color: string }[] = [
  { id: 'culture', label: 'Culture', emoji: '🏛️', color: 'from-amber-500 to-orange-500' },
  { id: 'gastronomy', label: 'Gastronomy', emoji: '🍽️', color: 'from-rose-500 to-red-500' },
  { id: 'nature', label: 'Nature', emoji: '🌿', color: 'from-emerald-500 to-teal-500' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️', color: 'from-fuchsia-500 to-pink-500' },
  { id: 'adventure', label: 'Adventure', emoji: '🧗', color: 'from-orange-500 to-amber-600' },
  { id: 'beach', label: 'Beach', emoji: '🏖️', color: 'from-cyan-500 to-sky-500' },
  { id: 'nightlife', label: 'Nightlife', emoji: '🌃', color: 'from-violet-500 to-purple-500' },
];
