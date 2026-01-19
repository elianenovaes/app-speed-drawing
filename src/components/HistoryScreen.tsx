"use client";

import { User } from "@/lib/types";
import { storage } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Trophy, Calendar, Users, Sparkles } from "lucide-react";

interface HistoryScreenProps {
  user: User;
  onBack: () => void;
}

export function HistoryScreen({ user, onBack }: HistoryScreenProps) {
  const challenges = storage.getChallenges(user.id).sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${minutes}m ${secs}s` : `${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-pink-400 to-cyan-400 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">
            Histórico de Desafios
          </h1>
          <Button
            onClick={onBack}
            variant="outline"
            className="bg-white/90 hover:bg-white border-2 border-white rounded-2xl font-bold"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </Button>
        </div>

        {challenges.length === 0 ? (
          <Card className="border-4 border-white shadow-2xl">
            <CardContent className="p-12 text-center">
              <p className="text-2xl font-bold text-gray-600">
                Nenhum desafio jogado ainda! 🎨
              </p>
              <p className="text-lg text-gray-500 mt-2">
                Comece um novo jogo para ver seu histórico aqui.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {challenges.map((challenge) => {
              const sortedPlayers = [...challenge.players].sort((a, b) => {
                const posA = challenge.winners.find(w => w.playerId === a.id)?.position || 999;
                const posB = challenge.winners.find(w => w.playerId === b.id)?.position || 999;
                return posA - posB;
              });

              return (
                <Card key={challenge.id} className="border-4 border-white shadow-2xl">
                  <CardHeader className="bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-t-lg">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl font-black flex items-center gap-2">
                        {challenge.theme}
                        {challenge.difficulty && (
                          <Badge className="bg-white/20 text-white text-sm">
                            <Sparkles className="w-3 h-3 mr-1" />
                            {challenge.difficulty}
                          </Badge>
                        )}
                      </CardTitle>
                      <Badge className="bg-white/20 text-white">
                        {challenge.category}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {formatDate(challenge.date)}
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {challenge.players.length} jogadores
                      </div>
                    </div>

                    <div className="space-y-2">
                      {sortedPlayers.map((player) => {
                        const winner = challenge.winners.find(w => w.playerId === player.id);
                        return (
                          <div
                            key={player.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                          >
                            <div className="flex items-center gap-3">
                              {winner && (
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400">
                                  <Trophy className="w-5 h-5 text-white" />
                                </div>
                              )}
                              <div>
                                <p className="font-bold text-gray-800">{player.name}</p>
                                <p className="text-sm text-gray-600">
                                  Tempo: {formatTime(player.time)}
                                </p>
                              </div>
                            </div>
                            {winner && (
                              <Badge
                                className={`text-lg px-3 py-1 ${
                                  winner.position === 1
                                    ? "bg-gradient-to-r from-yellow-400 to-yellow-500"
                                    : winner.position === 2
                                    ? "bg-gradient-to-r from-gray-300 to-gray-400"
                                    : "bg-gradient-to-r from-orange-400 to-orange-500"
                                }`}
                              >
                                {winner.position}º Lugar
                              </Badge>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
