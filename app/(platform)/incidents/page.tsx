"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  Eye,
  Filter,
  Plus,
  Users
} from 'lucide-react';

const incidents = [
  {
    id: 1,
    title: "Stationnement dangereux école",
    type: "Sécurité routière",
    priority: "Urgent",
    status: "En cours de traitement",
    zone: "Centre-ville",
    adresse: "15 Rue de la République",
    dateSignalement: "13 Jan 2025",
    source: "Parent d'élève"
  },
  {
    id: 2,
    title: "Tapage nocturne répété",
    type: "Tranquillité publique", 
    priority: "Important",
    status: "Nouveau",
    zone: "Quartier Nord",
    adresse: "Résidence Les Chênes",
    dateSignalement: "12 Jan 2025",
    source: "Riverain"
  },
  {
    id: 3,
    title: "Dégradations mobilier urbain",
    type: "Vandalisme",
    priority: "Normal",
    status: "Traité",
    zone: "Zone Sud",
    adresse: "Parc Municipal",
    dateSignalement: "10 Jan 2025",
    source: "Agent municipal"
  }
];

export default function IncidentsPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Nouveau': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'En cours de traitement': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Traité': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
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
          <h1 className="text-3xl font-bold text-foreground">Incidents & Signaux</h1>
          <p className="text-muted-foreground mt-2">
            Centralisation et suivi des signalements sur le territoire
          </p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 mt-4 md:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Signaler un incident
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-red-600">8</div>
          <div className="text-sm text-muted-foreground">Nouveaux signalements</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-blue-600">15</div>
          <div className="text-sm text-muted-foreground">En cours</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-green-600">24</div>
          <div className="text-sm text-muted-foreground">Résolus ce mois</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">2.3j</div>
          <div className="text-sm text-muted-foreground">Délai moyen traitement</div>
        </div>
      </div>

      {/* Incidents List */}
      <div className="space-y-4">
        {incidents.map((incident) => (
          <Card key={incident.id} className="hover:shadow-md transition-all-smooth">
            <CardHeader className="pb-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <CardTitle className="text-lg">{incident.title}</CardTitle>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge className={getStatusColor(incident.status)}>
                    {incident.status}
                  </Badge>
                  <Badge className={getPriorityColor(incident.priority)}>
                    {incident.priority}
                  </Badge>
                  <Badge variant="outline">
                    {incident.type}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center text-sm">
                  <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{incident.zone}</div>
                    <div className="text-muted-foreground">{incident.adresse}</div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Signalé le</div>
                    <div className="text-muted-foreground">{incident.dateSignalement}</div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Source</div>
                    <div className="text-muted-foreground">{incident.source}</div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  Incident #{incident.id.toString().padStart(4, '0')}
                </span>
                <Button variant="outline" size="sm">
                  <Eye className="h-3 w-3 mr-1" />
                  Voir détails
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}