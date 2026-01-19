"use client";

import { useState, useEffect, useRef } from "react";
import { Player, Theme, User } from "@/lib/types";
import { DIFFICULTIES } from "@/lib/types";
import { getRandomTheme } from "@/lib/themes";
import { playTickSound, playAlarmSound, playWarningSound } from "@/lib/audio";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, RotateCcw, Sparkles, Dices } from "lucide-react";

interface GameScreenProps {
  players: Player[];
  user: User | null;
  onFinish: (players: Player[], theme: string, difficulty?: string) => void;
  onRestart: () => void;
}

export function GameScreen({ players: initialPlayers, user, onFinish, onRestart }: GameScreenProps) {
  const [players, setPlayers] = useState<Player[]>(initialPlayers);
  const [currentTheme, setCurrentTheme] = useState<Theme | null>(null);
  const [difficulty, setDifficulty] = useState<string | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [showRanking, setShowRanking] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const warningPlayedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Gerar tema inicial
    generateNewTheme();
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  useEffect(() => {
    if (!isRunning) return;

    // Verificar jogadores que terminaram
    const updatedPlayers = players.map((player) => {
      if (player.finished) return player;
      
      if (elapsedTime >= player.time) {
        // Jogador terminou
        if (!player.finished) {
          playAlarmSound();
        }
        return { ...player, finished: true };
      }
      
      // Avisos nos últimos 5 segundos
      const timeLeft = player.time - elapsedTime;
      if (timeLeft <= 5 && timeLeft > 0 && !warningPlayedRef.current.has(`${player.id}-${timeLeft}`)) {
        playTickSound();
        warningPlayedRef.current.add(`${player.id}-${timeLeft}`);
      }
      
      return player;
    });

    setPlayers(updatedPlayers);

    // Verificar se todos terminaram
    if (updatedPlayers.every((p) => p.finished)) {
      setIsRunning(false);
      setShowRanking(true);
    }
  }, [elapsedTime, isRunning]);

  const generateNewTheme = () => {
    const theme = getRandomTheme(user?.isPremium || false, user?.customThemes || []);
    setCurrentTheme(theme);
    
    // Gerar dificuldade se premium
    if (user?.isPremium) {
      const randomDifficulty = DIFFICULTIES[Math.floor(Math.random() * DIFFICULTIES.length)];
      setDifficulty(randomDifficulty);
    } else {
      setDifficulty(null);
    }
  };

  const handleSelectWinner = (playerId: string, position: number) => {
    const updatedPlayers = players.map((p) =>
      p.id === playerId ? { ...p, position } : p
    );
    setPlayers(updatedPlayers);
  };

  const handleFinishRanking = () => {
    onFinish(players, currentTheme?.name || "", difficulty || undefined);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getPlayerTimeLeft = (player: Player) => {
    return Math.max(0, player.time - elapsedTime);
  };

  const getPlayerProgress = (player: Player) => {
    return (elapsedTime / player.time) * 100;
  };

  const isPlayerInDanger = (player: Player) => {
    const timeLeft = getPlayerTimeLeft(player);
    return timeLeft <= 5 && timeLeft > 0 && !player.finished;
  };

  if (showRanking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-pink-400 to-cyan-400 p-4 md:p-8">
        <div className="max-w-2xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-black text-white text-center drop-shadow-lg">
            Escolha os Vencedores! 🏆
          </h1>

          <Card className="border-4 border-white shadow-2xl">
            <CardContent className="p-6 space-y-4">
              {players.map((player) => (
                <div key={player.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-800">{player.name}</span>
                    {player.position && (
                      <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-lg px-3 py-1">
                        {player.position}º Lugar
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {[1, 2, 3].map((pos) => (
                      <Button
                        key={pos}
                        onClick={() => handleSelectWinner(player.id, pos)}
                        variant={player.position === pos ? "default" : "outline"}
                        className={`flex-1 rounded-xl font-bold ${
                          player.position === pos
                            ? pos === 1
                              ? "bg-gradient-to-r from-yellow-400 to-yellow-500"
                              : pos === 2
                              ? "bg-gradient-to-r from-gray-300 to-gray-400"
                              : "bg-gradient-to-r from-orange-400 to-orange-500"
                            : ""
                        }`}
                      >
                        <Trophy className="w-4 h-4 mr-2" />
                        {pos}º
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button
              onClick={handleFinishRanking}
              className="flex-1 h-14 text-xl font-black rounded-2xl bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600"
            >
              Finalizar
            </Button>
            <Button
              onClick={onRestart}
              variant="outline"
              className="flex-1 h-14 text-xl font-black rounded-2xl border-2 border-white bg-white/90"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Novo Jogo
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-pink-400 to-cyan-400 p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Tema */}
        <Card className="border-4 border-white shadow-2xl">
          <CardContent className="p-8 text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Badge className="bg-purple-500 text-white text-sm px-3 py-1">
                {currentTheme?.category}
              </Badge>
              {user?.isPremium && difficulty && (
                <Badge className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm px-3 py-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Premium
                </Badge>
              )}
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
              {currentTheme?.name || "Carregando..."}
            </h2>
            
            {user?.isPremium && difficulty && (
              <p className="text-2xl md:text-3xl font-bold text-gray-700">
                {difficulty}
              </p>
            )}
            
            <Button
              onClick={generateNewTheme}
              className="mt-4 h-12 px-8 rounded-2xl bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600 font-bold text-lg"
            >
              <Dices className="w-5 h-5 mr-2" />
              Novo Tema
            </Button>
          </CardContent>
        </Card>

        {/* Cronômetro Global */}
        <Card className="border-4 border-white shadow-2xl">
          <CardContent className="p-8 text-center">
            <p className="text-2xl font-bold text-gray-600 mb-2">Tempo Total</p>
            <p className="text-6xl md:text-8xl font-black text-gray-800">
              {formatTime(elapsedTime)}
            </p>
          </CardContent>
        </Card>

        {/* Jogadores */}
        <div className="grid md:grid-cols-2 gap-4">
          {players.map((player) => {
            const timeLeft = getPlayerTimeLeft(player);
            const progress = getPlayerProgress(player);
            const inDanger = isPlayerInDanger(player);

            return (
              <Card
                key={player.id}
                className={`border-4 shadow-2xl transition-all ${
                  player.finished
                    ? "border-gray-400 bg-gray-100"
                    : inDanger
                    ? "border-red-500 bg-red-50 animate-pulse"
                    : "border-white"
                }`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-black text-gray-800">{player.name}</h3>
                    {player.finished ? (
                      <Badge className="bg-gray-500 text-white text-lg px-3 py-1">
                        Terminou!
                      </Badge>
                    ) : (
                      <Badge className="bg-green-500 text-white text-lg px-3 py-1">
                        Desenhando...
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm font-bold text-gray-600">
                      <span>Tempo Restante</span>
                      <span>Tempo Total: {formatTime(player.time)}</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>

                  <p
                    className={`text-5xl font-black text-center ${
                      player.finished
                        ? "text-gray-400"
                        : inDanger
                        ? "text-red-500"
                        : "text-gray-800"
                    }`}
                  >
                    {formatTime(timeLeft)}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Botão Reiniciar */}
        <Button
          onClick={onRestart}
          variant="outline"
          className="w-full h-14 text-xl font-black rounded-2xl border-4 border-white bg-white/90 hover:bg-white"
        >
          <RotateCcw className="w-6 h-6 mr-2" />
          Reiniciar Jogo
        </Button>
      </div>
    </div>
  );
}
