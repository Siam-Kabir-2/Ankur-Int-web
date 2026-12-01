"use client";
import { Button } from "@/components/ui/button";
export default function ErrorPage({ reset }: { reset: () => void }) { return <main id="main-content" className="container section"><h1>Something didn’t load.</h1><p className="my-6 muted">Please try again. Your saved demo records stay in this browser.</p><Button onClick={reset}>Try again</Button></main>; }
