export type Language = 'en' | 'ta';

export interface User {
  id: string;
  name: string;
  email: string;
  school: string;
  district: string;
  createdAt: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface Lesson {
  id: string;
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
  videoUrl?: string;
  content: string; // Markdown supported
}

export interface Topic {
  id: string;
  nameEn: string;
  nameTa: string;
  icon: string;
  lessons: Lesson[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  image?: string; // Base64
}

export interface Quiz {
  id: string;
  titleEn: string;
  questions: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
  }[];
}

export interface UsageStats {
  date: string; // YYYY-MM-DD
  secondsUsed: number;
  lessonsCompleted: number;
  doubtsAsked: number;
}

export const MAX_DAILY_SECONDS = 7200; // 2 Hours