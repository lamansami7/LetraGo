// String-keyed Lucide icon registry used by content files (keeps data UI-agnostic).
import {
  Type, Music, Volume2, Asterisk, Hand, User, Hash, CalendarDays, Calendar, GraduationCap,
  Palette, Users, UtensilsCrossed, PawPrint, BookOpen, Sparkles, Copy, MessageCircle,
  PersonStanding, Scale, PenLine, PenTool, CircleHelp, Ban, Image, ShoppingBag, Map,
  Gamepad2, Heart, CalendarCheck, MessagesSquare, RefreshCw, History, Telescope, Repeat,
  Replace, Link, BookOpenText, Headphones, Footprints, BookOpenCheck, Flame, ClipboardCheck,
  Zap, Rocket, Crown, Star, Mountain, Sun, Dumbbell, Circle, type LucideIcon,
} from 'lucide-react';

const REGISTRY: Record<string, LucideIcon> = {
  Type, Music, Volume2, Asterisk, Hand, User, Hash, CalendarDays, Calendar, GraduationCap,
  Palette, Users, UtensilsCrossed, PawPrint, BookOpen, Sparkles, Copy, MessageCircle,
  PersonStanding, Scale, PenLine, PenTool, CircleHelp, Ban, Image, ShoppingBag, Map,
  Gamepad2, Heart, CalendarCheck, MessagesSquare, RefreshCw, History, Telescope, Repeat,
  Replace, Link, BookOpenText, Headphones, Footprints, BookOpenCheck, Flame, ClipboardCheck,
  Zap, Rocket, Crown, Star, Mountain, Sun, Dumbbell,
};

export default function LIcon({ name, size = 22, className = '', strokeWidth = 2.2 }: { name: string; size?: number; className?: string; strokeWidth?: number }) {
  const Icon = REGISTRY[name] ?? Circle;
  return <Icon size={size} className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
