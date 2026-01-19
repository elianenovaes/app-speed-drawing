"use client";

import { useState, useEffect } from "react";
import { User, Player, Challenge } from "@/lib/types";
import { storage } from "@/lib/storage";
import { AuthScreen } from "@/components/AuthScreen";
import { MainMenu } from "@/components/MainMenu";
import { GameSetup } from "@/components/GameSetup";
import { GameScreen } from "@/components/GameScreen";
import { HistoryScreen } from "@/components/HistoryScreen";
import { PremiumUpgrade } from "@/components/PremiumUpgrade";

type Screen = "auth" | "menu" | "setup" | "game" | "history" | "premium";

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("auth");
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPlayers, setCurrentPlayers] = useState<Player[]>([]);
  const [sameTimeForAll, setSameTimeForAll] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Verificar se há usuário logado
    const user = storage.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setCurrentScreen("menu");
    }
  }, []);

  const handleLogin = (user: User | null) => {
    setCurrentUser(user);
    setCurrentScreen("menu");
  };

  const handleLogout = () => {
    storage.logout();
    setCurrentUser(null);
    setCurrentScreen("auth");
  };

  const handleStartGame = (players: Player[], sameTime: boolean) => {
    setCurrentPlayers(players);
    setSameTimeForAll(sameTime);
    setCurrentScreen("game");
  };

  const handleFinishGame = (players: Player[], theme: string, difficulty?: string) => {
    // Salvar desafio no histórico
    if (currentUser) {
      const challenge: Challenge = {
        id: Date.now().toString(),
        theme,
        category: "Desafio",
        difficulty,
        players,
        winners: players
          .filter((p) => p.position)
          .map((p) => ({ playerId: p.id, position: p.position! })),
        date: new Date(),
        userId: currentUser.id,
      };
      storage.saveChallenge(challenge);
    }
    setCurrentScreen("menu");
  };

  const handleUpgradeSuccess = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    setCurrentScreen("menu");
  };

  if (!mounted) {
    return null;
  }

  return (
    <>
      {currentScreen === "auth" && <AuthScreen onLogin={handleLogin} />}
      
      {currentScreen === "menu" && (
        <MainMenu
          user={currentUser}
          onStartGame={() => setCurrentScreen("setup")}
          onViewHistory={() => setCurrentScreen("history")}
          onUpgradePremium={() => setCurrentScreen("premium")}
          onLogout={handleLogout}
        />
      )}
      
      {currentScreen === "setup" && (
        <GameSetup
          onStartGame={handleStartGame}
          onBack={() => setCurrentScreen("menu")}
        />
      )}
      
      {currentScreen === "game" && (
        <GameScreen
          players={currentPlayers}
          user={currentUser}
          onFinish={handleFinishGame}
          onRestart={() => setCurrentScreen("setup")}
        />
      )}
      
      {currentScreen === "history" && currentUser && (
        <HistoryScreen
          user={currentUser}
          onBack={() => setCurrentScreen("menu")}
        />
      )}
      
      {currentScreen === "premium" && currentUser && (
        <PremiumUpgrade
          user={currentUser}
          onBack={() => setCurrentScreen("menu")}
          onUpgradeSuccess={handleUpgradeSuccess}
        />
      )}
    </>
  );
}
