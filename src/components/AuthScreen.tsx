"use client";

import { useState } from "react";
import { User } from "@/lib/types";
import { storage } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Palette, Sparkles } from "lucide-react";

interface AuthScreenProps {
  onLogin: (user: User | null) => void;
}

export function AuthScreen({ onLogin }: AuthScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");
    const user = storage.getUserByEmail(email);
    
    if (!user) {
      setError("Usuário não encontrado!");
      return;
    }
    
    if (user.password !== password) {
      setError("Senha incorreta!");
      return;
    }
    
    storage.setCurrentUser(user.id);
    onLogin(user);
  };

  const handleRegister = () => {
    setError("");
    
    if (!email || !password) {
      setError("Preencha todos os campos!");
      return;
    }
    
    if (password.length < 6) {
      setError("Senha deve ter no mínimo 6 caracteres!");
      return;
    }
    
    const existingUser = storage.getUserByEmail(email);
    if (existingUser) {
      setError("Email já cadastrado!");
      return;
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      email,
      password,
      isPremium: false,
      customThemes: [],
      createdAt: new Date(),
    };
    
    storage.saveUser(newUser);
    storage.setCurrentUser(newUser.id);
    onLogin(newUser);
  };

  const handleContinueWithoutAccount = () => {
    onLogin(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-yellow-300 via-pink-400 to-cyan-400">
      <Card className="w-full max-w-md shadow-2xl border-4 border-white">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <div className="bg-gradient-to-br from-yellow-400 to-pink-500 p-4 rounded-full">
              <Palette className="w-12 h-12 text-white" />
            </div>
          </div>
          <CardTitle className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">
            Speed Drawing
          </CardTitle>
          <CardDescription className="text-lg font-semibold text-gray-700">
            Desenhe rápido, divirta-se muito! 🎨
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login" className="font-bold">Entrar</TabsTrigger>
              <TabsTrigger value="register" className="font-bold">Criar Conta</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email" className="font-bold text-gray-700">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-2 border-gray-300 focus:border-pink-400 rounded-xl h-12 text-lg"
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="login-password" className="font-bold text-gray-700">Senha</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-2 border-gray-300 focus:border-pink-400 rounded-xl h-12 text-lg"
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                />
              </div>
              
              {error && (
                <p className="text-red-500 font-semibold text-sm text-center bg-red-50 p-2 rounded-lg">
                  {error}
                </p>
              )}
              
              <Button
                onClick={handleLogin}
                className="w-full h-14 text-xl font-black rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 shadow-lg"
              >
                Entrar
              </Button>
            </TabsContent>
            
            <TabsContent value="register" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="register-email" className="font-bold text-gray-700">Email</Label>
                <Input
                  id="register-email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-2 border-gray-300 focus:border-cyan-400 rounded-xl h-12 text-lg"
                  onKeyDown={(e) => e.key === "Enter" && handleRegister()}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="register-password" className="font-bold text-gray-700">Senha (mín. 6 caracteres)</Label>
                <Input
                  id="register-password"
                  type="password"
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-2 border-gray-300 focus:border-cyan-400 rounded-xl h-12 text-lg"
                  onKeyDown={(e) => e.key === "Enter" && handleRegister()}
                />
              </div>
              
              {error && (
                <p className="text-red-500 font-semibold text-sm text-center bg-red-50 p-2 rounded-lg">
                  {error}
                </p>
              )}
              
              <Button
                onClick={handleRegister}
                className="w-full h-14 text-xl font-black rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-lg"
              >
                Criar Conta
              </Button>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 pt-6 border-t-2 border-gray-200">
            <Button
              onClick={handleContinueWithoutAccount}
              variant="outline"
              className="w-full h-14 text-lg font-bold rounded-2xl border-2 border-gray-300 hover:bg-gray-50"
            >
              Continuar sem conta
              <span className="ml-2 text-xs bg-yellow-200 px-2 py-1 rounded-full">
                Sem histórico
              </span>
            </Button>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-yellow-500" />
              Crie uma conta para desbloquear recursos Premium!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
