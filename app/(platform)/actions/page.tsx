"use client";

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Plus, 
  Calendar, 
  Users, 
  Clock,
  MapPin,
  Filter,
  Search,
  Eye
} from 'lucide-react';
import { Input } from '@/components/ui/input';

const actions = [
  {
    id: 1,
    title: "Sécurisation abords école Jean Moulin",
    status: "En cours",
    progress: 75,
    responsable: "Police Municipale",
    coResponsable: "Services Techniques",
    deadline: "15 Jan 2025",
    priority: "Urgent",
    zone: "Centre-ville",
    budget: "3 500€",
    theme: "Sécurité scolaire"
  },
  {
    id: 2,
    title: "Médiation quartier des Fleurs",
    status: "Planifiée",
    progress: 25,
    responsable: "Association Vivre Ensemble",
    coResponsable: "Services Sociaux",
    deadline: "30 Jan 2025",
    priority: "Important",
    zone: "Quartier Nord",
    budget: "8 000€",
    theme: "Médiation"
  },
  {
    id: 3,
    title: "Éclairage public Place de la République",
    status: "En cours",
    progress: 90,
    responsable: "Services Techniques",
    coResponsable: null,
    deadline: "10 Jan 2025",
    priority: "Normal",
    zone: "Centre-ville",
    budget: "12 000€",
    theme: "Aménagement"
  },
  {
    id: 4,
    title: "Prévention addictions collège",
    status: "Terminée",
    progress: 100,
    responsable: "Éducation Nationale",
    coResponsable: "Centre de soins",
    deadline: "5 Jan 2025",
    priority: "Important",
    zone: "Zone Est",
    budget: "6 500€",
    theme: "Prévention"
  }
];

export default function ActionsPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En cours': return 'bg-accent/10 text-accent';
      case 'Planifiée': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Terminée': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Urgent': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'Important': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Normal': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Actions</h1>
          <p className="text-muted-foreground mt-2">
            Suivi et gestion des actions de prévention et de sécurité
          </p>
        </div>
        <Link href="/actions/nouveau">
          <Button className="bg-accent hover:bg-accent/90 mt-4 md:mt-0">
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle action
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher une action..."
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filtres
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">23</div>
          <div className="text-sm text-muted-foreground">Actions actives</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">68%</div>
          <div className="text-sm text-muted-foreground">Progression moyenne</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">12</div>
          <div className="text-sm text-muted-foreground">À échéance proche</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">89%</div>
          <div className="text-sm text-muted-foreground">Taux de réussite</div>
        </div>
      </div>

      {/* Actions List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {actions.map((action) => (
          <Card key={action.id} className="hover:shadow-md transition-all-smooth">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <Badge className={getStatusColor(action.status)}>
                  {action.status}
                </Badge>
                <Badge className={getPriorityColor(action.priority)}>
                  {action.priority}
                </Badge>
              </div>
              <CardTitle className="text-lg">{action.title}</CardTitle>
              <CardDescription className="flex items-center text-sm">
                <MapPin className="h-3 w-3 mr-1" />
                {action.zone} • {action.theme}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progression</span>
                  <span>{action.progress}%</span>
                </div>
                <Progress value={action.progress} className="h-2" />
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center">
                  <Users className="h-3 w-3 mr-2 text-muted-foreground" />
                  <span className="font-medium">{action.responsable}</span>
                  {action.coResponsable && (
                    <>
                      <span className="mx-2 text-muted-foreground">+</span>
                      <span>{action.coResponsable}</span>
                    </>
                  )}
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    Échéance: {action.deadline}
                  </span>
                  <span className="font-medium">{action.budget}</span>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" size="sm">
                  Modifier
                </Button>
                <Button variant="ghost" size="sm">
                  <Eye className="h-3 w-3 mr-1" />
                  Détails
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}