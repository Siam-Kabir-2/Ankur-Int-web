"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useReducedMotion } from "motion/react";
import { money } from "@/domain/rules";
export default function FundingChart({ data }: { data:{ name:string; amount:number }[] }) {
  const reduced = useReducedMotion();
  return <><div className="chart-box" role="img" aria-label="Illustrative contribution chart. Exact values are in the data table below."><ResponsiveContainer width="100%" height="100%" minWidth={0}><BarChart data={data} margin={{ top:10,right:8,left:0,bottom:0 }}><CartesianGrid vertical={false} stroke="#e7eee9" /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill:"#596960",fontSize:11 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill:"#596960",fontSize:11 }} tickFormatter={v => `$${v}`} width={48} /><Tooltip formatter={value => money(Number(value)*100)} contentStyle={{ borderColor:"#dce3dc",borderRadius:6,fontSize:12 }} cursor={{ fill:"#e7eee955" }} /><Bar dataKey="amount" name="Sample contributions" fill="#246957" radius={[4,4,0,0]} maxBarSize={42} isAnimationActive={!reduced} /></BarChart></ResponsiveContainer></div><details className="chart-table"><summary>View chart as a data table</summary><table><caption className="sr-only">Illustrative contribution data</caption><thead><tr><th scope="col">Category</th><th scope="col">Amount</th></tr></thead><tbody>{data.map(row => <tr key={row.name}><td>{row.name}</td><td>{money(row.amount*100)}</td></tr>)}</tbody></table></details></>;
}
