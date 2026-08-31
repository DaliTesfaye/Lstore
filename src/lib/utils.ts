import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateOrderCode(): string {
  const randomDigits = Math.floor(10000 + Math.random() * 90000);
  return `LS-${randomDigits}`;
}
