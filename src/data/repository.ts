import { stateSchema, type DemoState, type Donation } from "@/domain/models";
import type { DemoRepository } from "@/domain/contracts";
import { seed } from "./seed";
export const STORAGE_KEY = "ankur-demo-v1";
export function createDemoRepository(onStorageError: () => void): DemoRepository {
  let state: DemoState = seed;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach(listener => listener());
  const persist = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { onStorageError(); } };
  const update: DemoRepository["update"] = (change, message) => {
    const next = change(state);
    state = stateSchema.parse(message ? { ...next, activity: [{ id: crypto.randomUUID(), message, date: new Date().toISOString() }, ...next.activity].slice(0, 60) } : next);
    persist(); emit();
  };
  return {
    getSnapshot: () => state,
    getProjects: () => state.projects,
    subscribe: listener => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    hydrate: () => { try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) { const parsed = stateSchema.safeParse(JSON.parse(raw)); if (parsed.success) state = parsed.data; else onStorageError(); } } catch { onStorageError(); } emit(); },
    update,
    addDonation: (donation: Donation) => update(s => ({ ...s, donations: [donation, ...s.donations] }), "A simulated contribution was added."),
    reset: () => { state = structuredClone(seed); persist(); emit(); },
  };
}
