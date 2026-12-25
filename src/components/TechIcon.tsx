"use client";

import {
  Activity,
  Bell,
  Box,
  Bug,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Cpu,
  Database,
  Ear,
  Flame,
  Gift,
  GitBranch,
  Globe,
  HardDrive,
  Hash,
  Layers,
  Layout,
  MessageSquare,
  Mic,
  MonitorSmartphone,
  Orbit,
  Package,
  Play,
  Radio,
  RefreshCw,
  Repeat,
  Rocket,
  Route,
  Send,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Swords,
  Table2,
  Terminal,
  Triangle,
  Upload,
  Users,
  Video,
  Wifi,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

/** Recognizable geometric brand marks for core technologies + crisp Lucide icons for capabilities. */
export function TechIcon({ iconKey, className = "h-4 w-4" }: TechIconProps) {
  switch (iconKey) {
    case "flutter":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M14.3 2L4 12.3l3.1 3.1L20.5 2h-6.2z" fill="#38BDF8" />
          <path d="M14.3 11.4L8.6 17.1l3.1 3.1 2.6-2.6 6.2-6.2h-6.2z" fill="#0284C7" />
          <path d="M11.7 20.2L14.3 22.8h6.2l-5.7-5.7-3.1 3.1z" fill="#0EA5E9" />
          <path d="M8.6 17.1l3.1-3.1 3.1 3.1-3.1 3.1-3.1-3.1z" fill="#7DD3FC" />
        </svg>
      );
    case "dart":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M5.5 5.5L13 3l7.5 7.5v8L16 21H7.5L3 16.5V8l2.5-2.5z" fill="#0EA5E9" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M6.5 6.5h9l4 4-6.5 6.5-6.5-6.5v-4z" fill="#38BDF8" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M7 13h9v3a4 4 0 01-4 4h-1a4 4 0 01-4-4v-3z" stroke="#F97316" strokeWidth="1.8" />
          <path d="M16 14h1.5a2 2 0 010 4H16" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10 9.5c0-1.5 1.5-2 1.5-3.5M13.5 9.5c0-1.5 1.5-2 1.5-3.5" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3c-3 0-3 1.4-3 3v2h6v1H7.5C5.5 9 4 10.5 4 13s1.5 4 3.5 4H9v-2c0-1.8 1.5-3 3.2-3h3.3c1.4 0 2.5-1.1 2.5-2.5V6c0-1.7-1.4-3-3-3h-3z" fill="#3B82F6" />
          <path d="M12 21c3 0 3-1.4 3-3v-2H9v-1h7.5c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4H15v2c0 1.8-1.5 3-3.2 3H8.5C7.1 12 6 13.1 6 14.5V18c0 1.7 1.4 3 3 3h3z" fill="#FACC15" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case "layout":
      return <Layout className={className} />;
    case "monitor":
      return <MonitorSmartphone className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "server":
      return <Server className={className} />;
    case "terminal":
      return <Terminal className={className} />;
    case "route":
      return <Route className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "radio":
    case "broadcast":
      return <Radio className={className} />;
    case "wifi":
      return <Wifi className={className} />;
    case "hash":
      return <Hash className={className} />;
    case "ear":
      return <Ear className={className} />;
    case "video":
      return <Video className={className} />;
    case "mic":
      return <Mic className={className} />;
    case "users":
      return <Users className={className} />;
    case "message":
      return <MessageSquare className={className} />;
    case "gift":
      return <Gift className={className} />;
    case "swords":
      return <Swords className={className} />;
    case "activity":
      return <Activity className={className} />;
    case "sliders":
      return <SlidersHorizontal className={className} />;
    case "repeat":
      return <Repeat className={className} />;
    case "clock":
      return <Clock className={className} />;
    case "refresh":
      return <RefreshCw className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "database":
      return <Database className={className} />;
    case "hard-drive":
      return <HardDrive className={className} />;
    case "bell":
      return <Bell className={className} />;
    case "bug":
      return <Bug className={className} />;
    case "table":
      return <Table2 className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "git-branch":
      return <GitBranch className={className} />;
    case "box":
      return <Box className={className} />;
    case "send":
      return <Send className={className} />;
    case "flame":
      return <Flame className={className} />;
    case "play":
      return <Play className={className} />;
    case "upload":
      return <Upload className={className} />;
    case "cloud":
      return <Cloud className={className} />;
    case "package":
      return <Package className={className} />;
    case "check-circle":
      return <CheckCircle2 className={className} />;
    case "triangle":
      return <Triangle className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "orbit":
      return <Orbit className={className} />;
    case "wind":
      return <Wind className={className} />;
    case "wrench":
      return <Wrench className={className} />;
    case "rocket":
      return <Rocket className={className} />;
    case "code":
    default:
      return <Code2 className={className} />;
  }
}
