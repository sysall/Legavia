"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { 
  AlertTriangle, 
  CheckSquare, 
  TrendingUp, 
  Eye, 
  Calendar,
  MapPin,
  Clock
} from 'lucide-react';

export default function DashboardPage() {
  const kpiData = [
    {
      title: "Incidents du mois",
      value: "47",
      change: "+12%",
      trend: "up",
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50 dark:bg-red-950/20"
    },
    {
      title: "Actions en cours",
      value: "23",
      change: "+5%",
      trend: "up", 
      icon: CheckSquare,
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/20"
    },
    {
      title: "Progression moyenne",
      value: "68%",
      change: "+8%",
      trend: "up",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950/20"
    }
  ];

  const recentActions = [
    {
      id: 1,
      title: "Sécurisation abords école Jean Moulin",
      status: "En cours",
      progress: 75,
      responsible: "Police Municipale",
      deadline: "15 Jan 2025"
    },
    {
      id: 2,
      title: "Médiation quartier des Fleurs",
      status: "Planifiée",
      progress: 25,
      responsible: "Association Vivre Ensemble",
      deadline: "30 Jan 2025"
    },
    {
      id: 3,
      title: "Éclairage public Place de la République",
      status: "En cours",
      progress: 90,
      responsible: "Services Techniques",
      deadline: "10 Jan 2025"
    }
  ];

  const bonnesPratiques = [
    {
      id: 1,
      title: "Patrouilles éducatives en milieu scolaire",
      source: "Ville de Lyon",
      status: "Validée",
      description: "Mise en place de patrouilles éducatives autour des établissements scolaires"
    },
    {
      id: 2,
      title: "Dispositif de médiation de proximité",
      source: "Ville de Marseille", 
      status: "Publiée",
      description: "Création d'un réseau de médiateurs de proximité dans les quartiers"
    },
    {
      id: 3,
      title: "Prévention par le sport urbain",
      source: "Ville de Toulouse",
      status: "Proposée",
      description: "Programme de prévention utilisant les sports urbains comme vecteur d'intégration"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Vue d'ensemble de l'activité du CLSPD - Janvier 2025
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.title} className="hover:shadow-md transition-all-smooth">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {kpi.title}
                    </p>
                    <p className="text-3xl font-bold text-foreground mt-2">
                      {kpi.value}
                    </p>
                    <p className={cn("text-sm mt-1", 
                      kpi.trend === "up" ? "text-green-600" : "text-red-600"
                    )}>
                      {kpi.change} vs mois dernier
                    </p>
                  </div>
                  <div className={cn("p-3 rounded-full", kpi.bgColor)}>
                    <Icon className={cn("h-6 w-6", kpi.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Incidents par semaine</CardTitle>
            <CardDescription>Évolution des signalements sur 8 semaines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <TrendingUp className="h-8 w-8 mx-auto mb-2" />
                <p>Graphique incidents/semaine</p>
                <p className="text-sm">(Placeholder pour Chart.js)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition des actions</CardTitle>
            <CardDescription>Par statut d'avancement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <CheckSquare className="h-8 w-8 mx-auto mb-2" />
                <p>Graphique barres actions</p>
                <p className="text-sm">(Placeholder pour Chart.js)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Actions récentes</CardTitle>
            <CardDescription>Les 3 dernières actions mises à jour</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActions.map((action) => (
              <div key={action.id} className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-sm">{action.title}</h4>
                  <Badge className={
                    action.status === "En cours" 
                      ? "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800" 
                      : "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800"
                  }>
                    {action.status}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progression</span>
                    <span>{action.progress}%</span>
                  </div>
                  <Progress value={action.progress} className="h-2 bg-gray-200 dark:bg-muted" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{action.responsible}</span>
                    <span className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {action.deadline}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              Voir toutes les actions
            </Button>
          </CardContent>
        </Card>

        {/* Bonnes pratiques */}
        <Card>
          <CardHeader>
            <CardTitle>Bonnes pratiques récentes</CardTitle>
            <CardDescription>Dernières publications validées</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {bonnesPratiques.map((pratique) => (
              <div key={pratique.id} className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-sm">{pratique.title}</h4>
                  <Badge className={
                    pratique.status === "Validée" 
                      ? "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                      : pratique.status === "Publiée"
                      ? "bg-accent/10 text-accent border-accent/20 dark:bg-accent/10 dark:text-accent dark:border-accent/30"
                      : "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800"
                  }>
                    {pratique.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  {pratique.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {pratique.source}
                  </span>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-3 w-3 mr-1" />
                    Voir
                  </Button>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              Explorer le catalogue
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">156</div>
          <div className="text-sm text-muted-foreground">Documents partagés</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">8</div>
          <div className="text-sm text-muted-foreground">Réunions ce mois</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">34</div>
          <div className="text-sm text-muted-foreground">Partenaires actifs</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">92%</div>
          <div className="text-sm text-muted-foreground">Satisfaction usagers</div>
        </div>
      </div>
    </div>
  );
}