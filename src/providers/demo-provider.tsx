"use client";
import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { Toaster, toast } from "sonner";
import { MotionConfig } from "motion/react";
import type { DemoRepository } from "@/domain/contracts";
import { createDemoRepository } from "@/data/repository";
import { seed } from "@/data/seed";

const Context = createContext<DemoRepository | null>(null);
export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [repository] = useState(() => createDemoRepository(() => toast.warning("Browser storage is unavailable or invalid. The demo can continue in this tab.")));
  useEffect(() => { repository.hydrate(); const sync = (event: StorageEvent) => { if (event.key === "ankur-demo-v1") repository.hydrate(); }; window.addEventListener("storage", sync); return () => window.removeEventListener("storage", sync); }, [repository]);
  return <Context.Provider value={repository}><MotionConfig reducedMotion="user">{children}<Toaster position="bottom-right" richColors closeButton /></MotionConfig></Context.Provider>;
}
export function useDemo() {
  const repository = useContext(Context);
  if (!repository) throw new Error("DemoProvider is required.");
  const state = useSyncExternalStore(repository.subscribe, repository.getSnapshot, () => seed);
  return { state, repository };
}
