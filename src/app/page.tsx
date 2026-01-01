"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Target, Dumbbell, Shield, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Plataforma de Mapa Muscular
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Identifique precisamente o músculo afetado, analise o contexto da dor e receba treinos corretivos personalizados.
            Priorizamos segurança, progressão gradual e correção da causa raiz.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card>
              <CardHeader className="pb-3">
                <MapPin className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <CardTitle className="text-lg">Mapa Interativo</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Clique diretamente no músculo onde sente dor para identificação precisa.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <CardTitle className="text-lg">Diagnóstico Inteligente</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Análise baseada em dados funcionais, não apenas sintomas.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <Dumbbell className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <CardTitle className="text-lg">Treino Personalizado</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Planos adaptados ao seu nível de dor e objetivos esportivos.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <Shield className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <CardTitle className="text-lg">Segurança Primeiro</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Progressão gradual com alertas de segurança e acompanhamento.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-lg mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Como Funciona
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div className="text-center">
                <div className="bg-red-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <span className="text-red-600 font-bold text-lg">1</span>
                </div>
                <h3 className="font-semibold mb-2">Selecione o Músculo</h3>
                <p className="text-gray-600 text-sm">
                  Use nosso mapa muscular interativo para identificar onde sente dor.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold text-lg">2</span>
                </div>
                <h3 className="font-semibold mb-2">Responda o Questionário</h3>
                <p className="text-gray-600 text-sm">
                  Forneça detalhes sobre intensidade, tipo de dor e histórico.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 font-bold text-lg">3</span>
                </div>
                <h3 className="font-semibold mb-2">Receba seu Plano</h3>
                <p className="text-gray-600 text-sm">
                  Obtenha diagnóstico e treino personalizado com exercícios específicos.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Aviso Importante</h3>
            <p className="text-yellow-700 text-sm">
              Esta plataforma é uma ferramenta de apoio e não substitui acompanhamento médico ou fisioterapêutico profissional.
              Consulte sempre um especialista antes de iniciar qualquer programa de exercícios.
            </p>
          </div>

          <Link href="/assessment">
            <Button size="lg" className="bg-red-600 hover:bg-red-700 px-8 py-4 text-lg">
              Começar Avaliação
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}