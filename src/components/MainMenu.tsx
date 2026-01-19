"use client";

import { User } from "@/lib/types";
import { storage } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, History, Crown, LogOut, Sparkles, UserCircle } from "lucide-react";

interface MainMenuProps {
  user: User | null;
  onStartGame: () => void;
  onViewHistory: () => void;
  onUpgradePremium: () => void;
  onLogout: () => void;
}

export function MainMenu({ user, onStartGame, onViewHistory, onUpgradePremium, onLogout }: MainMenuProps) {
  const challenges = user ? storage.getChallenges(user.id) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-pink-400 to-cyan-400 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-black text-white drop-shadow-2xl">
            Speed Drawing
          </h1>
          <p className="text-xl md:text-2xl font-bold text-white/90">
            Desenhe rápido, divirta-se muito! 🎨
          </p>
        </div>

        {/* User Info */}
        {user ? (
          <Card className="border-4 border-white shadow-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-purple-400 to-pink-500 p-3 rounded-full">
                    <UserCircle className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-gray-800">{user.email}</p>
                    <p className="text-sm text-gray-600">{challenges.length} desafios jogados</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {user.isPremium ? (
                    <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-lg px-4 py-2 flex items-center gap-2">
                      <Crown className="w-5 h-5" />
                      Premium
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-lg px-4 py-2 border-2">
                      Grátis
                    </Badge>
                  )}
                  <Button
                    onClick={onLogout}
                    variant="outline"
                    size="icon"
                    className="rounded-xl border-2"
                  >
                    <LogOut className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-4 border-white shadow-2xl bg-yellow-50">
            <CardContent className="p-6 text-center">
              <p className="text-lg font-bold text-gray-700">
                Você está jogando sem conta. Seus desafios não serão salvos! 📝
              </p>
            </CardContent>
          </Card>
        )}

        {/* Menu Buttons */}
        <div className="grid gap-4">
          <Button
            onClick={onStartGame}
            className="h-20 text-2xl font-black rounded-2xl bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 hover:from-green-500 hover:via-emerald-600 hover:to-teal-600 shadow-2xl"
          >
            <Play className="w-8 h-8 mr-3" />
            Novo Jogo
          </Button>

          {user && (
            <Button
              onClick={onViewHistory}
              variant="outline"
              className="h-16 text-xl font-black rounded-2xl border-4 border-white bg-white/90 hover:bg-white shadow-xl"
            >
              <History className="w-6 h-6 mr-3" />
              Ver Histórico ({challenges.length})
            </Button>
          )}

          {user && !user.isPremium && (
            <Button
              onClick={onUpgradePremium}
              className="h-16 text-xl font-black rounded-2xl bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 hover:from-yellow-500 hover:via-orange-500 hover:to-pink-600 shadow-2xl"
            >
              <Sparkles className="w-6 h-6 mr-3" />
              Desbloquear Premium
            </Button>
          )}
        </div>

        {/* Premium Features Info */}
        {user && !user.isPremium && (
          <Card className="border-4 border-yellow-400 shadow-2xl bg-gradient-to-br from-yellow-50 to-orange-50">
            <CardHeader className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-2xl font-black">
                <Crown className="w-6 h-6" />
                Recursos Premium
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-orange-500 mt-1" />
                <div>
                  <p className="font-bold text-gray-800">Roleta de Desafios Extras</p>
                  <p className="text-sm text-gray-600">
                    Desenhe com a mão esquerda, de olhos vendados, e muito mais!
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-orange-500 mt-1" />
                <div>
                  <p className="font-bold text-gray-800">Pacotes de Temas Exclusivos</p>
                  <p className="text-sm text-gray-600">
                    Fantasia, Ficção Científica, Super-heróis e muito mais!
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-orange-500 mt-1" />
                <div>
                  <p className="font-bold text-gray-800">Temas Personalizados Ilimitados</p>
                  <p className="text-sm text-gray-600">
                    Adicione quantos temas quiser! (Grátis: máximo 3)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
