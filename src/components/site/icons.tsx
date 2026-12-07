import {
  Activity, Award, BadgeCheck, BarChart3, Blocks, Building2, CalendarCheck, Car, ChartNoAxesCombined,
  CircleCheckBig, ClipboardList, Coins, Cpu, Gem, HardHat, Handshake, Hammer, House, Lamp, Leaf, Lightbulb,
  MapPin, MessageSquareMore, MessagesSquare, Network, PlugZap, RefreshCw, Router, Server, Settings,
  ShieldCheck, ShoppingCart, Siren, Store, Timer, TowerControl, TrendingUp, Users, Wifi, Wrench, Zap, Boxes,
  BriefcaseBusiness, Cable, Fuel, Factory, type LucideIcon,
} from "lucide-react";

export const icons = {
  building: Building2, house: House, bulb: Lightbulb, ev: PlugZap, network: Network, bolt: Zap, panel: Cpu,
  pin: MapPin, gear: Settings, shield: ShieldCheck, badge: BadgeCheck, chat: MessageSquareMore, chats: MessagesSquare,
  calendar: CalendarCheck, hardhat: HardHat, tools: Hammer, wrench: Wrench, pulse: Activity, plug: PlugZap,
  growth: ChartNoAxesCombined, bars: BarChart3, boxes: Boxes, cart: ShoppingCart, clipboard: ClipboardList,
  check: CircleCheckBig, gem: Gem, users: Users, lamp: Lamp, car: Car, exit: Siren, coins: Coins, leaf: Leaf,
  trend: TrendingUp, briefcase: BriefcaseBusiness, cable: Cable, wifi: Wifi, automation: Blocks, server: Server,
  tower: TowerControl, store: Store, factory: Factory, refresh: RefreshCw, timer: Timer, handshake: Handshake,
  award: Award, router: Router, fuel: Fuel,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const C = icons[name];
  return <C className={className} strokeWidth={1.9} aria-hidden="true" />;
}
