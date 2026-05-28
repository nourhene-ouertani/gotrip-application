// ============================================
// Simulated backend with localStorage persistence
// This acts as our "database" layer
// ============================================

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  createdAt: string;
}

export interface Trip {
  id: string;
  userId: string;
  destinationId: string;
  title: string;
  startDate: string;
  endDate: string;
  budget: number;
  notes: string;
  createdAt: string;
}

export interface SavedPlace {
  id: string;
  userId: string;
  destinationId: string;
  savedAt: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

// Delay to simulate real network
const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

// ============================================
// Storage keys
// ============================================
const K = {
  users: 'gotrip_users',
  session: 'gotrip_session',
  trips: 'gotrip_trips',
  saved: 'gotrip_saved',
  chat: 'gotrip_chat',
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ============================================
// Auth
// ============================================
export const AuthDB = {
  async register(email: string, password: string, name: string): Promise<User> {
    await delay(400);
    const users = read<(User & { password: string })[]>(K.users, []);
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists');
    }
    const user: User & { password: string } = {
      id: 'u_' + Date.now().toString(36),
      email, password, name,
      avatar: name.charAt(0).toUpperCase(),
      createdAt: new Date().toISOString(),
    };
    users.push(user);
    write(K.users, users);
    const { password: _pw, ...publicUser } = user;
    write(K.session, publicUser);
    return publicUser;
  },

  async login(email: string, password: string): Promise<User> {
    await delay(400);
    const users = read<(User & { password: string })[]>(K.users, []);
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) throw new Error('Invalid email or password');
    const { password: _pw, ...publicUser } = found;
    write(K.session, publicUser);
    return publicUser;
  },

  async logout() {
    await delay(150);
    localStorage.removeItem(K.session);
  },

  async current(): Promise<User | null> {
    return read<User | null>(K.session, null);
  },
};

// ============================================
// Trips
// ============================================
export const TripsDB = {
  async list(userId: string): Promise<Trip[]> {
    await delay(200);
    return read<Trip[]>(K.trips, []).filter(t => t.userId === userId);
  },

  async create(trip: Omit<Trip, 'id' | 'createdAt'>): Promise<Trip> {
    await delay(300);
    const all = read<Trip[]>(K.trips, []);
    const newTrip: Trip = { ...trip, id: 't_' + Date.now().toString(36), createdAt: new Date().toISOString() };
    all.push(newTrip);
    write(K.trips, all);
    return newTrip;
  },

  async remove(id: string) {
    await delay(200);
    const all = read<Trip[]>(K.trips, []).filter(t => t.id !== id);
    write(K.trips, all);
  },
};

// ============================================
// Saved places
// ============================================
export const SavedDB = {
  async list(userId: string): Promise<SavedPlace[]> {
    return read<SavedPlace[]>(K.saved, []).filter(s => s.userId === userId);
  },

  async toggle(userId: string, destinationId: string): Promise<boolean> {
    await delay(150);
    const all = read<SavedPlace[]>(K.saved, []);
    const idx = all.findIndex(s => s.userId === userId && s.destinationId === destinationId);
    if (idx >= 0) {
      all.splice(idx, 1);
      write(K.saved, all);
      return false;
    }
    all.push({ id: 's_' + Date.now().toString(36), userId, destinationId, savedAt: new Date().toISOString() });
    write(K.saved, all);
    return true;
  },

  async isSaved(userId: string, destinationId: string): Promise<boolean> {
    const all = read<SavedPlace[]>(K.saved, []);
    return all.some(s => s.userId === userId && s.destinationId === destinationId);
  },
};

// ============================================
// Chat history
// ============================================
export const ChatDB = {
  async list(userId: string): Promise<ChatMessage[]> {
    return read<ChatMessage[]>(K.chat, []).filter(m => m.userId === userId);
  },

  async push(userId: string, role: 'user' | 'assistant', content: string): Promise<ChatMessage> {
    const all = read<ChatMessage[]>(K.chat, []);
    const msg: ChatMessage = {
      id: 'm_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      userId, role, content,
      createdAt: new Date().toISOString(),
    };
    all.push(msg);
    write(K.chat, all);
    return msg;
  },

  async clear(userId: string) {
    const all = read<ChatMessage[]>(K.chat, []).filter(m => m.userId !== userId);
    write(K.chat, all);
  },
};
