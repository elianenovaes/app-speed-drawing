"use client";

import { useState, useEffect } from "react";
import { Player } from "@/lib/types";
import { PREDEFINED_TIMES } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { X, Plus, Trash2, Users, Clock, Play, AlertCircle } from "lucide-react";

interface GameSetupProps {
  onStartGame: (players: Player[], sameTimeForAll: boolean) => void;
  onBack: () => void;
}

export function GameSetup({ onStartGame, onBack }: GameSetupProps) {
  const [playerNames, setPlayerNames] = useState<string[]>([""]);
  const [availableTimes, setAvailableTimes] = useState<number[]>([...PREDEFINED_TIMES]);
  const [newTime, setNewTime] = useState("");
  const [sameTimeForAll, setSameTimeForAll] = useState(false);
  const [selectedTime, setSelectedTime] = useState<number>(60);
  const [error, setError] = useState("");
  const [showError, setShowError] = useState(false);

  const addPlayer = () => {
    setPlayerNames([...playerNames, ""]);
  };

  const removePlayer = (index: number) => {
    setPlayerNames(playerNames.filter((_, i) => i !== index));
  };

  const updatePlayerName = (index: number, name: string) => {
    const updated = [...playerNames];
    updated[index] = name;
    setPlayerNames(updated);
  };

  const addCustomTime = () => {
    const timeInSeconds = parseInt(newTime);
    
    if (isNaN(timeInSeconds) || timeInSeconds <= 0) {
      showErrorMessage("Digite um tempo válido em segundos!");
      return;
    }
    
    if (availableTimes.includes(timeInSeconds)) {
      showErrorMessage("Este tempo já existe!");
      return;
    }
    
    setAvailableTimes([...availableTimes, timeInSeconds].sort((a, b) => a - b));
    setNewTime("");
  };

  const removeTime = (time: number) => {
    setAvailableTimes(availableTimes.filter(t => t !== time));
  };

  const showErrorMessage = (message: string) => {
    setError(message);
    setShowError(true);
    setTimeout(() => setShowError(false), 3000);
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${minutes}m ${secs}s` : `${minutes}m`;
  };

  const handleStartGame = () => {
    const validNames = playerNames.filter(name => name.trim() !== "");
    
    if (validNames.length === 0) {
      showErrorMessage("Adicione pelo menos um jogador!");
      return;
    }
    
    if (!sameTimeForAll && validNames.length > availableTimes.length) {
      showErrorMessage(`Você tem ${validNames.length} jogadores mas apenas ${availableTimes.length} tempos diferentes. Adicione mais tempos ou ative "Tempo igual para todos"!`);
      return;
    }
    
    let players: Player[];
    
    if (sameTimeForAll) {
      players = validNames.map((name, index) => ({
        id: `player-${index}`,
        name: name.trim(),
        time: selectedTime,
        finished: false,
      }));
    } else {
      const shuffledTimes = [...availableTimes].sort(() => Math.random() - 0.5);
      players = validNames.map((name, index) => ({
        id: `player-${index}`,
        name: name.trim(),
        time: shuffledTimes[index],
        finished: false,
      }));
    }
    
    onStartGame(players, sameTimeForAll);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-pink-400 to-cyan-400 p-4 md:p-8">
      {showError && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top duration-300">
          <div className="bg-red-500 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-bold">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        </div>
      )}
      
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">
            Configurar Jogo
          </h1>
          <Button
            onClick={onBack}
            variant="outline"
            className="bg-white/90 hover:bg-white border-2 border-white rounded-2xl font-bold"
          >
            <X className="w-5 h-5 mr-2" />
            Voltar
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Jogadores */}
          <Card className="border-4 border-white shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-2xl font-black">
                <Users className="w-6 h-6" />
                Jogadores
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {playerNames.map((name, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    placeholder={`Jogador ${index + 1}`}
                    value={name}
                    onChange={(e) => updatePlayerName(index, e.target.value)}
                    className="border-2 border-gray-300 rounded-xl h-12 text-lg font-semibold"
                  />
                  {playerNames.length > 1 && (
                    <Button
                      onClick={() => removePlayer(index)}
                      variant="outline"
                      size="icon"
                      className="h-12 w-12 border-2 border-red-300 hover:bg-red-50 rounded-xl"
                    >
                      <X className="w-5 h-5 text-red-500" />
                    </Button>
                  )}
                </div>
              ))}
              
              <Button
                onClick={addPlayer}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 font-bold text-lg"
              >
                <Plus className="w-5 h-5 mr-2" />
                Adicionar Jogador
              </Button>
            </CardContent>
          </Card>

          {/* Tempos */}
          <Card className="border-4 border-white shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-cyan-400 to-blue-400 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-2xl font-black">
                <Clock className="w-6 h-6" />
                Tempos Disponíveis
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex flex-wrap gap-2">
                {availableTimes.map((time) => (
                  <Badge
                    key={time}
                    className="px-4 py-2 text-lg font-bold bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 cursor-pointer rounded-xl flex items-center gap-2"
                  >
                    {formatTime(time)}
                    <button
                      onClick={() => removeTime(time)}
                      className="hover:scale-110 transition-transform"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-2">
                <Input
                  type="number"
                  placeholder="Tempo em segundos"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="border-2 border-gray-300 rounded-xl h-12 text-lg font-semibold"
                  onKeyDown={(e) => e.key === "Enter" && addCustomTime()}
                />
                <Button
                  onClick={addCustomTime}
                  className="h-12 px-6 rounded-xl bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600 font-bold"
                >
                  <Plus className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Opção de tempo igual */}
        <Card className="border-4 border-white shadow-2xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-xl font-bold text-gray-800">
                  Tempo igual para todos os jogadores
                </Label>
                <p className="text-sm text-gray-600">
                  Todos jogam com o mesmo tempo em vez de sortear
                </p>
              </div>
              <Switch
                checked={sameTimeForAll}
                onCheckedChange={setSameTimeForAll}
                className="data-[state=checked]:bg-green-500"
              />
            </div>
            
            {sameTimeForAll && (
              <div className="mt-4 space-y-2">
                <Label className="font-bold text-gray-700">Selecione o tempo:</Label>
                <div className="flex flex-wrap gap-2">
                  {availableTimes.map((time) => (
                    <Button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      variant={selectedTime === time ? "default" : "outline"}
                      className={`rounded-xl font-bold ${
                        selectedTime === time
                          ? "bg-gradient-to-r from-green-400 to-emerald-500"
                          : "border-2"
                      }`}
                    >
                      {formatTime(time)}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Botão Iniciar */}
        <Button
          onClick={handleStartGame}
          className="w-full h-16 text-2xl font-black rounded-2xl bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 hover:from-green-500 hover:via-emerald-600 hover:to-teal-600 shadow-2xl"
        >
          <Play className="w-8 h-8 mr-3" />
          Iniciar Jogo!
        </Button>
      </div>
    </div>
  );
}
