"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ArrowLeft, AlertTriangle, CheckCircle, Clock, Target, Dumbbell } from "lucide-react";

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

interface Diagnosis {
  affectedMuscles: string[];
  possibleCauses: string[];
  careLevel: "low" | "moderate" | "high";
  recommendedTraining: string;
  trainingPhases: string[];
}

interface TrainingPlan {
  exercises: Array<{
    name: string;
    sets: number;
    reps: string;
    duration?: string;
    frequency: string;
  }>;
  progression: string[];
  safetyAlerts: string[];
  avoid: string[];
}

const muscleGroups = [
  { id: "deltoids", name: "Deltóides" },
  { id: "biceps", name: "Bíceps" },
  { id: "triceps", name: "Tríceps" },
  { id: "pectorals", name: "Peitoral" },
  { id: "abdominals", name: "Abdominais" },
  { id: "obliques", name: "Oblíquos" },
  { id: "quadriceps", name: "Quadríceps" },
  { id: "hamstrings", name: "Isquiotibiais" },
  { id: "calves", name: "Panturrilhas" },
  { id: "forearms", name: "Antebraços" },
  { id: "trapezius", name: "Trapézio" },
  { id: "latissimus", name: "Grande Dorsal" },
  { id: "glutes", name: "Glúteos" },
];

function generateDiagnosis(data: QuestionnaireData): Diagnosis {
  const affectedMuscles = data.selectedMuscles.map(id => muscleGroups.find(m => m.id === id)?.name || id);

  let possibleCauses: string[] = [];
  let careLevel: "low" | "moderate" | "high" = "low";
  let recommendedTraining = "";
  let trainingPhases: string[] = [];

  // Basic logic based on pain intensity and type
  if (data.painIntensity >= 7) {
    careLevel = "high";
    possibleCauses.push("Possível lesão aguda ou inflamação severa");
  } else if (data.painIntensity >= 4) {
    careLevel = "moderate";
    possibleCauses.push("Possível sobrecarga muscular ou instabilidade");
  } else {
    careLevel = "low";
    possibleCauses.push("Possível fadiga muscular ou tensão leve");
  }

  if (data.hasInjury) {
    possibleCauses.push("Histórico de lesão prévia na região");
    careLevel = careLevel === "low" ? "moderate" : "high";
  }

  if (data.postSurgery) {
    possibleCauses.push("Condição pós-cirúrgica");
    careLevel = "high";
  }

  // Specific logic for knee and football
  if (data.selectedMuscles.includes("quadriceps") || data.selectedMuscles.includes("hamstrings")) {
    if (data.sport === "football") {
      recommendedTraining = "Treino de estabilidade e força controlada";
      trainingPhases = [
        "Fase 1: Estabilidade de joelho e core",
        "Fase 2: Fortalecimento unilateral",
        "Fase 3: Exercícios pliométricos controlados",
        "Fase 4: Explosão específica para futebol (mudança de direção, arranque, desaceleração)"
      ];
    } else {
      recommendedTraining = "Treino terapêutico e corretivo";
      trainingPhases = [
        "Mobilidade articular",
        "Ativação muscular leve",
        "Controle motor",
        "Fortalecimento progressivo"
      ];
    }
  } else {
    // General logic
    if (data.mainObjective === "rehabilitation") {
      recommendedTraining = "Treino terapêutico e corretivo";
      trainingPhases = ["Mobilidade", "Ativação leve", "Controle motor"];
    } else if (data.mainObjective === "prevention") {
      recommendedTraining = "Treino de estabilidade";
      trainingPhases = ["Estabilidade articular", "Fortalecimento funcional"];
    } else {
      recommendedTraining = "Treino de força controlada";
      trainingPhases = ["Força básica", "Potência", "Específico do esporte"];
    }
  }

  return {
    affectedMuscles,
    possibleCauses,
    careLevel,
    recommendedTraining,
    trainingPhases
  };
}

function generateTrainingPlan(data: QuestionnaireData, diagnosis: Diagnosis): TrainingPlan {
  const exercises: TrainingPlan["exercises"] = [];
  const progression: string[] = [];
  const safetyAlerts: string[] = [];
  const avoid: string[] = [];

  // Basic safety alerts
  safetyAlerts.push("Pare imediatamente se sentir dor aguda durante os exercícios");
  safetyAlerts.push("Consulte um profissional de saúde antes de iniciar qualquer programa");

  if (diagnosis.careLevel === "high") {
    avoid.push("Exercícios de alto impacto");
    avoid.push("Movimentos explosivos");
    avoid.push("Cargas pesadas");
  }

  // Sample exercises based on muscles
  if (data.selectedMuscles.includes("quadriceps")) {
    exercises.push({
      name: "Agachamento isométrico",
      sets: 3,
      reps: "10-15 segundos",
      frequency: "3x/semana"
    });
    exercises.push({
      name: "Extensão de joelho",
      sets: 3,
      reps: "10-12",
      frequency: "3x/semana"
    });
  }

  if (data.selectedMuscles.includes("hamstrings")) {
    exercises.push({
      name: "Flexão de joelho em pé",
      sets: 3,
      reps: "10-12",
      frequency: "3x/semana"
    });
  }

  if (data.selectedMuscles.includes("glutes")) {
    exercises.push({
      name: "Ponte de glúteo",
      sets: 3,
      reps: "12-15",
      frequency: "3x/semana"
    });
  }

  // Progression
  progression.push("Aumente a carga gradualmente conforme tolerar");
  progression.push("Progrida para exercícios mais complexos após 2-3 semanas");
  progression.push("Inclua exercícios funcionais relacionados ao seu esporte");

  return { exercises, progression, safetyAlerts, avoid };
}

export default function Results() {
  const [data, setData] = useState<QuestionnaireData | null>(null);
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [trainingPlan, setTrainingPlan] = useState<TrainingPlan | null>(null);

  useEffect(() => {
    const questionnaireData = localStorage.getItem("questionnaireData");
    if (questionnaireData) {
      const parsedData = JSON.parse(questionnaireData);
      setData(parsedData);
      const diag = generateDiagnosis(parsedData);
      setDiagnosis(diag);
      const plan = generateTrainingPlan(parsedData, diag);
      setTrainingPlan(plan);
    }
  }, []);

  if (!data || !diagnosis || !trainingPlan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center">
        <Card className="p-6 max-w-md">
          <CardHeader>
            <CardTitle>Carregando...</CardTitle>
            <CardDescription>
              Processando seus resultados.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const careLevelConfig = {
    low: { color: "green", icon: CheckCircle, text: "Baixo" },
    moderate: { color: "yellow", icon: Clock, text: "Moderado" },
    high: { color: "red", icon: AlertTriangle, text: "Alto" }
  };

  const careConfig = careLevelConfig[diagnosis.careLevel];
  const CareIcon = careConfig.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Seu Diagnóstico e Plano de Treino
            </h1>
            <p className="text-lg text-gray-600">
              Baseado nas suas respostas, aqui está uma análise personalizada.
            </p>
          </div>

          {/* Diagnosis */}
          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Análise da Condição Atual
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Músculos Afetados:</h3>
                <div className="flex flex-wrap gap-2">
                  {diagnosis.affectedMuscles.map((muscle) => (
                    <Badge key={muscle} variant="secondary">{muscle}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Possíveis Causas Funcionais:</h3>
                <ul className="list-disc list-inside space-y-1">
                  {diagnosis.possibleCauses.map((cause, index) => (
                    <li key={index} className="text-gray-700">{cause}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Grau de Cuidado Necessário:</h3>
                <Badge variant={careConfig.color as any} className="flex items-center gap-2 w-fit">
                  <CareIcon className="h-4 w-4" />
                  {careConfig.text}
                </Badge>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Tipo de Treino Recomendado:</h3>
                <p className="text-gray-700">{diagnosis.recommendedTraining}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Fases do Treino:</h3>
                <ol className="list-decimal list-inside space-y-1">
                  {diagnosis.trainingPhases.map((phase, index) => (
                    <li key={index} className="text-gray-700">{phase}</li>
                  ))}
                </ol>
              </div>
            </CardContent>
          </Card>

          {/* Training Plan */}
          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dumbbell className="h-5 w-5" />
                Plano de Treino Personalizado
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-4">Exercícios Recomendados:</h3>
                <div className="space-y-4">
                  {trainingPlan.exercises.map((exercise, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <h4 className="font-medium">{exercise.name}</h4>
                      <p className="text-sm text-gray-600">
                        {exercise.sets} séries × {exercise.reps} {exercise.duration && `(${exercise.duration})`}
                      </p>
                      <p className="text-sm text-gray-600">Frequência: {exercise.frequency}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Progressão Sugerida:</h3>
                <ul className="list-disc list-inside space-y-1">
                  {trainingPlan.progression.map((prog, index) => (
                    <li key={index} className="text-gray-700">{prog}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">O que Evitar no Momento Atual:</h3>
                <ul className="list-disc list-inside space-y-1">
                  {trainingPlan.avoid.map((item, index) => (
                    <li key={index} className="text-gray-700">{item}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Safety Alert */}
          <Alert className="mb-8">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Importante</AlertTitle>
            <AlertDescription>
              Este diagnóstico e plano são sugestões baseadas nas suas respostas. Não substituem avaliação médica profissional.
              Consulte um fisioterapeuta ou médico antes de iniciar qualquer programa de exercícios.
            </AlertDescription>
          </Alert>

          {/* Safety Alerts */}
          <Card className="p-6 mb-8">
            <CardHeader>
              <CardTitle>Alertas de Segurança</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {trainingPlan.safetyAlerts.map((alert, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{alert}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Link href="/questionnaire">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar ao Questionário
              </Button>
            </Link>
            <Link href="/assessment">
              <Button variant="outline">
                Nova Avaliação
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}