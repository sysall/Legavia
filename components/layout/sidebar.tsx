"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  BarChart3,
  AlertTriangle,
  CheckSquare,
  Lightbulb,
  FileText,
  Calendar,
  TrendingUp,
  MessageSquare,
  X
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  { name: 'Incidents & Signaux', href: '/incidents', icon: AlertTriangle },
  { name: 'Actions', href: '/actions', icon: CheckSquare },
  { name: 'Bonnes pratiques', href: '/pratiques', icon: Lightbulb },
  { name: 'Documents', href: '/documents', icon: FileText },
  { name: 'Réunions', href: '/reunions', icon: Calendar },
  { name: 'Indicateurs', href: '/indicateurs', icon: TrendingUp },
  { name: 'Messagerie', href: '/messagerie', icon: MessageSquare },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const sidebarClasses = cn(
    "fixed inset-y-0 left-0 z-50 bg-white dark:bg-card border-r border-border transition-all-smooth",
    "md:relative md:translate-x-0",
    !collapsed && !isMobile ? "translate-x-0 w-64" : collapsed && !isMobile ? "w-16" : "-translate-x-full w-64",
    "md:flex md:flex-col"
  );

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && isMobile && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" 
          onClick={onToggle}
        />
      )}

      <div className={sidebarClasses}>
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className={cn("flex items-center space-x-2", collapsed && "md:justify-center")}>
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            {!collapsed && (
              <span className="font-bold text-xl text-foreground">LEGAVIA</span>
            )}
          </div>
          {isMobile && (
            <button onClick={onToggle} className="p-1">
              <X className="h-6 w-6" />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin p-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const isActive = pathname.startsWith(item.href);
              const Icon = item.icon;
              
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center p-3 rounded-lg transition-all-smooth group",
                      "hover:bg-accent/10 hover:text-accent",
                      isActive 
                        ? "bg-accent text-white" 
                        : "text-muted-foreground",
                      collapsed && "md:justify-center"
                    )}
                  >
                    <Icon className={cn("h-5 w-5 flex-shrink-0", !collapsed && "mr-3")} />
                    {!collapsed && (
                      <span className="font-medium">{item.name}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-border">
            <div className="text-xs text-muted-foreground">
              <div>LEGAVIA GovTech</div>
              <div>Version 1.0.0</div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}