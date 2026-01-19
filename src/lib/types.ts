// Tipos do aplicativo Speed Drawing

export interface User {
  id: string;
  email: string;
  password: string;
  isPremium: boolean;
  customThemes: string[];
  createdAt: Date;
}

export interface Player {
  id: string;
  name: string;
  time: number;
  finished: boolean;
  position?: number;
}

export interface Challenge {
  id: string;
  theme: string;
  category: string;
  difficulty?: string;
  players: Player[];
  winners: { playerId: string; position: number }[];
  date: Date;
  userId?: string;
}

export interface Theme {
  id: string;
  name: string;
  category: string;
  isPremium: boolean;
}

export const DIFFICULTIES = [
  "com a mão esquerda",
  "de olhos vendados",
  "usando apenas 3 cores",
  "sem tirar a caneta do papel",
  "em 10 traços ou menos",
  "usando formas geométricas",
  "sem usar borracha",
  "com a mão não dominante",
];

export const PREDEFINED_TIMES = [30, 60, 120, 300]; // em segundos
