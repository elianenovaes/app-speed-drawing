import { User, Challenge } from "./types";

// Simulação de banco de dados local (localStorage)
export const storage = {
  // Usuários
  getUsers: (): User[] => {
    if (typeof window === "undefined") return [];
    const users = localStorage.getItem("speedDrawUsers");
    return users ? JSON.parse(users) : [];
  },
  
  saveUser: (user: User) => {
    const users = storage.getUsers();
    users.push(user);
    localStorage.setItem("speedDrawUsers", JSON.stringify(users));
  },
  
  getUserByEmail: (email: string): User | null => {
    const users = storage.getUsers();
    return users.find(u => u.email === email) || null;
  },
  
  updateUser: (userId: string, updates: Partial<User>) => {
    const users = storage.getUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index !== -1) {
      users[index] = { ...users[index], ...updates };
      localStorage.setItem("speedDrawUsers", JSON.stringify(users));
    }
  },
  
  // Desafios
  getChallenges: (userId?: string): Challenge[] => {
    if (typeof window === "undefined") return [];
    const challenges = localStorage.getItem("speedDrawChallenges");
    const allChallenges: Challenge[] = challenges ? JSON.parse(challenges) : [];
    
    if (userId) {
      return allChallenges.filter(c => c.userId === userId);
    }
    return allChallenges;
  },
  
  saveChallenge: (challenge: Challenge) => {
    const challenges = storage.getChallenges();
    challenges.push(challenge);
    localStorage.setItem("speedDrawChallenges", JSON.stringify(challenges));
  },
  
  // Sessão
  getCurrentUser: (): User | null => {
    if (typeof window === "undefined") return null;
    const userId = localStorage.getItem("currentUserId");
    if (!userId) return null;
    const users = storage.getUsers();
    return users.find(u => u.id === userId) || null;
  },
  
  setCurrentUser: (userId: string | null) => {
    if (userId) {
      localStorage.setItem("currentUserId", userId);
    } else {
      localStorage.removeItem("currentUserId");
    }
  },
  
  logout: () => {
    localStorage.removeItem("currentUserId");
  }
};
