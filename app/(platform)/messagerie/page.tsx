"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquare, 
  Send, 
  Search,
  Plus,
  Clock,
  Users,
  Pin
} from 'lucide-react';

const conversations = [
  {
    id: 1,
    titre: "Coordination action école Jean Moulin",
    participants: ["Police Municipale", "Services Techniques", "Directeur école"],
    dernierMessage: "Les cônes de signalisation sont installés depuis ce matin.",
    auteur: "Agent PM Martin",
    timestamp: "Il y a 12 min",
    nonLus: 2,
    epingle: true
  },
  {
    id: 2,
    titre: "Suivi médiation quartier des Fleurs", 
    participants: ["Association Vivre Ensemble", "Services Sociaux", "Bailleur HLM"],
    dernierMessage: "Première séance de médiation programmée pour vendredi.",
    auteur: "Sarah Médiateuse",
    timestamp: "Il y a 2h",
    nonLus: 0,
    epingle: false
  },
  {
    id: 3,
    titre: "Préparation CLSPD janvier",
    participants: ["Coordinateur", "Maire", "Sous-préfet", "Procureur"],
    dernierMessage: "Ordre du jour validé. Merci de confirmer votre présence.",
    auteur: "Marie Dubois",
    timestamp: "Hier 16:30",
    nonLus: 1,
    epingle: true
  }
];

const messagesToday = [
  {
    auteur: "Agent PM Martin",
    message: "Patrouilles renforcées mises en place aux abords de l'école.",
    timestamp: "14:23",
    type: "info"
  },
  {
    auteur: "Vous",
    message: "Parfait, merci pour la réactivité. Les parents sont rassurés.",
    timestamp: "14:25", 
    type: "own"
  },
  {
    auteur: "Services Techniques",
    message: "Installation du radar pédagogique prévue demain matin.",
    timestamp: "14:28",
    type: "info"
  }
];

export default function MessageriePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Messagerie</h1>
        <p className="text-muted-foreground mt-2">
          Communication et coordination entre les partenaires du CLSPD
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations list */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">Conversations</CardTitle>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Rechercher..." className="pl-10" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {conversations.map((conv) => (
                <div 
                  key={conv.id} 
                  className="p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-all-smooth"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-sm line-clamp-1">{conv.titre}</h4>
                    <div className="flex items-center space-x-1">
                      {conv.epingle && <Pin className="h-3 w-3 text-accent" />}
                      {conv.nonLus > 0 && (
                        <Badge variant="destructive" className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                          {conv.nonLus}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1 mb-2">
                    {conv.participants.join(' • ')}
                  </p>
                  <p className="text-sm line-clamp-2 mb-2">{conv.dernierMessage}</p>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>{conv.auteur}</span>
                    <span>{conv.timestamp}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Chat area */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="h-96 flex flex-col">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Coordination action école Jean Moulin</CardTitle>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <Users className="h-3 w-3 mr-1" />
                    3 participants actifs
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                  <Pin className="h-3 w-3 mr-1" />
                  Épinglée
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
              {messagesToday.map((msg, index) => (
                <div 
                  key={index} 
                  className={`flex ${msg.type === 'own' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${
                    msg.type === 'own' 
                      ? 'bg-accent text-white' 
                      : 'bg-muted'
                  }`}>
                    {msg.type !== 'own' && (
                      <div className="text-xs font-medium mb-1">{msg.auteur}</div>
                    )}
                    <div className="text-sm">{msg.message}</div>
                    <div className={`text-xs mt-1 ${
                      msg.type === 'own' ? 'text-white/70' : 'text-muted-foreground'
                    }`}>
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>

            <div className="border-t p-4">
              <div className="flex space-x-2">
                <Input placeholder="Tapez votre message..." className="flex-1" />
                <Button size="sm" className="bg-accent hover:bg-accent/90">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-foreground">47</div>
              <div className="text-sm text-muted-foreground">Messages aujourd'hui</div>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-foreground">12</div>
              <div className="text-sm text-muted-foreground">Conversations actives</div>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-foreground">34</div>
              <div className="text-sm text-muted-foreground">Participants connectés</div>
            </div>
            <div className="p-4 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-foreground">98%</div>
              <div className="text-sm text-muted-foreground">Messages lus</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}