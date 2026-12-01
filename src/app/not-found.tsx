import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() { return <main id="main-content" className="container section"><p className="eyebrow">Page not found</p><h1>Let’s find your way back.</h1><p className="my-6 muted">This page may have moved, or a local demo record may have been reset.</p><Button asChild><Link href="/">Return home</Link></Button></main>; }
