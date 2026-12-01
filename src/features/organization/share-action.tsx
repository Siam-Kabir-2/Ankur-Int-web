"use client";
import { toast } from "sonner";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
export function ShareAction() { return <Button variant="outline" onClick={async () => {try {await navigator.clipboard.writeText(`${window.location.origin}/projects`);toast.success("Project archive link copied.");} catch {toast.error("Clipboard unavailable. Copy the project directory address from your browser.");}}}><Share2 size={16} />Copy project link</Button>; }
