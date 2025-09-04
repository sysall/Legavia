"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Plus,
  Bell,
  User,
  Menu,
  Settings,
  LogOut,
  Moon,
  Sun,
  AlertTriangle,
  CheckSquare,
  FileText
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { theme, setTheme } = useTheme();
  const [notifications] = useState([
    { id: 1, text: 'Nouvel incident signalé - Zone Centre', time: '5 min', urgent: true },
    { id: 2, text: 'Action "Sécurisation école" terminée', time: '1h', urgent: false },
    { id: 3, text: 'Réunion CLSPD prévue demain 14h', time: '3h', urgent: false },
  ]);

  return (
    <header className="h-16 bg-white dark:bg-card border-b border-border flex items-center justify-between px-4 md:px-6">
      {/* Left section */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher dans LEGAVIA..."
            className="pl-10 pr-4 bg-muted/50 border-0 focus:bg-background"
          />
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center space-x-2">
        {/* Create button */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="bg-accent hover:bg-accent/90 text-white">
              <Plus className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Créer</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-white dark:bg-card border border-border">
            <DropdownMenuLabel>Nouveau</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="hover:bg-muted focus:bg-muted">
              <AlertTriangle className="h-4 w-4 mr-2" />
              <span>Incident</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-muted focus:bg-muted">
              <CheckSquare className="h-4 w-4 mr-2" />
              <span>Action</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="hover:bg-muted focus:bg-muted">
              <FileText className="h-4 w-4 mr-2" />
              <span>Document</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
              >
                {notifications.filter(n => n.urgent).length}
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 bg-white dark:bg-card border border-border">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((notification) => (
              <DropdownMenuItem key={notification.id} className="flex flex-col items-start p-3 hover:bg-muted focus:bg-muted">
                <div className="flex items-center justify-between w-full">
                  <span className={cn(
                    "text-sm",
                    notification.urgent && "font-semibold text-red-600"
                  )}>
                    {notification.text}
                  </span>
                  {notification.urgent && (
                    <Badge className="ml-2 bg-red-100 text-red-800">
                      Urgent
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground mt-1">
                  Il y a {notification.time}
                </span>
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-center text-accent hover:bg-muted focus:bg-muted">
              Voir toutes les notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="relative">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 bg-white dark:bg-card border border-border">
            <DropdownMenuLabel>
              <div>Marie Dubois</div>
              <div className="text-sm text-muted-foreground font-normal">
                Coordinatrice CLSPD
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="hover:bg-muted focus:bg-muted">
              <Settings className="h-4 w-4 mr-2" />
              Paramètres
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive hover:bg-muted focus:bg-muted">
              <LogOut className="h-4 w-4 mr-2" />
              Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}