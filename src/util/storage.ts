// Local storage utilities for persisting user data

export interface MoodEntry {
  id: string;
  date: string;
  mood: string;
  emoji: string;
  intensity: number;
  notes?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  joinedDate: string;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}

// Mood entries
export const getMoodEntries = (): MoodEntry[] => {
  const data = localStorage.getItem('moodEntries');
  return data ? JSON.parse(data) : [];
};

export const saveMoodEntry = (entry: MoodEntry): void => {
  const entries = getMoodEntries();
  entries.push(entry);
  localStorage.setItem('moodEntries', JSON.stringify(entries));
};

export const deleteMoodEntry = (id: string): void => {
  const entries = getMoodEntries().filter(e => e.id !== id);
  localStorage.setItem('moodEntries', JSON.stringify(entries));
};

// Journal entries
export const getJournalEntries = (): JournalEntry[] => {
  const data = localStorage.getItem('journalEntries');
  return data ? JSON.parse(data) : [];
};

export const saveJournalEntry = (entry: JournalEntry): void => {
  const entries = getJournalEntries();
  const existingIndex = entries.findIndex(e => e.id === entry.id);
  
  if (existingIndex >= 0) {
    entries[existingIndex] = entry;
  } else {
    entries.push(entry);
  }
  
  localStorage.setItem('journalEntries', JSON.stringify(entries));
};

export const deleteJournalEntry = (id: string): void => {
  const entries = getJournalEntries().filter(e => e.id !== id);
  localStorage.setItem('journalEntries', JSON.stringify(entries));
};

// Chat sessions
export const getChatSessions = (): ChatSession[] => {
  const data = localStorage.getItem('chatSessions');
  return data ? JSON.parse(data) : [];
};

export const saveChatSession = (session: ChatSession): void => {
  const sessions = getChatSessions();
  const existingIndex = sessions.findIndex(s => s.id === session.id);
  
  if (existingIndex >= 0) {
    sessions[existingIndex] = session;
  } else {
    sessions.push(session);
  }
  
  localStorage.setItem('chatSessions', JSON.stringify(sessions));
};

export const deleteChatSession = (id: string): void => {
  const sessions = getChatSessions().filter(s => s.id !== id);
  localStorage.setItem('chatSessions', JSON.stringify(sessions));
};

// User profile
export const getUserProfile = (): UserProfile | null => {
  const data = localStorage.getItem('userProfile');
  return data ? JSON.parse(data) : null;
};

export const saveUserProfile = (profile: UserProfile): void => {
  localStorage.setItem('userProfile', JSON.stringify(profile));
};

// Initialize default profile if none exists
export const initializeProfile = (): void => {
  if (!getUserProfile()) {
    const defaultProfile: UserProfile = {
      name: 'Guest User',
      email: '',
      joinedDate: new Date().toISOString(),
      preferences: {
        theme: 'light',
        notifications: true,
      },
    };
    saveUserProfile(defaultProfile);
  }
};
