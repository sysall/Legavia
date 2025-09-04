"use client";

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Search, 
  Filter, 
  Eye, 
  Copy,
  MapPin,
  Calendar,
  Users,
  Target,
  Star
} from 'lucide-react';

const bonnesPratiques = [
  {
    id: 1,
    title: "Patrouilles éducatives en milieu scolaire",
    source: "Ville de Lyon",
    status: "Validée",
    theme: "Sécurité scolaire",
    description: "Mise en place de patrouilles éducatives autour des établissements scolaires pour sensibiliser à la sécurité routière",
    datePublication: "12 Déc 2024",
    vues: 156,
    likes: 23,
    difficulte: "Facile",
    budget: "5 000€",
    duree: "6 mois",
    publics: ["Élèves", "Familles", "Automobilistes"],
    resultats: "Réduction de 65% des infractions aux abords des écoles"
  },
  {
    id: 2,
    title: "Dispositif de médiation de proximité",
    source: "Ville de Marseille",
    status: "Publiée",
    theme: "Médiation",
    description: "Création d'un réseau de médiateurs de proximité dans les quartiers sensibles pour prévenir les conflits",
    datePublication: "8 Jan 2025",
    vues: 89,
    likes: 31,
    difficulte: "Modérée",
    budget: "15 000€",
    duree: "12 mois",
    publics: ["Jeunes", "Résidents", "Commerçants"],
    resultats: "Diminution de 40% des conflits de voisinage signalés"
  },
  {
    id: 3,
    title: "Prévention par le sport urbain",
    source: "Ville de Toulouse",
    status: "Proposée",
    theme: "Prévention jeunesse",
    description: "Programme de prévention utilisant les sports urbains comme vecteur d'intégration et de prévention de la délinquance",
    datePublication: "5 Jan 2025",
    vues: 67,
    likes: 12,
    difficulte: "Complexe",
    budget: "25 000€",
    duree: "18 mois",
    publics: ["Jeunes 12-25 ans"],
    resultats: "En cours d'évaluation"
  },
  {
    id: 4,
    title: "Opération tranquillité publique",
    source: "Ville de Nantes",
    status: "Validée",
    theme: "Tranquillité publique",
    description: "Opération coordonnée entre police municipale et bailleurs sociaux pour lutter contre les troubles",
    datePublication: "20 Déc 2024",
    vues: 134,
    likes: 19,
    difficulte: "Modérée",
    budget: "8 000€",
    duree: "3 mois",
    publics: ["Résidents", "Visiteurs"],
    resultats: "Baisse de 50% des appels pour nuisances"
  },
  {
    id: 5,
    title: "Cellule de veille partenariale",
    source: "Ville de Bordeaux",
    status: "Publiée",
    theme: "Coordination",
    description: "Mise en place d'une cellule de veille réunissant tous les acteurs pour un suivi permanent des situations",
    datePublication: "15 Déc 2024",
    vues: 201,
    likes: 45,
    difficulte: "Facile",
    budget: "3 000€",
    duree: "Permanent",
    publics: ["Professionnels"],
    resultats: "Amélioration de 70% de la coordination inter-services"
  },
  {
    id: 6,
    title: "Prévention situationnelle CPTED",
    source: "Ville de Strasbourg",
    status: "Validée",
    theme: "Prévention situationnelle",
    description: "Application des principes CPTED (Crime Prevention Through Environmental Design) dans l'aménagement urbain",
    datePublication: "2 Jan 2025",
    vues: 78,
    likes: 16,
    difficulte: "Complexe",
    budget: "45 000€",
    duree: "24 mois",
    publics: ["Tous publics"],
    resultats: "Réduction de 30% de la criminalité dans les zones aménagées"
  }
];

export default function BonnesPratiquesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTheme, setFilterTheme] = useState('all');

  const filteredPratiques = bonnesPratiques.filter(pratique => {
    const matchesSearch = pratique.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pratique.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || pratique.status === filterStatus;
    const matchesTheme = filterTheme === 'all' || pratique.theme === filterTheme;
    
    return matchesSearch && matchesStatus && matchesTheme;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Validée': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'Publiée': return 'bg-accent/10 text-accent';
      case 'Proposée': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getDifficultyColor = (difficulte: string) => {
    switch (difficulte) {
      case 'Facile': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'Modérée': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400';
      case 'Complexe': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Bonnes pratiques</h1>
        <p className="text-muted-foreground mt-2">
          Catalogue des actions réussies et reproductibles entre collectivités
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher une bonne pratique..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="Proposée">Proposée</SelectItem>
                <SelectItem value="Validée">Validée</SelectItem>
                <SelectItem value="Publiée">Publiée</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterTheme} onValueChange={setFilterTheme}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Thème" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les thèmes</SelectItem>
                <SelectItem value="Sécurité scolaire">Sécurité scolaire</SelectItem>
                <SelectItem value="Médiation">Médiation</SelectItem>
                <SelectItem value="Prévention jeunesse">Prévention jeunesse</SelectItem>
                <SelectItem value="Tranquillité publique">Tranquillité publique</SelectItem>
                <SelectItem value="Coordination">Coordination</SelectItem>
                <SelectItem value="Prévention situationnelle">Prévention situationnelle</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results count */}
      <div className="text-sm text-muted-foreground">
        {filteredPratiques.length} bonne(s) pratique(s) trouvée(s)
      </div>

      {/* Catalog */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredPratiques.map((pratique) => (
          <Card key={pratique.id} className="hover:shadow-lg transition-all-smooth group">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <Badge className={getStatusColor(pratique.status)}>
                  {pratique.status}
                </Badge>
                <Badge variant="outline">
                  {pratique.theme}
                </Badge>
              </div>
              <CardTitle className="text-lg group-hover:text-accent transition-colors">
                {pratique.title}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {pratique.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span className="flex items-center">
                  <MapPin className="h-3 w-3 mr-1" />
                  {pratique.source}
                </span>
                <span className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  {pratique.datePublication}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center">
                  <Users className="h-3 w-3 mr-1 text-muted-foreground" />
                  <span>{pratique.publics[0]}</span>
                </div>
                <div className="flex items-center">
                  <Target className="h-3 w-3 mr-1 text-muted-foreground" />
                  <Badge variant="outline" className={cn("text-xs", getDifficultyColor(pratique.difficulte))}>
                    {pratique.difficulte}
                  </Badge>
                </div>
              </div>

              <div className="text-sm">
                <div className="font-medium">{pratique.budget} • {pratique.duree}</div>
                <div className="text-muted-foreground text-xs mt-1">
                  {pratique.resultats}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center">
                    <Eye className="h-3 w-3 mr-1" />
                    {pratique.vues}
                  </span>
                  <span className="flex items-center">
                    <Star className="h-3 w-3 mr-1" />
                    {pratique.likes}
                  </span>
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="sm">
                    <Eye className="h-3 w-3 mr-1" />
                    Voir
                  </Button>
                  <Button variant="ghost" size="sm" className="text-accent">
                    <Copy className="h-3 w-3 mr-1" />
                    Répliquer
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPratiques.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="text-muted-foreground">
              <Filter className="h-8 w-8 mx-auto mb-4" />
              <p>Aucune bonne pratique ne correspond à vos critères de recherche.</p>
              <p className="text-sm mt-2">Essayez de modifier vos filtres ou votre terme de recherche.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}