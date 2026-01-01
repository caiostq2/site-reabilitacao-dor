"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface QuestionnaireData {
  selectedMuscles: string[];
  painIntensity: number;
  painType: string;
  painTiming: string[];
  hasInjury: boolean;
  postSurgery: boolean;
  activityLevel: string;
  mainObjective: string;
  sport: string;
}

const painTypes = [
  { id: "acute", label: "Dor Aguda" },
  { id: "chronic", label: "Dor Crônica" },
  { id: "sharp", label: "Pontada" },
  { id: "burning", label: "Queimação" },
  { id: "stiffness", label: "Rigidez" },
];

const painTimings = [
  { id: "at_rest", label: "Em repouso" },
  { id: "during_movement", label: "Durante movimento" },
  { id: "after_exercise", label: "Após treino" },
  { id: "during_sport", label: "Durante atividade esportiva" },
];

const activityLevels = [
  { id: "sedentary", label: "Sedentário" },
  { id: "light", label: "Atividade leve" },
  { id: "moderate", label: "Atividade moderada" },
  { id: "intense", label: "Atividade intensa" },
];

const objectives = [
  { id: "rehabilitation", label: "Reabilitação" },
  { id: "prevention", label: "Prevenção" },
  { id: "return_to_sport", label: "Retorno ao esporte" },
  { id: "performance", label: "Performance esportiva" },
];

const sports = [
  { id: "football", label: "Futebol" },
  { id: "bodybuilding", label: "Musculação" },
  { id: "running", label: "Corrida" },
  { id: "other", label: "Outros esportes" },
];

export default function Questionnaire() {
  const [data, setData] = useState<QuestionnaireData>({
    selectedMuscles: [],
    painIntensity: 5,
    painType: "",
    painTiming: [],
    hasInjury: false,
    postSurgery: false,
    activityLevel: "",
    mainObjective: "",
    sport: "",
  });

  useEffect(() => {
    // Load selected muscles from localStorage
    const selectedMuscles = JSON.parse(localStorage.getItem("selectedMuscles") || "[]");
    setData(prev => ({ ...prev, selectedMuscles }));
  }, []);

  const updateData = (field: keyof QuestionnaireData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handlePainTimingChange = (timing: string, checked: boolean) => {
    setData(prev => ({
      ...prev,
      painTiming: checked
        ? [...prev.painTiming, timing]
        : prev.painTiming.filter(t => t !== timing)
    }));
  };

  const handleSubmit = () => {
    // Save to localStorage for results page
    localStorage.setItem("questionnaireData", JSON.stringify(data));
  };

  if (data.selectedMuscles.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <Card className="p-6 max-w-md">
          <CardHeader>
            <CardTitle>Erro</CardTitle>
            <CardDescription>
              Nenhum músculo foi selecionado. Volte para a página de avaliação.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/assessment">
              <Button className="w-full">
                Voltar para Avaliação
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Questionário de Avaliação
            </h1>
            <p className="text-lg text-gray-600">
              Responda às perguntas abaixo para receber um diagnóstico personalizado e plano de treino.
            </p>
          </div>

          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle>Intensidade da Dor</CardTitle>
              <CardDescription>
                Em uma escala de 0 a 10, qual a intensidade média da sua dor?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Slider
                  value={[data.painIntensity]}
                  onValueChange={(value) => updateData("painIntensity", value[0])}
                  max={10}
                  min={0}
                  step={1}
                  className="w-full"
                />
                <div className="text-center">
                  <span className="text-2xl font-bold text-red-600">{data.painIntensity}</span>
                  <span className="text-gray-600 ml-2">/ 10</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle>Tipo de Dor</CardTitle>
              <CardDescription>
                Qual o tipo principal da dor que você sente?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup value={data.painType} onValueChange={(value) => updateData("painType", value)}>
                {painTypes.map((type) => (
                  <div key={type.id} className="flex items-center space-x-2">
                    <RadioGroupItem value={type.id} id={type.id} />
                    <Label htmlFor={type.id}>{type.label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle>Quando a Dor Aparece</CardTitle>
              <CardDescription>
                Selecione quando a dor geralmente aparece (pode marcar múltiplas opções).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {painTimings.map((timing) => (
                  <div key={timing.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={timing.id}
                      checked={data.painTiming.includes(timing.id)}
                      onCheckedChange={(checked) => handlePainTimingChange(timing.id, checked as boolean)}
                    />
                    <Label htmlFor={timing.id}>{timing.label}</Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle>Histórico</CardTitle>
              <CardDescription>
                Responda sobre seu histórico relacionado à dor.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasInjury"
                  checked={data.hasInjury}
                  onCheckedChange={(checked) => updateData("hasInjury", checked as boolean)}
                />
                <Label htmlFor="hasInjury">Já teve lesão nessa região?</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="postSurgery"
                  checked={data.postSurgery}
                  onCheckedChange={(checked) => updateData("postSurgery", checked as boolean)}
                />
                <Label htmlFor="postSurgery">É pós-cirúrgico nessa região?</Label>
              </div>
            </CardContent>
          </Card>

          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle>Nível Atual de Atividade Física</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={data.activityLevel} onValueChange={(value) => updateData("activityLevel", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione seu nível de atividade" />
                </SelectTrigger>
                <SelectContent>
                  {activityLevels.map((level) => (
                    <SelectItem key={level.id} value={level.id}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle>Objetivo Principal</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={data.mainObjective} onValueChange={(value) => updateData("mainObjective", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione seu objetivo" />
                </SelectTrigger>
                <SelectContent>
                  {objectives.map((obj) => (
                    <SelectItem key={obj.id} value={obj.id}>
                      {obj.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle>Modalidade Praticada</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={data.sport} onValueChange={(value) => updateData("sport", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a modalidade" />
                </SelectTrigger>
                <SelectContent>
                  {sports.map((sport) => (
                    <SelectItem key={sport.id} value={sport.id}>
                      {sport.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Link href="/assessment">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar
              </Button>
            </Link>
            <Link href="/results">
              <Button onClick={handleSubmit} className="bg-red-600 hover:bg-red-700">
                Ver Resultados
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}