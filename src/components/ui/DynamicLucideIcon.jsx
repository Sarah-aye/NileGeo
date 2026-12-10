import {
  Droplets,
  Compass,
  ShieldCheck,
  BarChart3,
  Layers,
  Globe,
  Building2,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const ICON_MAP = {
  droplets: Droplets,
  compass: Compass,
  shield: ShieldCheck,
  chart: BarChart3,
  layers: Layers,
  globe: Globe,
  building: Building2,
  check: CheckCircle2,
};

export default function DynamicLucideIcon({ name, className = "w-6 h-6" }) {
  const IconComponent = ICON_MAP[name?.toLowerCase()] ?? Layers;
  return <IconComponent className={className} aria-hidden="true" />;
}
