import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return `₵${amount.toFixed(2)}`;
}

export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, "");
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  return phone;
}

export function generateTxRef(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `DH-${ts}-${rand}`;
}

export function getNetworkColor(code: string): string {
  const colors: Record<string, string> = {
    MTN: "#FFCC00",
    TELECEL: "#E60000",
    AIRTELTIGO: "#FF6B00",
  };
  return colors[code] ?? "#6366F1";
}

export function getNetworkGradient(code: string): string {
  const gradients: Record<string, string> = {
    MTN: "from-yellow-500/20 to-yellow-600/5",
    TELECEL: "from-red-500/20 to-red-600/5",
    AIRTELTIGO: "from-orange-500/20 to-orange-600/5",
  };
  return gradients[code] ?? "from-indigo-500/20 to-indigo-600/5";
}

export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
