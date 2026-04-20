import { useState } from "react";
import React from "react";
import { ChevronDown } from "lucide-react";

interface ConceptCardProps {
  id: string;
  title: string;
  explanation: string;
  icon: string;
}

// Import Lucide icons for concept cards
import {
  Keyboard,
  Cpu,
  Monitor,
  HardDrive,
  Settings,
  Box,
  Zap,
  Plug,
  Battery,
  CheckCircle,
  Lock,
  Download,
  RefreshCw,
  AlertTriangle,
  Wrench,
  Terminal,
  FolderOpen,
  Copy,
  Cloud,
  User,
  Globe,
  Wifi,
  Router,
  Printer,
  Eye,
  Layers,
  BookOpen,
  GitBranch,
  Activity,
} from "lucide-react";

// Map icon names to Lucide components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Keyboard,
  Cpu,
  Monitor,
  HardDrive,
  Settings,
  Box,
  Zap,
  MemoryStick: Plug,
  Battery,
  CheckCircle,
  Lock,
  Download,
  RefreshCw,
  AlertTriangle,
  Wrench,
  Terminal,
  FolderOpen,
  Copy,
  Cloud,
  User,
  Globe,
  Network: Wifi,
  Router,
  Printer,
  Eye,
  Layers,
  BookOpen,
  GitBranch,
  Activity,
};

export function ConceptCard({
  id,
  title,
  explanation,
  icon,
}: ConceptCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="border-2 border-dashed border-muted rounded-lg p-4 bg-card hover:shadow-sketch transition-all cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-start gap-3">
        {/* Icon from Lucide */}
        <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded border border-dashed border-muted-foreground text-sketch">
          {React.createElement(iconMap[icon] || Box, { className: "w-5 h-5" })}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-sketch text-sm md:text-base">{title}</h3>
            <ChevronDown
              className={`w-4 h-4 text-sketch-muted flex-shrink-0 transition-transform ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </div>

          {/* Expanded content */}
          {isExpanded && (
            <div className="mt-3 pt-3 border-t border-dashed border-muted-foreground">
              <p className="text-xs md:text-sm text-sketch-muted leading-relaxed">
                {explanation}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
