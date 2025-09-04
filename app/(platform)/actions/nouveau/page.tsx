"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  X,
  Users,
  FileText,
  Target,
  Wrench,
  CheckSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  { id: 1, name: "Organisation", icon: Users, description: "Responsables et planning" },
  { id: 2, name: "Description", icon: FileText, description: "Contexte et objectifs" },
  { id: 3, name: "Cibles", icon: Target, description: "Publics et zones" },
  { id: 4, name: "Moyens", icon: Wrench, description: "Budget et ressources" }
];

export default function NouvelleActionPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const progress = (currentStep / steps.length) * 100;

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="responsable">Responsable principal</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un responsable" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="police">Police Municipale</SelectItem>
                    <SelectItem value="social">Services Sociaux</SelectItem>
                    <SelectItem value="education">Éducation Nationale</SelectItem>
                    <SelectItem value="association">Association</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="coresponsable">Co-responsable</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Optionnel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bailleur">Bailleur social</SelectItem>
                    <SelectItem value="justice">Justice</SelectItem>
                    <SelectItem value="prefecture">Préfecture</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="debut">Date de début prévue</Label>
                <Input type="date" defaultValue="2025-01-15" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fin">Date de fin prévue</Label>
                <Input type="date" defaultValue="2025-06-15" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="priorite">Niveau de priorité</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une priorité" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgent">🔴 Urgent</SelectItem>
                  <SelectItem value="important">🟦 Important</SelectItem>
                  <SelectItem value="normal">🟢 Normal</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="titre">Titre de l'action</Label>
              <Input 
                placeholder="Ex: Sécurisation des abords de l'école Jean Moulin"
                defaultValue="Sécurisation abords école"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contexte">Contexte</Label>
              <Textarea 
                placeholder="Décrivez le contexte qui justifie cette action..."
                className="min-h-20"
                defaultValue="Signalements répétés de stationnements dangereux et de vitesse excessive aux abords de l'école Jean Moulin, notamment aux heures d'entrée et sortie des classes."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="problematique">Problématique identifiée</Label>
              <Textarea 
                placeholder="Quelle est la problématique principale à résoudre ?"
                className="min-h-20"
                defaultValue="Sécurité routière compromise pour les enfants et leurs familles. Risque d'accident élevé aux heures de pointe scolaire."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="objectifs">Objectifs de l'action</Label>
              <Textarea 
                placeholder="Quels sont les objectifs à atteindre ?"
                className="min-h-20"
                defaultValue="- Réduire de 80% les infractions routières aux abords de l'école\n- Améliorer le sentiment de sécurité des familles\n- Sensibiliser les automobilistes au respect du code de la route"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="publics">Publics cibles</Label>
              <div className="grid grid-cols-2 gap-2">
                <Badge variant="secondary" className="justify-center py-2">Élèves primaire</Badge>
                <Badge variant="secondary" className="justify-center py-2">Familles</Badge>
                <Badge variant="secondary" className="justify-center py-2">Automobilistes</Badge>
                <Badge variant="secondary" className="justify-center py-2">Riverains</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="zones">Zones d'intervention</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une zone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="centre">Centre-ville</SelectItem>
                  <SelectItem value="nord">Quartier Nord</SelectItem>
                  <SelectItem value="sud">Quartier Sud</SelectItem>
                  <SelectItem value="est">Zone Est</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="adresses">Adresses précises</Label>
              <Textarea 
                placeholder="Listez les adresses concernées..."
                defaultValue="• École Jean Moulin - 15 Rue de la République\n• Intersection Rue de la République / Avenue Victor Hugo\n• Parking de l'école\n• Passage piéton face à l'école"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="partenaires">Partenaires impliqués</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <Badge variant="outline" className="justify-center py-2">Police Municipale</Badge>
                <Badge variant="outline" className="justify-center py-2">Directeur d'école</Badge>
                <Badge variant="outline" className="justify-center py-2">Association de parents</Badge>
                <Badge variant="outline" className="justify-center py-2">Services techniques</Badge>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="budget">Budget alloué (€)</Label>
                <Input 
                  type="number" 
                  placeholder="Ex: 5000"
                  defaultValue="3500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="source">Source de financement</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="commune">Budget communal</SelectItem>
                    <SelectItem value="etat">Subvention État</SelectItem>
                    <SelectItem value="region">Financement régional</SelectItem>
                    <SelectItem value="european">Fonds européens</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rh">Ressources humaines</Label>
              <Textarea 
                placeholder="Décrivez les moyens humains nécessaires..."
                defaultValue="• 2 agents de police municipale (patrouilles matin/soir)\n• 1 coordinateur CLSPD (suivi action)\n• 1 agent de circulation (renfort aux heures de pointe)\n• Bénévoles association de parents"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="materiels">Moyens matériels</Label>
              <Textarea 
                placeholder="Listez les équipements et matériels nécessaires..."
                defaultValue="• Panneaux de signalisation temporaire\n• Cônes de signalisation\n• Gilets réfléchissants\n• Matériel de sensibilisation (flyers)\n• Radar pédagogique mobile"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="indicateurs">Indicateurs de réussite</Label>
              <Textarea 
                placeholder="Comment mesurer le succès de cette action ?"
                defaultValue="• Nombre d'infractions constatées (avant/après)\n• Enquête satisfaction auprès des familles\n• Comptage du trafic aux heures scolaires\n• Nombre de sensibilisations effectuées"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Nouvelle action</h1>
        <p className="text-muted-foreground mt-2">
          Créez une nouvelle action de prévention et de sécurité
        </p>
      </div>

      {/* Progress bar */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Étape {currentStep} sur {steps.length}</span>
              <span>{Math.round(progress)}% complété</span>
            </div>
            <Progress value={progress} className="h-2" />
            
            {/* Steps */}
            <div className="flex items-center justify-between">
              {steps.map((step) => {
                const Icon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                
                return (
                  <div key={step.id} className="flex items-center">
                    <div className={cn(
                      "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all-smooth",
                      isActive ? "border-accent bg-accent text-white" :
                      isCompleted ? "border-green-500 bg-green-500 text-white" :
                      "border-muted-foreground bg-background text-muted-foreground"
                    )}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="hidden sm:block ml-3">
                      <div className={cn(
                        "text-sm font-medium",
                        isActive ? "text-accent" :
                        isCompleted ? "text-green-600" :
                        "text-muted-foreground"
                      )}>
                        {step.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {step.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Form content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            {steps.find(s => s.id === currentStep)?.icon && (
              <div className="mr-3">
                {(() => {
                  const Icon = steps.find(s => s.id === currentStep)!.icon;
                  return <Icon className="h-5 w-5" />;
                })()}
              </div>
            )}
            {steps.find(s => s.id === currentStep)?.name}
          </CardTitle>
          <CardDescription>
            {steps.find(s => s.id === currentStep)?.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <div className="flex space-x-2">
          <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
            <ChevronLeft className="h-4 w-4 mr-2" />
            Précédent
          </Button>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline">
            <X className="h-4 w-4 mr-2" />
            Annuler
          </Button>
          <Button variant="outline">
            <Save className="h-4 w-4 mr-2" />
            Enregistrer brouillon
          </Button>
          {currentStep < steps.length ? (
            <Button onClick={nextStep} className="bg-accent hover:bg-accent/90">
              Suivant
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button className="bg-accent hover:bg-accent/90">
              <CheckSquare className="h-4 w-4 mr-2" />
              Créer l'action
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}