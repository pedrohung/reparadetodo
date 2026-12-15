import type { LucideIcon } from "lucide-react";
import {
  AirVent,
  Anvil,
  Blinds,
  CookingPot,
  DoorOpen,
  Drill,
  Droplets,
  Fan,
  Flame,
  KeyRound,
  Layers3,
  Microwave,
  PaintRoller,
  PlugZap,
  Refrigerator,
  ShowerHead,
  WashingMachine,
  Wind,
  Wrench,
} from "lucide-react";

import type { ServiceIconName } from "@/lib/services";

const icons: Record<ServiceIconName, LucideIcon> = {
  refrigerator: Refrigerator,
  washing: WashingMachine,
  dishwasher: ShowerHead,
  oven: CookingPot,
  dryer: Wind,
  air: AirVent,
  waterHeater: Flame,
  hood: Fan,
  microwave: Microwave,
  smallAppliance: PlugZap,
  plumbing: Droplets,
  electricity: PlugZap,
  painting: PaintRoller,
  drywall: Layers3,
  carpentry: DoorOpen,
  masonry: Anvil,
  locksmith: KeyRound,
  handyman: Drill,
};

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = "size-6" }: ServiceIconProps) {
  const Icon = icons[name] ?? Wrench;
  return <Icon className={className} strokeWidth={1.8} aria-hidden="true" />;
}

export { Blinds };
