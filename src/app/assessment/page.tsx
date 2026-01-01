"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MapPin, Info } from "lucide-react";

const muscleGroups = [
  { id: "deltoids", name: "Deltóides", x: 35, y: 30, width: 30, height: 8, description: "Músculos dos ombros, responsáveis por elevar os braços" },
  { id: "biceps", name: "Bíceps", x: 30, y: 38, width: 8, height: 12, description: "Músculos da parte anterior do braço, flexores do cotovelo" },
  { id: "triceps", name: "Tríceps", x: 62, y: 38, width: 8, height: 12, description: "Músculos da parte posterior do braço, extensores do cotovelo" },
  { id: "pectorals", name: "Peitoral", x: 42, y: 35, width: 16, height: 10, description: "Músculos do peito, responsáveis por adução dos braços" },
  { id: "abdominals", name: "Abdominais", x: 45, y: 45, width: 10, height: 12, description: "Músculos do abdômen, estabilizam o tronco" },
  { id: "obliques", name: "Oblíquos", x: 38, y: 42, width: 8, height: 15, description: "Músculos laterais do abdômen, rotação do tronco" },
  { id: "quadriceps", name: "Quadríceps", x: 42, y: 60, width: 16, height: 15, description: "Músculos da parte anterior da coxa, extensores do joelho" },
  { id: "hamstrings", name: "Isquiotibiais", x: 42, y: 75, width: 16, height: 10, description: "Músculos da parte posterior da coxa, flexores do joelho" },
  { id: "calves", name: "Panturrilhas", x: 42, y: 85, width: 16, height: 12, description: "Músculos da parte posterior da perna, flexores do tornozelo" },
  { id: "forearms", name: "Antebraços", x: 25, y: 45, width: 10, height: 8, description: "Músculos do antebraço, flexores e extensores da mão" },
  { id: "trapezius", name: "Trapézio", x: 40, y: 25, width: 20, height: 8, description: "Músculo das costas superiores, eleva os ombros" },
  { id: "latissimus", name: "Grande Dorsal", x: 35, y: 40, width: 15, height: 15, description: "Músculo das costas, adução e extensão dos braços" },
  { id: "glutes", name: "Glúteos", x: 42, y: 55, width: 16, height: 8, description: "Músculos das nádegas, extensores do quadril" },
];

export default function Assessment() {
  const [selectedMuscles, setSelectedMuscles] = useState<string[]>([]);
  const [hoveredMuscle, setHoveredMuscle] = useState<string | null>(null);

  const toggleMuscle = (muscleId: string) => {
    setSelectedMuscles(prev =>
      prev.includes(muscleId)
        ? prev.filter(id => id !== muscleId)
        : [...prev, muscleId]
    );
  };

  const hoveredMuscleData = hoveredMuscle ? muscleGroups.find(m => m.id === hoveredMuscle) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-4">
        <div className="max-w-7xl mx-auto">
          {/* Header minimal */}
          <div className="text-center mb-4">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Onde você sente dor?
            </h1>
            <p className="text-sm text-gray-600">
              Clique nos grupos musculares onde sente dor ou desconforto.
            </p>
          </div>

          {/* Muscle Map - Full Page Focus */}
          <div className="relative w-full" style={{ height: 'calc(100vh - 200px)' }}>
            <img
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/ab9ed4f8-f158-452c-82f8-250094db3e76.webp"
              alt="Mapa do Sistema Muscular"
              className="w-full h-full object-contain border rounded-lg bg-gray-50"
            />
            {/* Muscle overlays */}
            {muscleGroups.map((muscle) => (
              <div
                key={muscle.id}
                className={`absolute cursor-pointer transition-all duration-200 ${
                  selectedMuscles.includes(muscle.id)
                    ? 'bg-red-500 bg-opacity-60 border-2 border-red-600 shadow-lg'
                    : hoveredMuscle === muscle.id
                    ? 'bg-red-300 bg-opacity-40 border-2 border-red-400'
                    : 'hover:bg-red-200 hover:bg-opacity-30'
                }`}
                style={{
                  left: `${muscle.x}%`,
                  top: `${muscle.y}%`,
                  width: `${muscle.width}%`,
                  height: `${muscle.height}%`,
                }}
                onClick={() => toggleMuscle(muscle.id)}
                onMouseEnter={() => setHoveredMuscle(muscle.id)}
                onMouseLeave={() => setHoveredMuscle(null)}
              />
            ))}

            {/* Hover Info - Positioned absolutely */}
            {hoveredMuscleData && (
              <div className="absolute top-4 right-4 p-4 bg-white rounded-lg border border-gray-200 shadow-lg max-w-xs">
                <div className="flex items-center gap-2 mb-2">
                  <Info className="h-4 w-4 text-red-600" />
                  <span className="font-medium text-red-900">{hoveredMuscleData.name}</span>
                </div>
                <p className="text-sm text-gray-700">{hoveredMuscleData.description}</p>
              </div>
            )}
          </div>

          {/* Selected Muscles - Compact */}
          <div className="mt-4 p-4 bg-white rounded-lg border shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">Músculos Selecionados</h3>
              <span className="text-sm text-gray-600">
                {selectedMuscles.length} selecionado(s)
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedMuscles.map((muscleId) => {
                const muscle = muscleGroups.find(m => m.id === muscleId);
                return (
                  <Badge
                    key={muscleId}
                    variant="secondary"
                    className="cursor-pointer hover:bg-red-100 transition-colors"
                    onClick={() => toggleMuscle(muscleId)}
                  >
                    {muscle?.name} ×
                  </Badge>
                );
              })}
            </div>

            {selectedMuscles.length > 0 && (
              <div className="flex justify-center">
                <Link href="/questionnaire">
                  <Button className="bg-red-600 hover:bg-red-700 px-8 py-2">
                    Continuar para Questionário
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-center mt-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                Voltar ao Início
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}