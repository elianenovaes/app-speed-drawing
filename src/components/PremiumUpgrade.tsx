"use client";

import { User } from "@/lib/types";
import { storage } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Crown, Sparkles, Check, Zap } from "lucide-react";

interface PremiumUpgradeProps {
  user: User;
  onBack: () => void;
  onUpgradeSuccess: (updatedUser: User) => void;
}

export function PremiumUpgrade({ user, onBack, onUpgradeSuccess }: PremiumUpgradeProps) {
  const handleUpgrade = () => {
    const updatedUser = { ...user, isPremium: true };
    storage.updateUser(user.id, { isPremium: true });
    onUpgradeSuccess(updatedUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 via-pink-400 to-cyan-400 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">
            Seja Premium!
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

        <div className="grid md:grid-cols-2 gap-6">
          {/* Plano Grátis */}
          <Card className="border-4 border-white shadow-2xl">
            <CardHeader className="bg-gradient-to-r from-gray-400 to-gray-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl font-black text-center">
                Plano Grátis
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="text-center mb-4">
                <p className="text-5xl font-black text-gray-800">R$ 0</p>
                <p className="text-gray-600">para sempre</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-1" />
                  <p className="text-gray-700">Temas básicos (Animais, Objetos, Comida)</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-1" />
                  <p className="text-gray-700">Máximo 3 temas personalizados</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-1" />
                  <p className="text-gray-700">Cronômetro e ranking</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 mt-1" />
                  <p className="text-gray-700">Histórico de desafios</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Plano Premium */}
          <Card className="border-4 border-yellow-400 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-br from-yellow-400 to-orange-500 text-white px-4 py-1 rounded-bl-2xl font-black text-sm">
              RECOMENDADO
            </div>
            <CardHeader className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl font-black text-center flex items-center justify-center gap-2">
                <Crown className="w-6 h-6" />
                Plano Premium
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="text-center mb-4">
                <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-pink-500">
                  GRÁTIS
                </p>
                <p className="text-gray-600 font-bold">por tempo limitado! 🎉</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-yellow-500 mt-1" />
                  <p className="font-bold text-gray-800">
                    Todos os recursos do plano grátis
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-orange-500 mt-1" />
                  <p className="font-bold text-gray-800">
                    Roleta de Desafios Extras
                    <span className="block text-sm font-normal text-gray-600">
                      Desenhe com a mão esquerda, de olhos vendados, etc.
                    </span>
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-orange-500 mt-1" />
                  <p className="font-bold text-gray-800">
                    Pacotes de Temas Exclusivos
                    <span className="block text-sm font-normal text-gray-600">
                      Fantasia, Ficção Científica, Super-heróis
                    </span>
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Zap className="w-5 h-5 text-orange-500 mt-1" />
                  <p className="font-bold text-gray-800">
                    Temas Personalizados Ilimitados
                    <span className="block text-sm font-normal text-gray-600">
                      Adicione quantos temas quiser!
                    </span>
                  </p>
                </div>
              </div>

              <Button
                onClick={handleUpgrade}
                className="w-full h-14 text-xl font-black rounded-2xl bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 hover:from-yellow-500 hover:via-orange-500 hover:to-pink-600 shadow-2xl mt-6"
              >
                <Crown className="w-6 h-6 mr-2" />
                Ativar Premium Agora!
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Benefícios Detalhados */}
        <Card className="border-4 border-white shadow-2xl">
          <CardHeader className="bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-t-lg">
            <CardTitle className="text-2xl font-black text-center">
              Por que ser Premium?
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center space-y-2">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-black text-xl text-gray-800">Mais Diversão</h3>
                <p className="text-gray-600">
                  Desafios extras deixam o jogo muito mais emocionante e imprevisível!
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="bg-gradient-to-br from-pink-400 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-black text-xl text-gray-800">Mais Variedade</h3>
                <p className="text-gray-600">
                  Centenas de temas exclusivos para nunca ficar repetitivo!
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="bg-gradient-to-br from-cyan-400 to-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-black text-xl text-gray-800">Personalização</h3>
                <p className="text-gray-600">
                  Crie temas ilimitados para jogar do seu jeito!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
