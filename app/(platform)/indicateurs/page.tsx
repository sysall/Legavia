"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart,
  Activity,
  Target
} from 'lucide-react';

export default function IndicateursPage() {
  const indicateurs = [
    {
      categorie: "Sécurité",
      metriques: [
        { nom: "Infractions routières", valeur: "23", evolution: "-15%", tendance: "down", cible: "20" },
        { nom: "Cambriolages", valeur: "5", evolution: "-40%", tendance: "down", cible: "3" },
        { nom: "Violences urbaines", valeur: "12", evolution: "+8%", tendance: "up", cible: "8" }
      ]
    },
    {
      categorie: "Prévention", 
      metriques: [
        { nom: "Actions réalisées", valeur: "47", evolution: "+12%", tendance: "up", cible: "50" },
        { nom: "Jeunes accompagnés", valeur: "156", evolution: "+23%", tendance: "up", cible: "180" },
        { nom: "Médiations réussies", valeur: "89%", evolution: "+5%", tendance: "up", cible: "90%" }
      ]
    },
    {
      categorie: "Partenariat",
      metriques: [
        { nom: "Partenaires actifs", valeur: "34", evolution: "+6%", tendance: "up", cible: "40" },
        { nom: "Réunions organisées", valeur: "8", evolution: "0%", tendance: "stable", cible: "10" },
        { nom: "Taux de participation", valeur: "87%", evolution: "+3%", tendance: "up", cible: "85%" }
      ]
    }
  ];

  const getTendanceColor = (tendance: string) => {
    switch (tendance) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-blue-600';
      case 'stable': return 'text-indigo-600';
      default: return 'text-muted-foreground';
    }
  };

  const getTendanceIcon = (tendance: string) => {
    switch (tendance) {
      case 'up': return <TrendingUp className="h-4 w-4" />;
      case 'down': return <TrendingDown className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Indicateurs</h1>
        <p className="text-muted-foreground mt-2">
          Tableau de bord des métriques et objectifs du CLSPD
        </p>
      </div>

      {/* Overview charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Évolution mensuelle</CardTitle>
            <CardDescription>Tendances sur 12 mois</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="h-8 w-8 mx-auto mb-2" />
                <p>Graphique évolution mensuelle</p>
                <p className="text-sm">(Placeholder pour Chart.js)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition par thème</CardTitle>
            <CardDescription>Actions par domaine d'intervention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <PieChart className="h-8 w-8 mx-auto mb-2" />
                <p>Graphique répartition thématique</p>
                <p className="text-sm">(Placeholder pour Chart.js)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Indicateurs by category */}
      {indicateurs.map((categorie) => (
        <Card key={categorie.categorie}>
          <CardHeader>
            <CardTitle>{categorie.categorie}</CardTitle>
            <CardDescription>
              Indicateurs clés pour le domaine {categorie.categorie.toLowerCase()}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categorie.metriques.map((metrique, index) => {
                const progressValue = parseFloat(metrique.valeur.replace('%', ''));
                const cibleValue = parseFloat(metrique.cible.replace('%', ''));
                const isPercentage = metrique.valeur.includes('%');
                
                return (
                  <div key={index} className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-sm">{metrique.nom}</h4>
                      <div className={getTendanceColor(metrique.tendance)}>
                        {getTendanceIcon(metrique.tendance)}
                      </div>
                    </div>
                    
                    <div className="text-2xl font-bold mb-1">{metrique.valeur}</div>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                      <span className={getTendanceColor(metrique.tendance)}>
                        {metrique.evolution} vs mois dernier
                      </span>
                      <span className="flex items-center">
                        <Target className="h-3 w-3 mr-1" />
                        Cible: {metrique.cible}
                      </span>
                    </div>

                    {isPercentage && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Progression</span>
                          <span>{metrique.valeur}</span>
                        </div>
                        <Progress 
                          value={progressValue} 
                          className="h-2"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Objectifs annuels */}
      <Card>
        <CardHeader>
          <CardTitle>Objectifs annuels 2025</CardTitle>
          <CardDescription>Suivi des objectifs prioritaires du CLSPD</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { nom: "Réduction des cambriolages", cible: "50", actuel: "23", unite: "incidents" },
              { nom: "Actions de prévention", cible: "80", actuel: "47", unite: "actions" },
              { nom: "Participation citoyenne", cible: "300", actuel: "156", unite: "participants" },
              { nom: "Partenaires mobilisés", cible: "45", actuel: "34", unite: "structures" }
            ].map((objectif, index) => {
              const progress = (parseInt(objectif.actuel) / parseInt(objectif.cible)) * 100;
              
              return (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">{objectif.nom}</h4>
                    <Badge variant={progress >= 80 ? "default" : "secondary"}>
                      {Math.round(progress)}%
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">
                    {objectif.actuel} / {objectif.cible} {objectif.unite}
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}