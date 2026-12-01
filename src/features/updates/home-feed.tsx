"use client";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { useDemo } from "@/providers/demo-provider";
import { formatDate } from "@/domain/rules";
import { Badge, EmptyState } from "@/components/shared/common";
export function LatestUpdates() { const {state} = useDemo(); return <div className="update-list">{state.updates.filter(u => u.status === "Published").slice(0,2).map(update => <article className="update-row" key={update.id}><time dateTime={update.date}>{formatDate(update.date)}</time><div><h3><Link href={`/stories/${update.slug}`}>{update.title}</Link></h3><p>{update.category} · {update.demo ? "Demonstration" : "Based on published information"}</p></div><Link href={`/stories/${update.slug}`} className="text-link">Read update</Link></article>)}</div>; }
export function HomeEvent() { const {state} = useDemo(); const event = state.events.find(e => e.status === "Upcoming"); return event ? <div className="event-card"><CalendarDays size={30} strokeWidth={1.4} className="text-primary shrink-0" /><div><Badge tone="warm">Illustrative event</Badge><h3>{event.title}</h3><p>{formatDate(event.date)} · {event.location}</p><Link href={`/events/${event.slug}`} className="text-link mt-2">Explore the gathering</Link></div></div> : <EmptyState title="More connections to come" description="No upcoming events are currently listed in this demo." />; }
