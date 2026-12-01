import type { DemoState, Donation, Project } from "./models";
export interface ProjectReader { getProjects(): Project[]; }
export interface DonationWriter { addDonation(donation: Donation): void; }
export interface DemoRepository extends ProjectReader, DonationWriter {
  getSnapshot(): DemoState;
  subscribe(listener: () => void): () => void;
  hydrate(): void;
  update(change: (state: DemoState) => DemoState, message?: string): void;
  reset(): void;
}
