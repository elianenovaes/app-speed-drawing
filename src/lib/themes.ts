import { Theme } from "./types";

export const THEMES: Theme[] = [
  // Animais (Grátis)
  { id: "1", name: "Gato", category: "Animais", isPremium: false },
  { id: "2", name: "Cachorro", category: "Animais", isPremium: false },
  { id: "3", name: "Elefante", category: "Animais", isPremium: false },
  { id: "4", name: "Pássaro", category: "Animais", isPremium: false },
  { id: "5", name: "Peixe", category: "Animais", isPremium: false },
  
  // Objetos (Grátis)
  { id: "6", name: "Casa", category: "Objetos", isPremium: false },
  { id: "7", name: "Carro", category: "Objetos", isPremium: false },
  { id: "8", name: "Flor", category: "Objetos", isPremium: false },
  { id: "9", name: "Árvore", category: "Objetos", isPremium: false },
  { id: "10", name: "Bola", category: "Objetos", isPremium: false },
  
  // Comida (Grátis)
  { id: "11", name: "Pizza", category: "Comida", isPremium: false },
  { id: "12", name: "Sorvete", category: "Comida", isPremium: false },
  { id: "13", name: "Hambúrguer", category: "Comida", isPremium: false },
  
  // Fantasia (Premium)
  { id: "14", name: "Unicórnio", category: "Fantasia", isPremium: true },
  { id: "15", name: "Dragão", category: "Fantasia", isPremium: true },
  { id: "16", name: "Sereia", category: "Fantasia", isPremium: true },
  { id: "17", name: "Fada", category: "Fantasia", isPremium: true },
  { id: "18", name: "Castelo Mágico", category: "Fantasia", isPremium: true },
  
  // Ficção Científica (Premium)
  { id: "19", name: "Alienígena", category: "Ficção Científica", isPremium: true },
  { id: "20", name: "Robô", category: "Ficção Científica", isPremium: true },
  { id: "21", name: "Nave Espacial", category: "Ficção Científica", isPremium: true },
  { id: "22", name: "Portal Dimensional", category: "Ficção Científica", isPremium: true },
  
  // Super-heróis (Premium)
  { id: "23", name: "Super-herói", category: "Super-heróis", isPremium: true },
  { id: "24", name: "Vilão", category: "Super-heróis", isPremium: true },
  { id: "25", name: "Capa Voadora", category: "Super-heróis", isPremium: true },
];

export const getThemesByCategory = (isPremium: boolean) => {
  const availableThemes = isPremium 
    ? THEMES 
    : THEMES.filter(t => !t.isPremium);
  
  const categories = Array.from(new Set(availableThemes.map(t => t.category)));
  
  return categories.map(category => ({
    category,
    themes: availableThemes.filter(t => t.category === category)
  }));
};

export const getRandomTheme = (isPremium: boolean, customThemes: string[] = []): Theme => {
  const availableThemes = isPremium 
    ? [...THEMES, ...customThemes.map((name, i) => ({ 
        id: `custom-${i}`, 
        name, 
        category: "Personalizados", 
        isPremium: false 
      }))]
    : [...THEMES.filter(t => !t.isPremium), ...customThemes.map((name, i) => ({ 
        id: `custom-${i}`, 
        name, 
        category: "Personalizados", 
        isPremium: false 
      }))];
  
  return availableThemes[Math.floor(Math.random() * availableThemes.length)];
};
