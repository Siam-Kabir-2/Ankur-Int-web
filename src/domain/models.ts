import { z } from "zod";

export const categories = ["Education", "Healthcare", "Disaster Relief", "Community Development", "Social Welfare", "Scholarships"] as const;
export const statuses = ["Status unverified", "Active demo", "Completed demo", "Archived"] as const;
export const projectSchema = z.object({
  id: z.string(), slug: z.string(), title: z.string().min(3),
  category: z.enum(categories), location: z.string().min(2),
  summary: z.string().min(10), description: z.string(),
  image: z.string(), status: z.enum(statuses), source: z.string(),
  verifiedOn: z.string(), publishedOn: z.string().optional(),
  demo: z.boolean(), targetCents: z.number().int().nonnegative(),
  coordinator: z.string(), milestones: z.array(z.string()),
});
export type Project = z.infer<typeof projectSchema>;
export type Category = (typeof categories)[number];
export const donationSchema = z.object({
  id: z.string(), donorId: z.string(), projectId: z.string(),
  amountCents: z.number().int().positive(), date: z.string(),
  frequency: z.enum(["once", "monthly"]), anonymous: z.boolean(), updates: z.boolean(),
  status: z.enum(["Simulated", "Sample confirmed", "Sample pledge"]), method: z.string(),
});
export type Donation = z.infer<typeof donationSchema>;
export const eventSchema = z.object({ id: z.string(), slug: z.string(), title: z.string().min(3), date: z.string(), location: z.string(), category: z.enum(["Community", "Volunteering", "Education"]), description: z.string(), capacity: z.number().int().positive(), status: z.enum(["Upcoming", "Past", "Draft"]), agenda: z.array(z.string()), projectId: z.string() });
export type CommunityEvent = z.infer<typeof eventSchema>;
export const updateSchema = z.object({ id: z.string(), slug: z.string(), projectId: z.string(), title: z.string(), summary: z.string(), body: z.string(), date: z.string(), category: z.string(), image: z.string(), demo: z.boolean(), source: z.string(), status: z.enum(["Published", "Draft", "Scheduled"]) });
export type ProjectUpdate = z.infer<typeof updateSchema>;
export const expenseSchema = z.object({ id: z.string(), projectId: z.string(), title: z.string(), amountCents: z.number().int().positive(), category: z.string(), status: z.enum(["Pending", "Approved", "Rejected", "Disbursed"]), comment: z.string(), attachmentName: z.string() });
export type Expense = z.infer<typeof expenseSchema>;
export const roleNames = ["Super Admin", "Finance Manager", "Project Coordinator", "Content Manager", "Volunteer Manager", "Donor"] as const;
export type Role = (typeof roleNames)[number];
export const stateSchema = z.object({
  version: z.literal(1), projects: z.array(projectSchema), donations: z.array(donationSchema), events: z.array(eventSchema), updates: z.array(updateSchema), expenses: z.array(expenseSchema),
  registrations: z.array(z.object({ id: z.string(), eventId: z.string(), attendees: z.number().int().positive(), status: z.enum(["Registered", "Attended"]) })),
  volunteers: z.array(z.object({ id: z.string(), name: z.string(), interest: z.string(), status: z.enum(["New", "Reviewed", "Assigned"]), assignment: z.string() })),
  funds: z.array(z.object({ id: z.string(), name: z.string(), restricted: z.boolean(), openingCents: z.number().int().nonnegative() })),
  allocations: z.array(z.object({ id: z.string(), fundId: z.string(), projectId: z.string(), amountCents: z.number().int().positive(), date: z.string() })),
  activity: z.array(z.object({ id: z.string(), message: z.string(), date: z.string() })),
  preferences: z.object({ emailUpdates: z.boolean(), anonymous: z.boolean(), interest: z.string(), monthlyPaused: z.boolean() }),
});
export type DemoState = z.infer<typeof stateSchema>;
export interface Organization { name: string; founded: string; location: string; source: string; }
export interface Donor { id: string; name: string; email: string; }
export interface Campaign { projectId: string; targetCents: number; }
export type Fund = DemoState["funds"][number];
export type FundAllocation = DemoState["allocations"][number];
export type EventRegistration = DemoState["registrations"][number];
export type Volunteer = DemoState["volunteers"][number];
export interface Sponsorship { id: string; projectId: string; type: "Scholarship" | "Sponsorship"; reviewStatus: string; }
export interface BeneficiarySummary { projectId: string; narrative: string; verification: "Pending" | "Published"; }
export interface ImpactMetric { label: string; value: number; illustrative: boolean; }
export interface TeamMember { name: string; role: string; source: string; }
export interface Report { id: string; title: string; description: string; status: "Sample" | "Pending publication"; }
export interface Notification { id: string; message: string; read: boolean; }
export type ActivityLog = DemoState["activity"][number];
