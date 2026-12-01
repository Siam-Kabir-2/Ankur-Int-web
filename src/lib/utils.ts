import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { toCsv } from "@/domain/rules";
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function downloadText(filename: string, content: string, type = "text/plain") { const url = URL.createObjectURL(new Blob([content], { type })); const a = document.createElement("a"); a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
export function downloadCsv(filename: string, rows: Record<string, unknown>[]) { downloadText(filename, "ILLUSTRATIVE DEMO DATA - NOT A FINANCIAL RECORD\r\n" + toCsv(rows), "text/csv;charset=utf-8"); }
export const projectName = (id: string, projects: { id: string; title: string }[]) => id === "general" ? "General Fund" : projects.find(p => p.id === id)?.title ?? "Unlisted initiative";
