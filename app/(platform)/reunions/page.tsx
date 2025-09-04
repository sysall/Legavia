"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Plus,
  Video,
  FileText
} from 'lucide-react';

const reunions = [
  {
    id: 1,
    title: "CLSPD Mensuel - Janvier 2025",
    type: "CLSPD",
    date: "16 Jan 2025",
    heure: "14:00",
    duree: "2h",
    lieu: "Salle du Conseil Municipal",
    participants: 12,
    statut: "Programmée",
    organisateur: "Marie Dubois"
  },
  {
    id: 2,
    title: "Point sécurité quartier Nord",
    type: "Groupe de travail",
    date: "18 Jan 2025", 
    heure: "10:00",
    duree: "1h30",
    lieu: "Maison de quartier",
    participants: 8,
    statut: "Confirmée",
    organisateur: "Service Prévention"
  },
  {
    id: 3,
    title: "Formation médiation conflits",
    type: "Formation",
    date: "22 Jan 2025",
    heure: "9:00",
    duree: "4h",
    lieu: "Centre de formation",
    participants: 15,
    statut: "Programmée",
    organisateur: "Association Médiation"
  }
];

export default function ReunionsPage() {
  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'Programmée': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400';
      case 'Confirmée': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'Terminée': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Réunions</h1>
          <p className="text-muted-foreground mt-2">
            Planning et gestion des réunions CLSPD et groupes de travail
          </p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 mt-4 md:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Programmer une réunion
        </Button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">8</div>
          <div className="text-sm text-muted-foreground">Réunions ce mois</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">3</div>
          <div className="text-sm text-muted-foreground">À venir cette semaine</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">42</div>
          <div className="text-sm text-muted-foreground">Participants uniques</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">87%</div>
          <div className="text-sm text-muted-foreground">Taux de présence</div>
        </div>
      </div>

      {/* Réunions List */}
      <div className="space-y-4">
        {reunions.map((reunion) => (
          <Card key={reunion.id} className="hover:shadow-md transition-all-smooth">
            <CardHeader className="pb-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <CardTitle className="text-xl">{reunion.title}</CardTitle>
                <div className="flex flex-wrap gap-2">
                  <Badge className={getStatusColor(reunion.statut)}>
                    {reunion.statut}
                  </Badge>
                  <Badge variant="outline">
                    {reunion.type}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center text-sm">
                  <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{reunion.date}</div>
                    <div className="text-muted-foreground">{reunion.heure}</div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Durée</div>
                    <div className="text-muted-foreground">{reunion.duree}</div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium">Lieu</div>
                    <div className="text-muted-foreground">{reunion.lieu}</div>
                  </div>
                </div>
                <div className="flex items-center text-sm">
                  <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{reunion.participants} participants</div>
                    <div className="text-muted-foreground">{reunion.organisateur}</div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="h-3 w-3 mr-1" />
                  Ordre du jour
                </Button>
                <Button variant="outline" size="sm">
                  <Video className="h-3 w-3 mr-1" />
                  Lien visio
                </Button>
                <Button variant="outline" size="sm">
                  <Users className="h-3 w-3 mr-1" />
                  Participants
                </Button>
                <Button size="sm" className="bg-accent hover:bg-accent/90">
                  Rejoindre
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}