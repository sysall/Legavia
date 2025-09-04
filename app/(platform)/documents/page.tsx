"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Download, 
  Eye, 
  Plus, 
  Calendar,
  User
} from 'lucide-react';

const documents = [
  {
    id: 1,
    title: "Compte-rendu CLSPD Janvier 2025",
    type: "Procès-verbal",
    size: "2.3 MB",
    dateAjout: "13 Jan 2025",
    auteur: "Marie Dubois",
    telechargements: 23
  },
  {
    id: 2,
    title: "Guide sécurisation établissements scolaires",
    type: "Guide pratique",
    size: "5.7 MB", 
    dateAjout: "10 Jan 2025",
    auteur: "Service Prévention",
    telechargements: 67
  },
  {
    id: 3,
    title: "Cartographie des zones sensibles",
    type: "Analyse",
    size: "12.1 MB",
    dateAjout: "8 Jan 2025", 
    auteur: "Observatoire local",
    telechargements: 45
  }
];

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Documents</h1>
          <p className="text-muted-foreground mt-2">
            Bibliothèque partagée de ressources et documents
          </p>
        </div>
        <Button className="bg-accent hover:bg-accent/90 mt-4 md:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          Ajouter un document
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">156</div>
          <div className="text-sm text-muted-foreground">Documents totaux</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">23</div>
          <div className="text-sm text-muted-foreground">Ajouts ce mois</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">89</div>
          <div className="text-sm text-muted-foreground">Téléchargements</div>
        </div>
        <div className="p-4 bg-card rounded-lg border border-border">
          <div className="text-2xl font-bold text-foreground">12</div>
          <div className="text-sm text-muted-foreground">Contributeurs actifs</div>
        </div>
      </div>

      {/* Documents List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {documents.map((doc) => (
          <Card key={doc.id} className="hover:shadow-md transition-all-smooth">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between mb-2">
                <FileText className="h-8 w-8 text-accent" />
                <Badge variant="outline">{doc.type}</Badge>
              </div>
              <CardTitle className="text-lg">{doc.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Taille</span>
                  <span className="font-medium">{doc.size}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-2 text-muted-foreground" />
                  <span className="text-muted-foreground">Ajouté le {doc.dateAjout}</span>
                </div>
                <div className="flex items-center">
                  <User className="h-3 w-3 mr-2 text-muted-foreground" />
                  <span className="text-muted-foreground">{doc.auteur}</span>
                </div>
                <div className="flex items-center">
                  <Download className="h-3 w-3 mr-2 text-muted-foreground" />
                  <span className="text-muted-foreground">{doc.telechargements} téléchargements</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="h-3 w-3 mr-1" />
                  Aperçu
                </Button>
                <Button size="sm" className="bg-accent hover:bg-accent/90 flex-1">
                  <Download className="h-3 w-3 mr-1" />
                  Télécharger
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}