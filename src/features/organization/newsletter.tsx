"use client";
import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
export function Newsletter() {
  const [email,setEmail] = useState(""); const [error,setError] = useState(""); const [done,setDone] = useState(false);
  return <div className="newsletter"><div><h2>Follow Ankur’s work.</h2><p>Preview how project notes and event updates could reach supporters.</p></div><form onSubmit={e => { e.preventDefault(); if (!z.email().safeParse(email).success) { setError("Enter a valid email address."); return; } setError(""); setEmail(""); setDone(true); }} noValidate>{done ? <p className="success-message" role="status">You’ve tried the newsletter demo. No email was saved or subscription created.</p> : <><label htmlFor="newsletter-email">Your email address</label><div className="newsletter-fields"><input id="newsletter-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" aria-invalid={!!error} aria-describedby="newsletter-help" required /><Button type="submit">Try newsletter preview</Button></div><p id="newsletter-help" className={error ? "field-error" : "field-help"}>{error || "Preview only. No email is sent or stored."}</p></>}</form></div>;
}
